import { describe, expect, it } from "vitest";
import { buildNextCadenceDraft } from "@/data/cadenceResearch";

describe("Cadence editorial catalogue", () => {
  it("produces a complete research draft grounded in repository modules", () => {
    const draft = buildNextCadenceDraft([]);
    expect(draft).not.toBeNull();
    expect(draft!.mathematicalCore.length).toBeGreaterThanOrEqual(2);
    expect(draft!.mathematicalCore.some((section) => Boolean(section.equation))).toBe(true);
    expect(draft!.failureModes.length).toBeGreaterThanOrEqual(3);
    expect(draft!.sources?.length).toBeGreaterThan(0);
    expect(draft!.sources!.every((source) => source.citation && source.url.startsWith("https://"))).toBe(true);
    expect(draft!.researchMeta?.modules.length).toBeGreaterThan(0);
    expect(draft!.providersUsed).toEqual([]);
  });

  it("selects a different unpublished topic on subsequent editorial publications", () => {
    const published: string[] = [];
    const slugs = new Set<string>();
    for (let i = 0; i < 6; i++) {
      const draft = buildNextCadenceDraft(published);
      expect(draft).not.toBeNull();
      expect(slugs.has(draft!.slug)).toBe(false);
      slugs.add(draft!.slug);
      published.push(draft!.concept);
    }
    expect(buildNextCadenceDraft(published)).toBeNull();
  });

  it("uses an India-local date and deterministic date-specific slug", () => {
    const draft = buildNextCadenceDraft([]);
    expect(draft!.publishDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(draft!.slug).toContain(draft!.publishDate);
  });

  it("labels the lightweight correlation implementation honestly", () => {
    const published: string[] = [];
    let dccDraft = null as ReturnType<typeof buildNextCadenceDraft>;
    for (let i = 0; i < 6; i++) {
      const draft = buildNextCadenceDraft(published);
      if (!draft) break;
      if (draft.concept === "Dynamic Correlation and the Limits of DCC-Lite") {
        dccDraft = draft;
        break;
      }
      published.push(draft.concept);
    }
    expect(dccDraft).not.toBeNull();
    expect(dccDraft!.researchMeta?.status).toBe("approximation");
    expect(dccDraft!.insideTheSystem.annotation).toContain("not canonical DCC");
  });
});
