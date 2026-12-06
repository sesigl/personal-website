import { describe, expect, it } from "vitest";
import { blend, buildDotField, embeddingAt, similarity, wanderingQuery } from "./heroSimilarityField";

describe("hero similarity field", () => {
    it("gives every place a unit vector", () => {
        for (const [x, y] of [[0, 0], [130, 55], [612, 418], [-40, 900]]) {
            const embedding = embeddingAt(x, y);

            expect(Math.hypot(...embedding)).toBeCloseTo(1, 10);
        }
    });

    it("makes close places more similar than the average of all places", () => {
        const here = embeddingAt(300, 200);
        const dots = buildDotField(600, 400, 20);
        const average = dots.reduce((sum, dot) => sum + similarity(here, dot.embedding), 0) / dots.length;

        expect(similarity(here, here)).toBeCloseTo(1, 10);
        expect(similarity(here, embeddingAt(306, 204))).toBeGreaterThan(0.98);
        expect(average).toBeLessThan(0.6);
    });

    it("has similar places that are far apart", () => {
        const here = { x: 300, y: 200 };
        const query = embeddingAt(here.x, here.y);
        const farMatches = buildDotField(600, 400, 20).filter(
            (dot) => Math.hypot(dot.x - here.x, dot.y - here.y) > 150 && similarity(query, dot.embedding) > 0.8,
        );

        expect(farMatches.length).toBeGreaterThan(0);
    });

    it("fills the area with a honeycomb grid", () => {
        const dots = buildDotField(200, 100, 20);
        const rows = [...new Set(dots.map((dot) => dot.y))];

        expect(dots.every((dot) => dot.x > 0 && dot.x < 200 && dot.y > 0 && dot.y < 100)).toBe(true);
        expect(rows.length).toBe(6);
        expect(dots.find((dot) => dot.y === rows[0])?.x).toBe(10);
        expect(dots.find((dot) => dot.y === rows[1])?.x).toBe(20);
        expect(buildDotField(0, 0, 20)).toEqual([]);
    });

    it("keeps the query on the unit sphere while it wanders and blends", () => {
        const a = wanderingQuery(0);
        const b = wanderingQuery(40);

        expect(Math.hypot(...b)).toBeCloseTo(1, 10);
        expect(Math.hypot(...blend(a, b, 0.3))).toBeCloseTo(1, 10);
        expect(blend(a, b, 0)).toEqual(a);
        expect(similarity(blend(a, b, 1), b)).toBeCloseTo(1, 10);
    });
});
