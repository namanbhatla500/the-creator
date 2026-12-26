import { describe, expect, it } from "vitest";
import { projectName } from "../src/index.js";

describe("project setup", () => {
  it("exposes the project name", () => {
    expect(projectName).toBe("The Creator");
  });
});
