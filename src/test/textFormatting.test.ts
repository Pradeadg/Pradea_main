import { describe, it } from "node:test";
import assert from "node:assert";
import { tokenizeAchievementText } from "../utils/textFormatting.ts";
import type { TextToken } from "../utils/textFormatting.ts";
import { EXPERIENCES } from "../data/portfolioData.ts";

describe("tokenizeAchievementText", () => {
  describe("Metric Identification", () => {
    const requiredMetrics = [
      "73K+",
      "100+",
      "150+",
      "94.2%",
      "86.5",
      "6+",
      "80+",
      "68%",
    ];

    for (const metric of requiredMetrics) {
      it(`should identify "${metric}" as a metric (isMetric: true)`, () => {
        const tokens = tokenizeAchievementText(metric);
        assert.strictEqual(tokens.length, 1);
        assert.deepStrictEqual(tokens[0], {
          text: metric,
          isMetric: true,
        });
      });
    }
  });

  describe("Calendar Year Exclusion", () => {
    const calendarYears = ["2018", "2020", "2024", "2026"];

    for (const year of calendarYears) {
      it(`should exclude calendar year "${year}" from being flagged as a metric (isMetric: false)`, () => {
        const tokens = tokenizeAchievementText(year);
        assert.strictEqual(tokens.length, 1);
        assert.deepStrictEqual(tokens[0], {
          text: year,
          isMetric: false,
        });
      });
    }
  });

  describe("Sentence Boundaries and Surrounding Punctuation", () => {
    it("should preserve surrounding punctuation and sentence boundaries", () => {
      const sentence = "In 2024, Adam delivered 100+ projects with a 94.2% satisfaction score (from 86.5 in 2020).";
      const tokens = tokenizeAchievementText(sentence);

      // Reconstructed text must exactly match original sentence
      const reconstructed = tokens.map((t) => t.text).join("");
      assert.strictEqual(reconstructed, sentence);

      // Verify specific tokens
      const year2024 = tokens.find((t) => t.text === "2024");
      assert.ok(year2024, "2024 token must exist");
      assert.strictEqual(year2024.isMetric, false, "2024 must not be metric");

      const metric100 = tokens.find((t) => t.text === "100+");
      assert.ok(metric100, "100+ token must exist");
      assert.strictEqual(metric100.isMetric, true, "100+ must be metric");

      const metric94 = tokens.find((t) => t.text === "94.2%");
      assert.ok(metric94, "94.2% token must exist");
      assert.strictEqual(metric94.isMetric, true, "94.2% must be metric");

      const metric86 = tokens.find((t) => t.text === "86.5");
      assert.ok(metric86, "86.5 token must exist");
      assert.strictEqual(metric86.isMetric, true, "86.5 must be metric");

      const year2020 = tokens.find((t) => t.text === "2020");
      assert.ok(year2020, "2020 token must exist");
      assert.strictEqual(year2020.isMetric, false, "2020 must not be metric");
    });

    it("should handle empty or null string gracefully", () => {
      assert.deepStrictEqual(tokenizeAchievementText(""), []);
      assert.deepStrictEqual(tokenizeAchievementText(null as unknown as string), []);
      assert.deepStrictEqual(tokenizeAchievementText(undefined as unknown as string), []);
    });

    it("should preserve strings with no numbers or metrics intact", () => {
      const text = "Conducted user research, wireframing, and interactive prototyping.";
      const tokens = tokenizeAchievementText(text);
      assert.strictEqual(tokens.length, 1);
      assert.deepStrictEqual(tokens[0], {
        text,
        isMetric: false,
      });
    });

    it("should correctly tokenize all key achievements in portfolioData EXPERIENCES with 100% fidelity", () => {
      for (const exp of EXPERIENCES) {
        for (const achievement of exp.keyAchievements) {
          const tokens = tokenizeAchievementText(achievement);
          // Zero text alteration
          assert.strictEqual(
            tokens.map((t) => t.text).join(""),
            achievement,
            `Achievement "${achievement}" failed roundtrip equality`
          );
        }
      }
    });

    it("should handle mixed metrics and years in complex sentences", () => {
      const testCases = [
        {
          input: "Designed and published 100+ high-quality social media assets for a 73K+ follower community.",
          metrics: ["100+", "73K+"],
        },
        {
          input: "Completed 80+ client design projects across SaaS, Fintech, e-commerce, and lifestyle industries.",
          metrics: ["80+"],
        },
        {
          input: "Designed 150+ digital assets monthly for Canva Creator, Freepik, and CapCut platforms.",
          metrics: ["150+"],
        },
        {
          input: "Created rigorous brand guidelines for 5+ product lines covering logos, packaging, labels, and apparel.",
          metrics: ["5+"],
        },
        {
          input: "Reduced churn by 68% while elevating team throughput 6+ times between 2018 and 2026.",
          metrics: ["68%", "6+"],
        },
      ];

      for (const { input, metrics } of testCases) {
        const tokens = tokenizeAchievementText(input);
        const extractedMetrics = tokens.filter((t) => t.isMetric).map((t) => t.text);
        assert.deepStrictEqual(extractedMetrics, metrics);
        assert.strictEqual(tokens.map((t) => t.text).join(""), input);
      }
    });
  });
});
