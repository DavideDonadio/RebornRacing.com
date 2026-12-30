export interface Env {
	DISCORD_WEBHOOK_URL: string;
	ALLOWED_ORIGIN?: string;
	// Optional Cloudflare R2 bucket & public base URL for replays > 19.5 MiB
	REPLAYS_BUCKET?: R2Bucket;
	R2_PUBLIC_URL?: string;
}

const DISCORD_MAX_BYTES = Math.floor(19.5 * 1024 * 1024); // Stay safely under Discord's 20 MiB limit
const MAX_ORIGINAL_BYTES = 75 * 1024 * 1024; // Reject full-race replays (>75 MB raw .acreplay)
const R2_MAX_BYTES = 75 * 1024 * 1024;
const ALLOWED_EXTS = [".acreplay", ".acreplay.zip"];
const VALID_SESSIONS = new Set(["Qualifying", "Feature Race", "Sprint Race"]);

function isOriginAllowed(origin: string | null, env: Env): boolean {
	if (!origin) return false;
	const configured = (env.ALLOWED_ORIGIN || "https://rebornracing.com").replace(/\/$/, "");
	if (origin === configured || origin === "https://www.rebornracing.com") return true;
	if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return true;
	return false;
}

function corsHeaders(origin: string | null, env: Env): Record<string, string> {
	const allow = isOriginAllowed(origin, env)
		? origin!
		: (env.ALLOWED_ORIGIN || "https://rebornracing.com");
	return {
		"Access-Control-Allow-Origin": allow,
		"Access-Control-Allow-Methods": "POST, OPTIONS",
		"Access-Control-Allow-Headers": "Content-Type",
		"Vary": "Origin",
	};
}

function jsonResponse(
	data: Record<string, unknown>,
	status: number,
	origin: string | null,
	env: Env
): Response {
	return new Response(JSON.stringify(data), {
		status,
		headers: {
			"Content-Type": "application/json",
			...corsHeaders(origin, env),
		},
	});
}

