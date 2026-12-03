import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { canAdd, prune, resolveVisit } from "./visit";

describe("resolveVisit (N&G menu)", () => {
  it("accepts single services", () => {
    for (const s of catalog.services) expect(resolveVisit(catalog, [s.id])).toEqual([s.id]);
  });

  it("rejects services for different people", () => {
    expect(resolveVisit(catalog, ["mens-cut", "womens-cut"])).toBeNull();
    expect(resolveVisit(catalog, ["boys-cut", "balayage"])).toBeNull();
  });

  it("rejects two cuts, two colours, or two unrelated mains", () => {
    expect(resolveVisit(catalog, ["skin-fade", "mens-graded"])).toBeNull();
    expect(resolveVisit(catalog, ["full-colour", "womens-cut", "womens-hair-design"])).toBeNull();
    expect(resolveVisit(catalog, ["root-colour", "balayage"])).toBeNull();
    expect(resolveVisit(catalog, ["womens-cut", "blow-dry"])).toBeNull();
    // A cut & finish already includes the finish: a colour takes a cut or a blow-dry, not both.
    expect(resolveVisit(catalog, ["balayage", "womens-cut", "blow-dry"])).toBeNull();
    expect(resolveVisit(catalog, ["colour-consultation", "full-colour"])).toBeNull();
  });

  it("puts the main first and add-ons after, in menu order", () => {
    expect(resolveVisit(catalog, ["womens-cut", "full-colour"])).toEqual(["full-colour", "womens-cut"]);
    expect(resolveVisit(catalog, ["blow-dry", "balayage"])).toEqual(["balayage", "blow-dry"]);
    expect(resolveVisit(catalog, ["deep-treatment", "mens-semi-colour", "skin-fade"])).toEqual(["mens-semi-colour", "skin-fade", "deep-treatment"]);
    // Men's colour, then a cut (client, 3 Dec 2026); toner after highlights; a massage with anything for adults.
    expect(resolveVisit(catalog, ["mens-cut", "mens-permanent-colour"])).toEqual(["mens-permanent-colour", "mens-cut"]);
    expect(resolveVisit(catalog, ["toner", "half-highlights"])).toEqual(["half-highlights", "toner"]);
    expect(resolveVisit(catalog, ["back-massage", "womens-cut", "highlights", "toner"])).toEqual(["highlights", "womens-cut", "back-massage", "toner"]);
    expect(resolveVisit(catalog, ["head-massage", "mens-cut"])).toEqual(["mens-cut", "head-massage"]);
    expect(resolveVisit(catalog, ["head-massage", "back-massage"])).toBeNull();
    expect(resolveVisit(catalog, ["mens-semi-colour", "root-colour"])).toBeNull();
    expect(resolveVisit(catalog, ["deep-treatment", "mens-cut"])).toEqual(["mens-cut", "deep-treatment"]);
  });
});

describe("canAdd / prune", () => {
  it("offers add-ons that fit the current visit", () => {
    const fits = (ids: string[]) => catalog.services.filter((s) => canAdd(catalog, ids, s.id)).map((s) => s.id);
    // The beard trim joins a men's service (client, 1 Dec 2026).
    expect(fits(["mens-cut"])).toEqual(["beard-trim", "mens-semi-colour", "mens-permanent-colour", "deep-treatment", "head-massage", "back-massage"]);
    expect(fits(["beard-trim"])).toContain("mens-two-number");
    expect(fits(["womens-cut"])).toEqual(["deep-treatment", "root-colour", "full-colour", "balayage", "t-section", "half-highlights", "highlights", "head-massage", "back-massage"]);
    expect(fits(["t-section"])).toContain("toner");
    expect(fits(["root-colour"])).not.toContain("toner");
    expect(fits(["blow-dry"])).toEqual(["deep-treatment", "root-colour", "full-colour", "balayage", "t-section", "half-highlights", "highlights", "head-massage", "back-massage"]);
    expect(fits(["full-colour"])).toContain("blow-dry");
    expect(fits(["full-colour"])).not.toContain("root-colour");
    expect(fits(["boys-cut"])).toEqual([]);
  });

  it("keeps the earliest main and what still hangs off it", () => {
    expect(prune(catalog, ["full-colour", "womens-cut"])).toEqual(["full-colour", "womens-cut"]);
    expect(prune(catalog, ["womens-cut", "blow-dry"])).toEqual(["womens-cut"]);
    expect(prune(catalog, ["mens-cut", "deep-treatment"])).toEqual(["mens-cut", "deep-treatment"]);
    expect(prune(catalog, ["blow-dry", "womens-cut"])).toEqual(["blow-dry"]);
    expect(prune(catalog, [])).toEqual([]);
  });
});
