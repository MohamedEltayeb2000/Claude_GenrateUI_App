import { describe, test, expect } from "vitest";
import * as actions from "@/actions";

describe("repro", () => {
  test("resolves", () => {
    expect(typeof actions.signIn).toBe("function");
  });
});
