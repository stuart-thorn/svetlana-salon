import { describe, expect, it } from "vitest";
import { arrivalFields, arrivalFrom } from "./arrival";

const site = "https://ngcanarywharf.co.uk";

describe("arrivalFrom", () => {
  it("keeps a tagged link's UTM values, replacing what was kept", () => {
    expect(arrivalFrom(`${site}/?utm_source=instagram&utm_medium=bio`, "https://l.instagram.com/", undefined)).toEqual({ utm: { source: "instagram", medium: "bio" } });
    expect(arrivalFrom(`${site}/book?utm_source=link&utm_campaign=spring-flyer`, "", { referrer: "https://www.google.com/" })).toEqual({
      utm: { source: "link", campaign: "spring-flyer" },
    });
  });
  it("otherwise keeps the first other site that sent them, never this site", () => {
    expect(arrivalFrom(`${site}/`, "https://l.instagram.com/?u=x", undefined)).toEqual({ referrer: "https://l.instagram.com/?u=x" });
    expect(arrivalFrom(`${site}/book`, `${site}/prices`, undefined)).toBeUndefined();
    const kept = { utm: { source: "instagram", medium: "bio" } };
    expect(arrivalFrom(`${site}/book`, "https://www.google.com/", kept)).toBe(kept);
    expect(arrivalFrom(`${site}/`, "", undefined)).toBeUndefined();
    expect(arrivalFrom(`${site}/`, "android-app://com.instagram.android", undefined)).toBeUndefined();
  });
  it("ignores UTM values without a source", () => {
    expect(arrivalFrom(`${site}/?utm_medium=bio`, "", undefined)).toBeUndefined();
  });
});

describe("arrivalFields", () => {
  it("gives only what there is", () => {
    expect(arrivalFields(undefined)).toEqual({});
    expect(arrivalFields({ referrer: "https://t.co/x" })).toEqual({ referrer: "https://t.co/x" });
  });
});