function formatBytes(bytes: number): string {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function generateReportId(): string {
	const buf = new Uint32Array(1);
	crypto.getRandomValues(buf);
	const num = 1000 + (buf[0] % 9000);
	return `RR-${num}`;
}

function formatRomeTime(date: Date): string {
	return new Intl.DateTimeFormat("en-GB", {
		timeZone: "Europe/Rome",
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: false,
	}).format(date);
}

// Lightweight per-IP rate limit using Cloudflare's edge cache (max 5 submissions / 10 min)
async function checkRateLimit(ip: string): Promise<boolean> {
	try {
		const cache = caches.default;
		const key = new Request(`https://ratelimit.rebornracing.internal/report/${encodeURIComponent(ip)}`);
		const existing = await cache.match(key);
		let count = 0;
		if (existing) {
			count = parseInt(await existing.text(), 10) || 0;
		}
		if (count >= 5) return false;
		const res = new Response(String(count + 1), {
			headers: { "Cache-Control": "max-age=600" },
		});
		await cache.put(key, res);
		return true;
	} catch {
		return true;
	}
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		const origin = request.headers.get("Origin");

		// Health check
		if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
			return jsonResponse({ ok: true, service: "reborn-racing-report-worker" }, 200, origin, env);
		}

		if (request.method === "OPTIONS") {
			return new Response(null, { status: 204, headers: corsHeaders(origin, env) });
		}

		if (request.method !== "POST" || (url.pathname !== "/report" && url.pathname !== "/")) {
			return jsonResponse({ error: "Not found" }, 404, origin, env);
		}

		if (!env.DISCORD_WEBHOOK_URL) {
			return jsonResponse({ error: "Server webhook not configured." }, 500, origin, env);
		}

		// Rate limiting
		const ip = request.headers.get("CF-Connecting-IP") || "unknown";
		const allowed = await checkRateLimit(ip);
		if (!allowed) {
			return jsonResponse(
				{ error: "Too many reports submitted recently. Please wait a few minutes before trying again." },
				429,
				origin,
				env
			);
		}

		let form: FormData;
		try {
			form = await request.formData();
		} catch {
			return jsonResponse({ error: "Invalid multipart form data." }, 400, origin, env);
		}

		// Invisible honeypot check (silent fake success for bots)
		const honeypot = String(form.get("website") || "").trim();
		if (honeypot.length > 0) {
			return jsonResponse({ ok: true, reportId: generateReportId() }, 200, origin, env);
		}

		const driverName = String(form.get("driverName") || "").trim().slice(0, 80);
		const round = String(form.get("round") || "").trim().slice(0, 100);
		const session = String(form.get("session") || "").trim();
		const involvedDrivers = String(form.get("involvedDrivers") || "").trim().slice(0, 140);
		const lap = String(form.get("lap") || "").trim().slice(0, 20);
		const turn = String(form.get("turn") || "").trim().slice(0, 60);
		const description = String(form.get("description") || "").trim().slice(0, 2000);
		const deadlineIso = String(form.get("deadlineIso") || "").trim();
		const eventLabel = String(form.get("eventLabel") || "").trim().slice(0, 80);
		const rawSizeStr = String(form.get("originalSize") || "").trim();
		const clip = form.get("clip");

		if (!driverName || !round || !VALID_SESSIONS.has(session) || !lap || !turn || !involvedDrivers || !description) {
			return jsonResponse({ error: "All fields are required." }, 400, origin, env);
		}

		if (!(clip instanceof File) || clip.size === 0) {
			return jsonResponse({ error: "Please attach a valid .acreplay clip." }, 400, origin, env);
		}

		const lowerName = clip.name.toLowerCase();
		if (!ALLOWED_EXTS.some((ext) => lowerName.endsWith(ext))) {
			return jsonResponse(
				{ error: "Only .acreplay files are accepted." },
				400,
				origin,
				env
			);
		}

		const originalBytes = parseInt(rawSizeStr, 10);
		if (!Number.isNaN(originalBytes) && originalBytes > MAX_ORIGINAL_BYTES) {
			return jsonResponse(
				{
					error: `Replay is too large (${formatBytes(originalBytes)}). Maximum allowed is 75 MB — please trim the replay to under 1 minute.`,
				},
				413,
				origin,
				env
			);
		}

		const maxAllowed = env.REPLAYS_BUCKET ? R2_MAX_BYTES : DISCORD_MAX_BYTES;
		if (clip.size > maxAllowed) {
			return jsonResponse(
				{
					error: `Clip is too large (${formatBytes(clip.size)}). Maximum allowed is ${formatBytes(maxAllowed)}. Please trim the replay to under 1 minute.`,
				},
				413,
				origin,
				env
			);
		}

		const reportId = generateReportId();
		const submittedAt = new Date();
		const clipExt = lowerName.endsWith(".zip") ? ".zip" : ".acreplay";
		const safeClipName = `${reportId}${clipExt}`;

		// Evaluate 48h deadline status if ACSM deadline was passed
		let deadlineField = "No active 48h window detected";
		let embedColor = 0xe8002d; // Reborn Racing red
		if (deadlineIso) {
			const deadlineMs = Date.parse(deadlineIso);
			if (!Number.isNaN(deadlineMs)) {
				const diffMs = deadlineMs - submittedAt.getTime();
				const absHrs = Math.floor(Math.abs(diffMs) / 3600000);
				const absMins = Math.floor((Math.abs(diffMs) % 3600000) / 60000);
				const prefix = eventLabel ? `${eventLabel} · ` : "";
				if (diffMs >= 0) {
					deadlineField = `✅ ON TIME (${prefix}${absHrs}h ${absMins}m before 48h deadline)`;
					embedColor = 0x22c55e; // Green = on time
				} else {
					deadlineField = `⚠️ LATE (${prefix}${absHrs}h ${absMins}m past 48h deadline)`;
					embedColor = 0xf59e0b; // Amber = past 48h deadline
				}
			}
		}

		const sizeNote =
			!Number.isNaN(originalBytes) && originalBytes > clip.size
				? `${formatBytes(clip.size)} (zipped from ${formatBytes(originalBytes)})`
				: formatBytes(clip.size);

		// Helper to upload to R2 if configured
		const uploadToR2 = async (): Promise<string | null> => {
			if (!env.REPLAYS_BUCKET || !env.R2_PUBLIC_URL) return null;
			const key = `reports/${safeClipName}`;
			await env.REPLAYS_BUCKET.put(key, await clip.arrayBuffer(), {
				httpMetadata: { contentType: clip.type || "application/octet-stream" },
				customMetadata: { reportId, driverName, round, session },
			});
			return `${env.R2_PUBLIC_URL.replace(/\/$/, "")}/${key}`;
		};

		let r2DownloadUrl: string | null = null;
		let attachDirect = clip.size <= DISCORD_MAX_BYTES;
		if (!attachDirect) {
			r2DownloadUrl = await uploadToR2();
			if (!r2DownloadUrl) {
				return jsonResponse(
					{ error: `Clip exceeds Discord's 20 MB limit (${formatBytes(clip.size)}). Please shorten the clip under 1 minute.` },
					413,
					origin,
					env
				);
			}
		}

		const buildPayload = (downloadUrl: string | null) => ({
			username: "Reborn Racing · FIA Stewarding",
			content: `@everyone — **New FIA Incident Report** (\`#${reportId}\`)`,
			allowed_mentions: {
				parse: ["everyone"],
			},
			embeds: [
				{
					title: `🏁 Incident Report · #${reportId}`,
					color: embedColor,
					fields: [
						{ name: "Reporting Driver", value: driverName, inline: true },
						{ name: "Round / Track", value: round, inline: true },
						{ name: "Session", value: session, inline: true },
						{ name: "Lap", value: lap, inline: true },
						{ name: "Turn", value: turn || "—", inline: true },
						{ name: "Driver(s) Involved", value: involvedDrivers || "—", inline: true },
						{ name: "Perspective / Description", value: description, inline: false },
						{ name: "48h Deadline Status", value: deadlineField, inline: false },
						{
							name: "Replay Clip",
							value: downloadUrl
								? `[Download ${safeClipName}](${downloadUrl}) (${sizeNote})`
								: `Attached: \`${safeClipName}\` (${sizeNote})`,
							inline: false,
						},
					],
					footer: {
						text: `Submitted ${formatRomeTime(submittedAt)} (Rome) · rebornracing.com/report`,
					},
					timestamp: submittedAt.toISOString(),
				},
			],
		});

		const postToDiscord = async (withAttachment: boolean, downloadUrl: string | null) => {
			if (withAttachment) {
				const fd = new FormData();
				fd.append("payload_json", JSON.stringify(buildPayload(null)));
				fd.append("files[0]", clip, safeClipName);
				return fetch(env.DISCORD_WEBHOOK_URL, { method: "POST", body: fd });
			}
			return fetch(env.DISCORD_WEBHOOK_URL, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(buildPayload(downloadUrl)),
			});
		};

		let discordRes = await postToDiscord(attachDirect, r2DownloadUrl);

		// Automatic 413 fallback to R2 if Discord rejects attachment size
		if (discordRes.status === 413 && attachDirect) {
			r2DownloadUrl = await uploadToR2();
			if (r2DownloadUrl) {
				discordRes = await postToDiscord(false, r2DownloadUrl);
			} else {
				return jsonResponse(
					{
						error: `Discord rejected the file size (${formatBytes(clip.size)}). Please trim the clip under 1 minute.`,
					},
					413,
					origin,
					env
				);
			}
		}

		if (!discordRes.ok) {
			const detail = await discordRes.text().catch(() => "");
			return jsonResponse(
				{ error: `Failed to deliver report to Discord (${discordRes.status}).`, detail: detail.slice(0, 200) },
				502,
				origin,
				env
			);
		}

		return jsonResponse({ ok: true, reportId }, 200, origin, env);
	},
};
