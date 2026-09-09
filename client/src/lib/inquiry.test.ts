import { describe, expect, it, vi } from "vitest";
import { sendEstimate } from "./inquiry";
describe("estimate delivery", () => {
  it("reports success only after the provider accepts the request", async () => {
    const request = vi.fn().mockResolvedValue({ ok: true });
    await sendEstimate("https://example.test/form", { email: "example@example.com", message: "Sample" }, request);
    expect(request).toHaveBeenCalledOnce();
    expect(JSON.parse(request.mock.calls[0][1].body).message).toBe("Sample");
  });
  it("rejects failed delivery and missing configuration", async () => {
    const request = vi.fn().mockResolvedValue({ ok: false });
    await expect(sendEstimate("https://example.test/form", {}, request)).rejects.toThrow();
    request.mockClear();
    await expect(sendEstimate("", {}, request)).rejects.toThrow();
    expect(request).not.toHaveBeenCalled();
  });
});
