const ACSM_BASE = "https://ac.rebornracing.com";

export interface DriverStatRow {
	guid: string;
	name: string;
	countryCode: string | null;
	starts: number;
	wins: number;
	sprintWins: number;
	podiums: number;
	top5s: number;
	poles: number;
	fastestLaps: number;
	points: number;
	avgFinish: number | null;
	avgQuali: number | null;
	collisions: number;
	collisionsPerRace: number;
	safetyRating: "A" | "B" | "C" | "D" | "/";
	safetyScore: number | null;
}

export interface SeasonStatsBucket {
	id: string;
	slug: string;
	label: string;
	name: string;
	seasonNumber: number;
	eventCount: number;
	drivers: DriverStatRow[];
}

export interface DriversDatabase {
	allTime: DriverStatRow[];
	seasons: SeasonStatsBucket[];
	totalEvents: number;
	totalRaces: number;
	fetchedAt: string;
}

const IGNORED_NAMES = new Set(["race director", "safety car"]);

// Known verified nationalities for drivers whose AC profile left Nation blank or placeholder
const KNOWN_GUID_COUNTRIES: Record<string, string> = {
	"76561198381659263": "es", // Carlos Cabaco
	"76561198012009662": "us", // Clovis
	"76561198135382429": "it", // Giannandrea Lorenzo
	"76561198092455171": "se", // Johannes Shaktir
	"76561198063421846": "it", // Christian Capuano
	"76561199160970645": "it", // Iacopo Martinelli
	"76561199095784429": "it", // Carlo Larato
	"76561198104183301": "it", // Alessandro Kurbalov
	"76561198028571431": "gb", // Elmo
	"76561198948938950": "ca", // TKthunder
	"76561199145671628": "lt", // Everytwo
	"76561198329965878": "it", // Kraizy
	"76561199143674961": "it", // Francesco Guidi
	"76561198996175404": "es", // Nando
	"76561198293634613": "it", // Arm3r
	"76561198072196745": "it", // Muschiolini
	"76561198125203556": "gb", // James Pinsker
	"76561199821623970": "it", // Giuseppe Iermano
	"76561198984292219": "bg", // Bozhidar Todorov
	"76561199283751349": "it", // DonVito
	"76561199095280050": "ma", // Tarek Bouallou
	"76561199236843825": "ae", // Marcus Grey
	"76561198287811316": "it", // worrisc
};

// Assetto Corsa / ISO-3166-1 alpha-3 & IOC codes -> ISO-3166-1 alpha-2 (for flagcdn)
const NATION_ALPHA3_TO_ALPHA2: Record<string, string> = {
	ARG: "ar",
	AUS: "au",
	AUT: "at",
	BEL: "be",
	BGR: "bg",
	BUL: "bg",
	BRA: "br",
	CAN: "ca",
	CHE: "ch",
	SUI: "ch",
	CHL: "cl",
	CHI: "cl",
	CHN: "cn",
	COL: "co",
	CZE: "cz",
	DEU: "de",
	GER: "de",
	DNK: "dk",
	DEN: "dk",
	DZA: "dz",
	ALG: "dz",
	EGY: "eg",
	ESP: "es",
	EST: "ee",
	FIN: "fi",
	FRA: "fr",
	GBR: "gb",
	ENG: "gb-eng",
	SCO: "gb-sct",
	WAL: "gb-wls",
	GRC: "gr",
	GRE: "gr",
	HRV: "hr",
	CRO: "hr",
	HUN: "hu",
	IDN: "id",
	IND: "in",
	IRL: "ie",
	ISR: "il",
	ITA: "it",
	JPN: "jp",
	KOR: "kr",
	LTU: "lt",
	LUX: "lu",
	LVA: "lv",
	MAR: "ma",
	MEX: "mx",
	MOZ: "mz",
	MYS: "my",
	MAS: "my",
	NLD: "nl",
	NED: "nl",
	NOR: "no",
	NZL: "nz",
	PER: "pe",
	PHL: "ph",
	POL: "pl",
	PRT: "pt",
	POR: "pt",
	ROU: "ro",
	ROM: "ro",
	RUS: "ru",
	SAU: "sa",
	SRB: "rs",
	SGP: "sg",
	SVK: "sk",
	SVN: "si",
	SLO: "si",
	SWE: "se",
	THA: "th",
	TUN: "tn",
	TUR: "tr",
	TWN: "tw",
	UKR: "ua",
	ARE: "ae",
	UAE: "ae",
	USA: "us",
	URY: "uy",
	VEN: "ve",
	ZAF: "za",
	RSA: "za",
};

