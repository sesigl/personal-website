/** A point in 3D. x goes right, y goes down, z comes towards the viewer. */
export type Vector = [number, number, number];

const CANDIDATES_PER_POINT = 5;

export function normalize(vector: Vector): Vector {
    const length = Math.hypot(vector[0], vector[1], vector[2]);

    return length === 0 ? [0, 0, 1] : [vector[0] / length, vector[1] / length, vector[2] / length];
}

/** Cosine similarity of two unit vectors: 1 is the same direction, -1 the opposite. */
export function similarity(a: Vector, b: Vector): number {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

/** Moves `from` towards `to` by `amount` (0 to 1) and stays on the unit sphere. */
export function blend(from: Vector, to: Vector, amount: number): Vector {
    return normalize([
        from[0] + (to[0] - from[0]) * amount,
        from[1] + (to[1] - from[1]) * amount,
        from[2] + (to[2] - from[2]) * amount,
    ]);
}

/**
 * The embeddings of the hero animation: unit vectors spread evenly over the
 * sphere, but not in a regular pattern. `random` makes the result repeatable
 * in tests.
 */
export function buildEmbeddings(count: number, random: () => number): Vector[] {
    const points: Vector[] = [];
    const randomPoint = (): Vector => {
        const z = random() * 2 - 1;
        const angle = random() * Math.PI * 2;
        const radius = Math.sqrt(1 - z * z);

        return [radius * Math.cos(angle), radius * Math.sin(angle), z];
    };

    // Best-candidate sampling: of several random points, keep the one that is
    // least similar to all points so far. This avoids clumps and holes.
    for (let index = 0; index < count; index++) {
        let best = randomPoint();
        let bestCloseness = Infinity;

        for (let attempt = 0; attempt < CANDIDATES_PER_POINT; attempt++) {
            const candidate = randomPoint();
            const closeness = points.reduce((max, point) => Math.max(max, similarity(point, candidate)), -1);

            if (closeness < bestCloseness) {
                best = candidate;
                bestCloseness = closeness;
            }
        }

        points.push(best);
    }

    return points;
}

/** Turns a point around the vertical axis by `yaw`, then tips it towards the viewer by `tilt` (radians). */
export function rotate(point: Vector, yaw: number, tilt: number): Vector {
    const x = point[0] * Math.cos(yaw) + point[2] * Math.sin(yaw);
    const z = -point[0] * Math.sin(yaw) + point[2] * Math.cos(yaw);

    return [x, point[1] * Math.cos(tilt) - z * Math.sin(tilt), point[1] * Math.sin(tilt) + z * Math.cos(tilt)];
}

/** Indexes of the `k` points most similar to the query, best first. */
export function nearestNeighbors(points: Vector[], query: Vector, k: number): number[] {
    const best: { index: number; score: number }[] = [];

    points.forEach((point, index) => {
        const score = similarity(point, query);

        if (best.length < k || score > best[best.length - 1].score) {
            const position = best.findIndex((entry) => score > entry.score);

            best.splice(position === -1 ? best.length : position, 0, { index, score });
            best.length = Math.min(best.length, k);
        }
    });

    return best.map((entry) => entry.index);
}

/** The query that wanders over the front of the sphere when nobody points at anything. */
export function wanderingQuery(seconds: number): Vector {
    return normalize([0.8 * Math.sin(seconds * 0.13), 0.65 * Math.sin(seconds * 0.094 + 1.3), 0.7]);
}

/** Two unit vectors at right angles to `vector` and to each other. */
export function tangents(vector: Vector): [Vector, Vector] {
    const helper: Vector = Math.abs(vector[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const first = normalize(cross(vector, helper));

    return [first, cross(vector, first)];
}

function cross(a: Vector, b: Vector): Vector {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
