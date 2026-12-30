// Zero-dependency single-file ZIP builder using native CompressionStream('deflate-raw')
// Falls back to uncompressed STORE (method 0) if CompressionStream is unavailable.

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
	let c = i;
	for (let k = 0; k < 8; k++) {
		c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
	}
	CRC_TABLE[i] = c >>> 0;
}

function crc32(bytes: Uint8Array): number {
	let crc = 0xffffffff;
	for (let i = 0; i < bytes.length; i++) {
		crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
	}
	return (crc ^ 0xffffffff) >>> 0;
}

async function deflateRaw(input: Uint8Array): Promise<{ data: Uint8Array; method: number }> {
	if (typeof CompressionStream === "undefined") {
		return { data: input, method: 0 };
	}
	try {
		const cs = new CompressionStream("deflate-raw");
		const writer = cs.writable.getWriter();
		const writePromise = writer
			.write(input as unknown as BufferSource)
			.then(() => writer.close());
		const compressedBuf = await new Response(cs.readable).arrayBuffer();
		await writePromise;
		const compressed = new Uint8Array(compressedBuf);
		// Only keep deflated output if it actually reduced size
		if (compressed.length < input.length) {
			return { data: compressed, method: 8 };
		}
		return { data: input, method: 0 };
	} catch {
		return { data: input, method: 0 };
	}
}

function dosDateTime(date: Date): { time: number; date: number } {
	const yr = Math.max(1980, date.getFullYear()) - 1980;
	const mo = date.getMonth() + 1;
	const dy = date.getDate();
	const hr = date.getHours();
	const mn = date.getMinutes();
	const sc = Math.floor(date.getSeconds() / 2);
	return {
		time: (hr << 11) | (mn << 5) | sc,
		date: (yr << 9) | (mo << 5) | dy,
	};
}

export async function zipSingleFile(file: File): Promise<{ blob: Blob; filename: string }> {
	const raw = new Uint8Array(await file.arrayBuffer());
	const checksum = crc32(raw);
	const { data: payload, method } = await deflateRaw(raw);

	const safeInnerName = file.name.replace(/[\\/:*?"<>|]+/g, "_");
	const nameBytes = new TextEncoder().encode(safeInnerName);
	const { time: dosTime, date: dosDate } = dosDateTime(new Date(file.lastModified || Date.now()));

	const localHeaderLen = 30 + nameBytes.length;
	const cdHeaderLen = 46 + nameBytes.length;
	const eocdLen = 22;
	const totalLen = localHeaderLen + payload.length + cdHeaderLen + eocdLen;

	const out = new Uint8Array(totalLen);
	const view = new DataView(out.buffer);
	let offset = 0;

	// Local File Header
	view.setUint32(offset, 0x04034b50, true); offset += 4;
	view.setUint16(offset, 20, true); offset += 2; // version needed
	view.setUint16(offset, 0x0800, true); offset += 2; // UTF-8 filename flag
	view.setUint16(offset, method, true); offset += 2;
	view.setUint16(offset, dosTime, true); offset += 2;
	view.setUint16(offset, dosDate, true); offset += 2;
	view.setUint32(offset, checksum, true); offset += 4;
	view.setUint32(offset, payload.length, true); offset += 4;
	view.setUint32(offset, raw.length, true); offset += 4;
	view.setUint16(offset, nameBytes.length, true); offset += 2;
	view.setUint16(offset, 0, true); offset += 2; // extra field length
	out.set(nameBytes, offset); offset += nameBytes.length;

	// File data
	out.set(payload, offset); offset += payload.length;

	// Central Directory Header
	const cdOffset = offset;
	view.setUint32(offset, 0x02014b50, true); offset += 4;
	view.setUint16(offset, 20, true); offset += 2; // version made by
	view.setUint16(offset, 20, true); offset += 2; // version needed
	view.setUint16(offset, 0x0800, true); offset += 2; // UTF-8 flag
	view.setUint16(offset, method, true); offset += 2;
	view.setUint16(offset, dosTime, true); offset += 2;
	view.setUint16(offset, dosDate, true); offset += 2;
	view.setUint32(offset, checksum, true); offset += 4;
	view.setUint32(offset, payload.length, true); offset += 4;
	view.setUint32(offset, raw.length, true); offset += 4;
	view.setUint16(offset, nameBytes.length, true); offset += 2;
	view.setUint16(offset, 0, true); offset += 2; // extra len
	view.setUint16(offset, 0, true); offset += 2; // comment len
	view.setUint16(offset, 0, true); offset += 2; // disk start
	view.setUint16(offset, 0, true); offset += 2; // internal attr
	view.setUint32(offset, 0, true); offset += 4; // external attr
	view.setUint32(offset, 0, true); offset += 4; // local header offset
	out.set(nameBytes, offset); offset += nameBytes.length;

	// End of Central Directory
	view.setUint32(offset, 0x06054b50, true); offset += 4;
	view.setUint16(offset, 0, true); offset += 2; // disk number
	view.setUint16(offset, 0, true); offset += 2; // cd disk
	view.setUint16(offset, 1, true); offset += 2; // entries on disk
	view.setUint16(offset, 1, true); offset += 2; // total entries
	view.setUint32(offset, cdHeaderLen, true); offset += 4;
	view.setUint32(offset, cdOffset, true); offset += 4;
	view.setUint16(offset, 0, true); // comment length

	const zipName = safeInnerName.replace(/\.zip$/i, "") + ".zip";
	return {
		blob: new Blob([out], { type: "application/zip" }),
		filename: zipName,
	};
}