function nationToIso2(raw: unknown): string | null {
	if (typeof raw !== "string") return null;
	const code = raw.trim().toUpperCase();
	if (!code || code === "PLA" || code === "AC" || code === "XXX") return null;
	if (code in NATION_ALPHA3_TO_ALPHA2) return NATION_ALPHA3_TO_ALPHA2[code];
	if (code.length === 2 && /^[A-Z]{2}$/.test(code)) return code.toLowerCase();
	return null;
}

function isIgnoredName(name: unknown): boolean {
	if (typeof name !== "string") return false;
	return IGNORED_NAMES.has(name.trim().toLowerCase());
}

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

function normalizeName(name: string): string {
	return name
		.replace(/\s*Points Penalty:\s*[\d.,]+/gi, "")
		.replace(/\s+/g, " ")
		.trim()
		.toLowerCase();
}

function parseOfficialPointsFromHtml(html: string): Map<string, number> {
	const map = new Map<string, number>();
	const tables = html.match(/<table[^>]*>[\s\S]*?<\/table>/gi) ?? [];
	if (!tables[0]) return map;

	const tableHtml = tables[0];
	const hasTeamCol = /<th>\s*Team\s*<\/th>/i.test(tableHtml);
	const tbodyMatch = tableHtml.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/i);
	const body = tbodyMatch ? tbodyMatch[1] : tableHtml;

	const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
	let trMatch: RegExpExecArray | null;
	while ((trMatch = trRegex.exec(body)) !== null) {
		const cells: string[] = [];
		const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
		let tdMatch: RegExpExecArray | null;
		while ((tdMatch = tdRegex.exec(trMatch[1])) !== null) {
			cells.push(stripTags(tdMatch[1]));
		}
		const pos = parseInt(cells[0] ?? "", 10);
		if (Number.isNaN(pos) || cells.length < 3) continue;

		const rawName = cells[1] ?? "";
		const cleanKey = normalizeName(rawName);
		if (!cleanKey || IGNORED_NAMES.has(cleanKey)) continue;

		const ptsStr = hasTeamCol && cells.length >= 4 ? cells[3] : cells[cells.length - 1];
		const pts = parseFloat((ptsStr ?? "0").replace(",", "."));
		if (!Number.isNaN(pts)) {
			map.set(cleanKey, pts);
		}
	}
	return map;
}

interface RawDriverAcc {
	guid: string;
	name: string;
	countryCode: string | null;
	starts: number;
	wins: number;
	sprintWins: number;
	podiums: number;
	top5s: number;
	poles: number;
	fastestLaps: number;
	computedPoints: number;
	officialPoints: number | null;
	eventPoints: Map<string, number>;
	finishPositions: number[];
	qualiPositions: number[];
	collisions: number;
}

function createAcc(guid: string, name: string): RawDriverAcc {
	return {
		guid,
		name,
		countryCode: KNOWN_GUID_COUNTRIES[guid] ?? null,
		starts: 0,
		wins: 0,
		sprintWins: 0,
		podiums: 0,
		top5s: 0,
		poles: 0,
		fastestLaps: 0,
		computedPoints: 0,
		officialPoints: null,
		eventPoints: new Map(),
		finishPositions: [],
		qualiPositions: [],
		collisions: 0,
	};
}

function round2(n: number): number {
	return Math.round(n * 100) / 100;
}

function finalizeRow(acc: RawDriverAcc): DriverStatRow {
	const avgFinish =
		acc.finishPositions.length > 0
			? round2(
					acc.finishPositions.reduce((a, b) => a + b, 0) /
						acc.finishPositions.length
				)
			: null;
	const avgQuali =
		acc.qualiPositions.length > 0
			? round2(
					acc.qualiPositions.reduce((a, b) => a + b, 0) /
						acc.qualiPositions.length
				)
			: null;
	const collisionsPerRace =
		acc.starts > 0 ? round2(acc.collisions / acc.starts) : 0;
	const safetyScore =
		acc.starts < 5 ? null : round2(Math.max(0, 100 - collisionsPerRace * 12));
	const safetyRating: "A" | "B" | "C" | "D" | "/" =
		safetyScore === null
			? "/"
			: safetyScore >= 80
				? "A"
				: safetyScore >= 60
					? "B"
					: safetyScore >= 40
						? "C"
						: "D";
	const points = round2(
		acc.officialPoints !== null ? acc.officialPoints : acc.computedPoints
	);

	return {
		guid: acc.guid,
		name: acc.name,
		countryCode: acc.countryCode,
		starts: acc.starts,
		wins: acc.wins,
		sprintWins: acc.sprintWins,
		podiums: acc.podiums,
		top5s: acc.top5s,
		poles: acc.poles,
		fastestLaps: acc.fastestLaps,
		points,
		avgFinish,
		avgQuali,
		collisions: acc.collisions,
		collisionsPerRace,
		safetyRating,
		safetyScore,
	};
}

