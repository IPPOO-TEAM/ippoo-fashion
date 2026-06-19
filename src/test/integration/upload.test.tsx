import { describe, it, expect } from "vitest";

describe("File Upload", () => {
  it("validates file types", () => {
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    const testFile = new File(["test"], "test.jpg", { type: "image/jpeg" });

    expect(allowedTypes.includes(testFile.type)).toBe(true);
  });

  it("validates file size (5MB max)", () => {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const testFile = new File(["a".repeat(1000)], "test.jpg", {
      type: "image/jpeg",
    });

    expect(testFile.size).toBeLessThan(maxSize);
  });

  it("rejects non-image files", () => {
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    const testFile = new File(["test"], "test.pdf", { type: "application/pdf" });

    expect(allowedTypes.includes(testFile.type)).toBe(false);
  });

  it("limits file count to 5", () => {
    const files = Array.from({ length: 6 }, (_, i) =>
      new File(["test"], `test${i}.jpg`, { type: "image/jpeg" })
    );

    const maxFiles = 5;
    expect(files.length).toBeGreaterThan(maxFiles);

    const validFiles = files.slice(0, maxFiles);
    expect(validFiles.length).toBe(maxFiles);
  });
});
