export interface DriverStanding {
	pos: number;
	driver: string;
	team: string;
	points: string;
}

export interface TeamStanding {
	pos: number;
	team: string;
	points: string;
}

export interface SeasonSummary {
	id: string;
	name: string;
	shortName: string;
	progress: number;
	isCompleted: boolean;
	drivers: DriverStanding[];
	teams: TeamStanding[];
}

export interface AcsmOverview {
	currentSeason: SeasonSummary;
	completedSeasons: SeasonSummary[];
	pastSeasons: SeasonSummary[];
	fetchedAt: string;
}

const ACSM_BASE = "https://ac.rebornracing.com";

function stripTags(raw: string): string {
	return raw
		.replace(/<[^>]+>/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/\s+/g, " ")
		.trim();
}

function parseTableRows(tableHtml: string): string[][] {
	const tbodyMatch = tableHtml.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/i);
	const body = tbodyMatch ? tbodyMatch[1] : tableHtml;
	const rows: string[][] = [];
	const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
	let trMatch: RegExpExecArray | null;
	while ((trMatch = trRegex.exec(body)) !== null) {
		const cells: string[] = [];
		const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
		let tdMatch: RegExpExecArray | null;
		while ((tdMatch = tdRegex.exec(trMatch[1])) !== null) {
			cells.push(stripTags(tdMatch[1]));
		}
		if (cells.length > 0) {
			rows.push(cells);
		}
	}
	return rows;
}

export function parseChampionshipHtml(
	id: string,
	name: string,
	html: string
): SeasonSummary {
	const tables = html.match(/<table[^>]*>[\s\S]*?<\/table>/gi) ?? [];
	const drivers: DriverStanding[] = [];
	const teams: TeamStanding[] = [];

	// Table 0: Driver Standings (#, Driver, [Team], Points)
	if (tables[0]) {
		const hasTeamCol = /<th>\s*Team\s*<\/th>/i.test(tables[0]);
		for (const cells of parseTableRows(tables[0])) {
			const pos = parseInt(cells[0] ?? "", 10);
			if (Number.isNaN(pos)) continue;
			if (hasTeamCol && cells.length >= 4) {
				drivers.push({
					pos,
					driver: cells[1],
					team: cells[2],
					points: cells[3],
				});
			} else if (cells.length >= 3) {
				drivers.push({
					pos,
					driver: cells[1],
					team: "",
					points: cells[cells.length - 1],
				});
			}
		}
	}

	// Table 1: Team Standings (#, Team, Points)
	if (tables[1] && /<th>\s*Team\s*<\/th>/i.test(tables[1])) {
		for (const cells of parseTableRows(tables[1])) {
			const pos = parseInt(cells[0] ?? "", 10);
			if (Number.isNaN(pos) || cells.length < 3) continue;
			teams.push({
				pos,
				team: cells[1],
				points: cells[2],
			});
		}
	}

	const seasonMatch = name.match(/Season\s+\d+/i);
	const shortName = seasonMatch ? seasonMatch[0] : name;

	const progMatch = html.match(/class="progress-bar[^"]*"[^>]*>\s*(\d+)%/i);
	const progress = progMatch ? parseInt(progMatch[1], 10) : 0;
	const isCompleted = progress >= 100;

	return { id, name, shortName, progress, isCompleted, drivers, teams };
}

const FALLBACK_DATA: AcsmOverview = {
	currentSeason: {
		id: "8297719f-d293-4a94-968c-638cae5cd66d",
		name: "Reborn Racing - Season 5",
		shortName: "Season 5",
		progress: 100,
		isCompleted: true,
		drivers: [
			{ pos: 1, driver: "Clovis", team: "", points: "215.5" },
			{ pos: 2, driver: "Roberto Radocchia", team: "Stalla Allnacc", points: "194" },
			{ pos: 3, driver: "Francesco Romeo", team: "CubeSport", points: "169" },
			{ pos: 4, driver: "Davide Donadio", team: "", points: "136" },
			{ pos: 5, driver: "Carlos Cabaco", team: "VFT e-Sports", points: "111" },
		],
		teams: [],
	},
	completedSeasons: [],
	pastSeasons: [],
	fetchedAt: "2026-12-09T00:00:00Z",
};

export async function fetchAcsmOverview(): Promise<AcsmOverview> {
	try {
		const listRes = await fetch(`${ACSM_BASE}/championships`, {
			signal: AbortSignal.timeout(8000),
		});
		if (!listRes.ok) return FALLBACK_DATA;
		const listHtml = await listRes.text();

		// Extract unique championship IDs & names from /championship/<uuid>
		const seen = new Set<string>();
		const entries: { id: string; name: string }[] = [];
		const linkRegex =
			/href="\/championship\/([0-9a-f-]+)"[^>]*>[\s\S]*?<\/a>/gi;
		let m: RegExpExecArray | null;
		while ((m = linkRegex.exec(listHtml)) !== null) {
			const id = m[1];
			if (!seen.has(id)) {
				seen.add(id);
				entries.push({ id, name: "" });
			}
		}

		// Fetch all championships in parallel
		const seasons = await Promise.all(
			entries.map(async ({ id }) => {
				const res = await fetch(`${ACSM_BASE}/championship/${id}`, {
					signal: AbortSignal.timeout(8000),
				});
				if (!res.ok) return null;
				const html = await res.text();
				const titleMatch = html.match(/<title>([\s\S]*?)\s*\/\s*Reborn Racing<\/title>/i);
				const name = titleMatch
					? stripTags(titleMatch[1])
					: "Championship";
				return parseChampionshipHtml(id, name, html);
			})
		);

		const valid = seasons.filter((s): s is SeasonSummary => s !== null && s.drivers.length > 0);
		if (valid.length === 0) return FALLBACK_DATA;

		// Sort by season number descending (Season 5 first, then 4, 3, 2, 1)
		const seasonNum = (s: SeasonSummary) => {
			const n = s.shortName.match(/(\d+)/);
			return n ? parseInt(n[1], 10) : 0;
		};
		valid.sort((a, b) => seasonNum(b) - seasonNum(a));

		const completedSeasons = valid.filter((s) => s.isCompleted);
		const currentSeason = valid.find((s) => s.progress > 0) ?? valid[0];

		return {
			currentSeason,
			completedSeasons,
			pastSeasons: completedSeasons.filter((s) => s.id !== currentSeason.id),
			fetchedAt: new Date().toISOString(),
		};
	} catch {
		return FALLBACK_DATA;
	}
}