function sortDrivers(rows: DriverStatRow[]): DriverStatRow[] {
	return [...rows].sort(
		(a, b) =>
			b.points - a.points ||
			b.wins - a.wins ||
			b.sprintWins - a.sprintWins ||
			b.podiums - a.podiums ||
			b.starts - a.starts ||
			a.name.localeCompare(b.name)
	);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getSessionPointsObj(session: any, classId: string | null, defaultPoints: any): any {
	const ptsMap = session?.Points;
	if (ptsMap && typeof ptsMap === "object") {
		if (classId && ptsMap[classId]) return ptsMap[classId];
		const vals = Object.values(ptsMap);
		if (vals.length > 0) return vals[0];
	}
	return defaultPoints ?? null;
}

interface ProcessedSeason {
	id: string;
	name: string;
	shortName: string;
	seasonNumber: number;
	eventCount: number;
	raceCount: number;
	driversMap: Map<string, RawDriverAcc>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function processSeasonExport(
	id: string,
	exportData: any,
	officialPointsByName: Map<string, number>
): ProcessedSeason {
	const rawName = typeof exportData?.Name === "string" ? exportData.Name : "Championship";
	const name = rawName.replace(/\s+/g, " ").trim();
	const seasonMatch = name.match(/Season\s+(\d+)/i);
	const seasonNumber = seasonMatch ? parseInt(seasonMatch[1], 10) : 0;
	const shortName = seasonMatch ? `Season ${seasonNumber}` : name;

	const driversMap = new Map<string, RawDriverAcc>();
	const nameToGuid = new Map<string, string>();

	const ensureDriver = (guid: string, driverName: string): RawDriverAcc | null => {
		if (!guid || isIgnoredName(driverName)) return null;
		const cleanName = driverName.trim();
		let acc = driversMap.get(guid);
		if (!acc) {
			acc = createAcc(guid, cleanName || "Unknown");
			driversMap.set(guid, acc);
		} else if (cleanName && !isIgnoredName(cleanName)) {
			acc.name = cleanName;
		}
		if (cleanName) {
			nameToGuid.set(normalizeName(cleanName), guid);
		}
		return acc;
	};

	const recordNation = (guid: string, nationRaw: unknown) => {
		const iso2 = nationToIso2(nationRaw);
		if (!iso2) return;
		const acc = driversMap.get(guid);
		if (acc && !acc.countryCode) {
			acc.countryCode = iso2;
		}
	};

	// Pre-register entrants so nameToGuid has every entrant even if renamed later
	const classes = Array.isArray(exportData?.Classes) ? exportData.Classes : [];
	for (const cls of classes) {
		const entrants = cls?.Entrants && typeof cls.Entrants === "object"
			? Object.values(cls.Entrants)
			: [];
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		for (const ent of entrants as any[]) {
			if (ent?.GUID && ent?.Name && !isIgnoredName(ent.Name)) {
				nameToGuid.set(normalizeName(String(ent.Name)), String(ent.GUID));
			}
		}
	}

	const defaultPoints = classes[0]?.Points ?? {};
	const ignoreXWorst =
		typeof exportData?.IgnoreXWorstEvents === "number" &&
		exportData.IgnoreXWorstEvents > 0
			? exportData.IgnoreXWorstEvents
			: 0;

	const events = Array.isArray(exportData?.Events) ? exportData.Events : [];
	const champEventIds: string[] = [];
	let completedEventCount = 0;
	let raceCount = 0;

	for (const event of events) {
		const eventId = String(event?.ID ?? "");
		if (eventId) champEventIds.push(eventId);

		let pointsMultiplier = event?.PointsMultiplier;
		if (
			(pointsMultiplier === null ||
				pointsMultiplier === undefined ||
				pointsMultiplier === 1) &&
			event?.RaceSetup
		) {
			pointsMultiplier = event.RaceSetup.PointsMultiplier;
		}
		if (!pointsMultiplier || pointsMultiplier <= 0) pointsMultiplier = 1;

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const sessionsToProcess: { type: string; data: any; name: string }[] = [];

		if (event?.Sessions && typeof event.Sessions === "object" && !Array.isArray(event.Sessions)) {
			for (const [sKey, sData] of Object.entries(event.Sessions)) {
				sessionsToProcess.push({ type: sKey, data: sData, name: sKey });
			}
		}

		const rw = event?.RaceWeekend;
		if (rw && Array.isArray(rw.Sessions)) {
			for (const sData of rw.Sessions) {
				if (!sData) continue;
				const rcSessions = sData?.RaceConfig?.Sessions;
				if (!rcSessions) continue;
				let sType = "UNKNOWN";
				let sName = "Unknown";
				if (rcSessions.QUALIFY) {
					sType = "QUALIFY";
					sName = rcSessions.QUALIFY.Name || "Qualifying";
				} else if (rcSessions.RACE) {
					sType = "RACE";
					sName = rcSessions.RACE.Name || "Race";
				}
				sessionsToProcess.push({ type: sType, data: sData, name: sName });
			}
		}

		let eventHadRaceResults = false;
		let poleDriverGuid: string | null = null;
		let poleAwarded = false;

		// Pass 1: Qualifying sessions
		for (const sess of sessionsToProcess) {
			if (sess.type !== "QUALIFY") continue;
			const results = sess.data?.Results;
			if (!results) continue;

			const resList = Array.isArray(results.Result) ? results.Result : [];
			const carsList = Array.isArray(results.Cars) ? results.Cars : [];

			// Filter out Race Director / Safety Car before computing quali positions
			const validQuali = resList.filter(
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				(r: any) => r?.DriverGuid && !isIgnoredName(r?.DriverName)
			);

			if (validQuali.length > 0 && (validQuali[0].BestLap ?? 999999999) < 999999999) {
				const poleAcc = ensureDriver(
					String(validQuali[0].DriverGuid),
					String(validQuali[0].DriverName ?? "")
				);
				if (poleAcc) {
					poleDriverGuid = poleAcc.guid;
					poleAcc.poles += 1;
				}
			}

			for (let i = 0; i < validQuali.length; i++) {
				const row = validQuali[i];
				const acc = ensureDriver(String(row.DriverGuid), String(row.DriverName ?? ""));
				if (acc) {
					acc.qualiPositions.push(i + 1);
				}
			}

			for (const c of carsList) {
				const drv = c?.Driver;
				if (drv?.Guid && !isIgnoredName(drv?.Name)) {
					recordNation(String(drv.Guid), drv.Nation);
				}
			}
		}

		// Pass 2: Race sessions
		for (const sess of sessionsToProcess) {
			if (sess.type !== "RACE") continue;
			const results = sess.data?.Results;
			if (!results) continue;

			const resList = Array.isArray(results.Result) ? results.Result : [];
			if (resList.length === 0) continue;

			eventHadRaceResults = true;
			raceCount += 1;
			const isSprint = sess.name.toLowerCase().includes("sprint");

			const carsList = Array.isArray(results.Cars) ? results.Cars : [];
			const classByCarId = new Map<number, string>();
			for (const c of carsList) {
				if (typeof c?.CarId === "number" && c?.ClassID) {
					classByCarId.set(c.CarId, String(c.ClassID));
				}
			}

			// Collisions with other cars
			const incList = Array.isArray(results.Events) ? results.Events : [];
			for (const inc of incList) {
				if (inc?.Type !== "COLLISION_WITH_CAR") continue;
				const cDriver = inc?.Driver;
				if (!cDriver?.Guid || isIgnoredName(cDriver?.Name)) continue;
				const acc = ensureDriver(String(cDriver.Guid), String(cDriver.Name || "Unknown"));
				if (acc) acc.collisions += 1;
			}

			// Fastest lap across non-ignored drivers
			let bestLapOverall = Infinity;
			let bestLapGuid: string | null = null;
			for (const row of resList) {
				if (isIgnoredName(row?.DriverName)) continue;
				const lap = typeof row?.BestLap === "number" ? row.BestLap : 999999999;
				if (lap > 0 && lap < bestLapOverall) {
					bestLapOverall = lap;
					bestLapGuid = String(row.DriverGuid ?? "");
				}
			}

			let validPos = 0;
			for (const row of resList) {
				if (!row?.DriverGuid || isIgnoredName(row?.DriverName)) continue;
				validPos += 1;
				const guid = String(row.DriverGuid);
				const acc = ensureDriver(guid, String(row.DriverName ?? ""));
				if (!acc) continue;

				const isDsq = Boolean(row.Disqualified);
				acc.starts += 1;
				acc.finishPositions.push(validPos);

				if (!isDsq) {
					if (validPos === 1) {
						if (isSprint) acc.sprintWins += 1;
						else acc.wins += 1;
					}
					if (validPos <= 3) acc.podiums += 1;
					if (validPos <= 5) acc.top5s += 1;

					const classId =
						typeof row.CarId === "number"
							? (classByCarId.get(row.CarId) ?? null)
							: null;
					const ptsObj = getSessionPointsObj(sess.data, classId, defaultPoints);
					const places: number[] = Array.isArray(ptsObj?.Places) ? ptsObj.Places : [];
					const bonusFl = typeof ptsObj?.BestLap === "number" ? ptsObj.BestLap : 0;
					const bonusPole = typeof ptsObj?.PolePosition === "number" ? ptsObj.PolePosition : 0;

					let rawPoints = 0;
					if (validPos - 1 < places.length) {
						rawPoints += Number(places[validPos - 1] ?? 0);
					}
					if (guid === bestLapGuid) {
						rawPoints += bonusFl;
						acc.fastestLaps += 1;
					}
					if (bonusPole > 0 && guid === poleDriverGuid && !poleAwarded) {
						rawPoints += bonusPole;
						poleAwarded = true;
					}

					const sessionPts = rawPoints * pointsMultiplier;
					acc.computedPoints += sessionPts;
					acc.eventPoints.set(eventId, (acc.eventPoints.get(eventId) ?? 0) + sessionPts);
				}
			}

			for (const c of carsList) {
				const drv = c?.Driver;
				if (drv?.Guid && !isIgnoredName(drv?.Name)) {
					recordNation(String(drv.Guid), drv.Nation);
				}
			}
		}

		if (eventHadRaceResults) {
			completedEventCount += 1;
		}
	}

	// Apply worst-event drop on fallback computed points
	if (ignoreXWorst > 0 && champEventIds.length > ignoreXWorst) {
		for (const acc of driversMap.values()) {
			const allScores = champEventIds.map((eid) => acc.eventPoints.get(eid) ?? 0);
			allScores.sort((a, b) => a - b);
			const drop = allScores.slice(0, ignoreXWorst).reduce((a, b) => a + b, 0);
			acc.computedPoints -= drop;
		}
	}

	// Apply official ACSM championship standings points (exact, including penalties & drop rounds)
	for (const [cleanName, officialPts] of officialPointsByName.entries()) {
		const guid = nameToGuid.get(cleanName);
		if (guid && driversMap.has(guid)) {
			driversMap.get(guid)!.officialPoints = officialPts;
		}
	}

	return {
		id,
		name,
		shortName,
		seasonNumber,
		eventCount: completedEventCount,
		raceCount,
		driversMap,
	};
}

async function fetchSteamCountryCode(guid: string): Promise<string | null> {
	if (!/^\d{17}$/.test(guid)) return null;
	try {
		const res = await fetch(`https://steamcommunity.com/profiles/${guid}`, {
			headers: { "User-Agent": "Mozilla/5.0" },
			signal: AbortSignal.timeout(5000),
		});
		if (!res.ok) return null;
		const html = await res.text();
		const m = html.match(/countryflags\/([a-z]{2})\.gif/i);
		return m ? m[1].toLowerCase() : null;
	} catch {
		return null;
	}
}

export async function fetchDriversDatabase(): Promise<DriversDatabase> {
	try {
		const listRes = await fetch(`${ACSM_BASE}/championships`, {
			signal: AbortSignal.timeout(10000),
		});
		if (!listRes.ok) {
			return {
				allTime: [],
				seasons: [],
				totalEvents: 0,
				totalRaces: 0,
				fetchedAt: new Date().toISOString(),
			};
		}
		const listHtml = await listRes.text();

		const ids: string[] = [];
		const seen = new Set<string>();
		const linkRegex = /href="\/championship\/([0-9a-f-]+)"/gi;
		let m: RegExpExecArray | null;
		while ((m = linkRegex.exec(listHtml)) !== null) {
			if (!seen.has(m[1])) {
				seen.add(m[1]);
				ids.push(m[1]);
			}
		}

		const processed = (
			await Promise.all(
				ids.map(async (id) => {
					try {
						const [htmlRes, exportRes] = await Promise.all([
							fetch(`${ACSM_BASE}/championship/${id}`, {
								signal: AbortSignal.timeout(15000),
							}),
							fetch(`${ACSM_BASE}/championship/${id}/export`, {
								signal: AbortSignal.timeout(25000),
							}),
						]);
						if (!exportRes.ok) return null;
						const exportData = await exportRes.json();
						const officialPts = htmlRes.ok
							? parseOfficialPointsFromHtml(await htmlRes.text())
							: new Map<string, number>();
						return processSeasonExport(id, exportData, officialPts);
					} catch {
						return null;
					}
				})
			)
		).filter(
			(s): s is ProcessedSeason => s !== null && s.raceCount > 0 && s.driversMap.size > 0
		);

		// Sort ascending first so career name reflects most recent season, then reverse for display
		processed.sort((a, b) => a.seasonNumber - b.seasonNumber);

		// Merge All-Time stats across all seasons by Steam GUID
		const careerMap = new Map<string, RawDriverAcc>();
		let totalEvents = 0;
		let totalRaces = 0;

		for (const season of processed) {
			totalEvents += season.eventCount;
			totalRaces += season.raceCount;

			for (const sAcc of season.driversMap.values()) {
				if (sAcc.starts === 0 && sAcc.poles === 0) continue;
				let cAcc = careerMap.get(sAcc.guid);
				if (!cAcc) {
					cAcc = createAcc(sAcc.guid, sAcc.name);
					cAcc.officialPoints = 0;
					careerMap.set(sAcc.guid, cAcc);
				} else if (sAcc.name && !isIgnoredName(sAcc.name)) {
					cAcc.name = sAcc.name;
				}
				if (sAcc.countryCode && !cAcc.countryCode) {
					cAcc.countryCode = sAcc.countryCode;
				}
				cAcc.starts += sAcc.starts;
				cAcc.wins += sAcc.wins;
				cAcc.sprintWins += sAcc.sprintWins;
				cAcc.podiums += sAcc.podiums;
				cAcc.top5s += sAcc.top5s;
				cAcc.poles += sAcc.poles;
				cAcc.fastestLaps += sAcc.fastestLaps;
				const seasonPts =
					sAcc.officialPoints !== null ? sAcc.officialPoints : sAcc.computedPoints;
				cAcc.officialPoints = (cAcc.officialPoints ?? 0) + seasonPts;
				cAcc.collisions += sAcc.collisions;
				cAcc.finishPositions.push(...sAcc.finishPositions);
				cAcc.qualiPositions.push(...sAcc.qualiPositions);
			}
		}

		// Auto-resolve missing nationalities from public Steam profiles for any driver without AC Nation
		const missingCountryAccs = Array.from(careerMap.values()).filter(
			(d) => !d.countryCode
		);
		if (missingCountryAccs.length > 0) {
			await Promise.all(
				missingCountryAccs.map(async (acc) => {
					const steamCode = await fetchSteamCountryCode(acc.guid);
					if (steamCode) {
						acc.countryCode = steamCode;
					}
				})
			);
		}

		// Backfill discovered career nationalities into every season bucket
		const seasonsDesc: SeasonStatsBucket[] = [...processed]
			.reverse()
			.map((season) => {
				const rows = Array.from(season.driversMap.values())
					.filter((d) => d.starts > 0 || d.poles > 0)
					.map((d) => {
						if (!d.countryCode) {
							d.countryCode = careerMap.get(d.guid)?.countryCode ?? null;
						}
						return finalizeRow(d);
					});
				return {
					id: season.id,
					slug: `season-${season.seasonNumber || season.id.slice(0, 6)}`,
					label: season.shortName,
					name: season.name,
					seasonNumber: season.seasonNumber,
					eventCount: season.eventCount,
					drivers: sortDrivers(rows),
				};
			});

		const allTime = sortDrivers(
			Array.from(careerMap.values()).map(finalizeRow)
		);

		return {
			allTime,
			seasons: seasonsDesc,
			totalEvents,
			totalRaces,
			fetchedAt: new Date().toISOString(),
		};
	} catch {
		return {
			allTime: [],
			seasons: [],
			totalEvents: 0,
			totalRaces: 0,
			fetchedAt: new Date().toISOString(),
		};
	}
}
