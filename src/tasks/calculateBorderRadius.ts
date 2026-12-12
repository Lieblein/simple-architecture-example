function hashId(id: number): number {
    let h = id * 2654435761;
    h = (h ^ (h >>> 16)) >>> 0;

    return h;
}

function getChunk(hash: number, index: number): number {
    return (hash >>> (index * 5)) & 0x1f;
}

function chunkToRadius(chunk: number, range: number, min: number): number {
    return min + Math.round((chunk / 31) * range);
}

export function calculateBorderRadius(id: number, min: number, max: number): string {
    const hash = hashId(id);
    const range = max - min;

    return [0, 1, 2, 3]
        .map((i) => {
            const chunk = getChunk(hash, i);
            return chunkToRadius(chunk, range, min) + 'px';
        })
        .join(' ');
}