import { describe, expect, it } from "vitest";
import { fields, getField, getSubField } from "../../src/lib/content";
import { catalogueSchema } from "../../src/lib/schema";

describe("catalogue", () => {
  it("has the ten major fields", () => {
    expect(fields.map((f) => f.slug)).toEqual([
      "computer-science",
      "law",
      "medical",
      "psychology",
      "education",
      "business",
      "accounts-finance",
      "engineering",
      "emerging",
      "media",
    ]);
  });

  it("publishes the Computer Science sub-fields", () => {
    expect(getField("computer-science")?.subFields.map((s) => s.slug)).toEqual([
      "artificial-intelligence",
      "software-engineering",
      "cyber-security",
      "data-science",
      "computer-science",
    ]);
  });

  it("returns nothing for unknown slugs", () => {
    expect(getField("nope")).toBeUndefined();
    expect(getSubField("computer-science", "nope")).toBeUndefined();
    expect(getSubField("nope", "cyber-security")).toBeUndefined();
  });

  it("rejects a sub-field with an empty section", () => {
    const broken = structuredClone(fields);
    broken[0].subFields[0].day = [];
    expect(catalogueSchema.safeParse(broken).success).toBe(false);
  });

  it("rejects a non-https source", () => {
    const broken = structuredClone(fields);
    broken[0].subFields[0].sources[0].url = "javascript:alert(1)";
    expect(catalogueSchema.safeParse(broken).success).toBe(false);
  });

  it("rejects duplicate slugs", () => {
    expect(catalogueSchema.safeParse([...fields, fields[0]]).success).toBe(false);
  });
});
