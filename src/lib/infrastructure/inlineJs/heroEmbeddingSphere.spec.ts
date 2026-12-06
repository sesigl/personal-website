import { describe, expect, it } from "vitest";
import { blend, buildEmbeddings, nearestNeighbors, rotate, similarity, tangents, wanderingQuery, type Vector } from "./heroEmbeddingSphere";

function seededRandom(seed: number) {
    return () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;

        return seed / 4294967296;
    };
}

describe("hero embedding sphere", () => {
    it("builds unit vectors that cover the whole sphere without clumps", () => {
        const points = buildEmbeddings(300, seededRandom(7));
        const closestPair = Math.max(...points.map((a, i) => Math.max(...points.map((b, j) => (i === j ? -1 : similarity(a, b))))));

        expect(points).toHaveLength(300);
        points.forEach((point) => expect(Math.hypot(...point)).toBeCloseTo(1, 10));
        expect(points.some((point) => point[2] > 0.8)).toBe(true);
        expect(points.some((point) => point[2] < -0.8)).toBe(true);
        expect(closestPair).toBeLessThan(0.9999);
    });

    it("is repeatable with the same random numbers", () => {
        expect(buildEmbeddings(20, seededRandom(3))).toEqual(buildEmbeddings(20, seededRandom(3)));
    });

    it("finds the nearest neighbours, best first", () => {
        const points: Vector[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [0.6, 0, 0.8], [0, 0.28, 0.96], [-1, 0, 0]];

        expect(nearestNeighbors(points, [0, 0, 1], 3)).toEqual([2, 4, 3]);
        expect(nearestNeighbors(points, [0, 0, 1], 10)).toHaveLength(6);
        expect(nearestNeighbors([], [0, 0, 1], 3)).toEqual([]);
    });

    it("rotates around the vertical axis and tilts, and keeps the length", () => {
        const quarter = rotate([0, 0, 1], Math.PI / 2, 0);
        const tilted = rotate([0, 1, 0], 0, Math.PI / 2);

        expect(quarter[0]).toBeCloseTo(1, 10);
        expect(quarter[2]).toBeCloseTo(0, 10);
        expect(tilted[2]).toBeCloseTo(1, 10);
        expect(Math.hypot(...rotate([0.6, 0.48, 0.64], 1.1, 0.4))).toBeCloseTo(1, 10);
    });

    it("keeps the wandering query on the front of the sphere", () => {
        for (let seconds = 0; seconds < 300; seconds += 7) {
            const query = wanderingQuery(seconds);

            expect(Math.hypot(...query)).toBeCloseTo(1, 10);
            expect(query[2]).toBeGreaterThan(0.5);
        }

        expect(similarity(blend(wanderingQuery(0), wanderingQuery(50), 1), wanderingQuery(50))).toBeCloseTo(1, 10);
    });

    it("gives two tangents at right angles", () => {
        for (const vector of [[0, 0, 1], [0, 1, 0], [0.6, 0.48, 0.64]] as Vector[]) {
            const [first, second] = tangents(vector);

            expect(similarity(vector, first)).toBeCloseTo(0, 10);
            expect(similarity(vector, second)).toBeCloseTo(0, 10);
            expect(similarity(first, second)).toBeCloseTo(0, 10);
            expect(Math.hypot(...second)).toBeCloseTo(1, 10);
        }
    });
});
