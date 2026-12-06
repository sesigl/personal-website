export type Embedding = [number, number, number];

export interface FieldDot {
    x: number;
    y: number;
    embedding: Embedding;
}

/** Distance over which the meaning of a place changes noticeably, in pixels. */
const WAVELENGTH = 115;

/**
 * The "meaning" of a place in the hero animation: a unit vector that changes
 * smoothly from place to place. Places close to each other are similar, and
 * some places far apart are similar too. This is what makes the pattern.
 */
export function embeddingAt(x: number, y: number): Embedding {
    const u = x / WAVELENGTH;
    const v = y / WAVELENGTH;

    return normalize([
        Math.sin(1.3 * u + 0.7 * v + 1.1) + 0.6 * Math.sin(-0.8 * u + 1.9 * v + 4.2),
        Math.sin(0.9 * u - 1.4 * v + 2.6) + 0.6 * Math.sin(2.1 * u + 0.5 * v + 0.3),
        Math.sin(-1.7 * u - 0.6 * v + 5.0) + 0.6 * Math.sin(0.4 * u + 2.3 * v + 3.7),
    ]);
}

/** Cosine similarity of two unit vectors: 1 is the same direction, -1 the opposite. */
export function similarity(a: Embedding, b: Embedding): number {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

export function normalize(vector: Embedding): Embedding {
    const length = Math.hypot(vector[0], vector[1], vector[2]);

    return length === 0 ? [1, 0, 0] : [vector[0] / length, vector[1] / length, vector[2] / length];
}

/** Moves `from` towards `to` by `amount` (0 to 1) and stays on the unit sphere. */
export function blend(from: Embedding, to: Embedding, amount: number): Embedding {
    return normalize([
        from[0] + (to[0] - from[0]) * amount,
        from[1] + (to[1] - from[1]) * amount,
        from[2] + (to[2] - from[2]) * amount,
    ]);
}

/** The query that wanders through the space when nobody points at anything. */
export function wanderingQuery(seconds: number): Embedding {
    return normalize([Math.cos(seconds * 0.11), Math.sin(seconds * 0.083 + 1), Math.sin(seconds * 0.057 + 2.4)]);
}

/** Dots in a honeycomb grid that fills the area, each with the embedding of its place. */
export function buildDotField(width: number, height: number, spacing: number): FieldDot[] {
    const dots: FieldDot[] = [];
    const rowHeight = spacing * Math.sqrt(3) / 2;

    for (let row = 0, y = spacing / 2; y < height; row++, y += rowHeight) {
        for (let x = row % 2 === 0 ? spacing / 2 : spacing; x < width; x += spacing) {
            dots.push({ x, y, embedding: embeddingAt(x, y) });
        }
    }

    return dots;
}
