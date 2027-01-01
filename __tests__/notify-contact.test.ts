import { afterEach, beforeEach, expect, it, vi } from "vitest";
// @ts-expect-error plain JavaScript function without types
import { handler } from "../netlify/functions/notify-contact.js";

const send = vi.fn();
beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubGlobal("fetch", send.mockReset().mockResolvedValue(new Response("{}", { status: 200 })));
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it.each([
  ["visitor@example.com", "visitor@example.com"],
  ["not an address", undefined],
  ["a@b", undefined],
  ["", undefined],
])("email %j replies to %j", async (email, expected) => {
  const res = await handler({
    httpMethod: "POST",
    headers: { origin: "https://barskydesign.pro", "x-nf-client-connection-ip": `ip-${email}` },
    body: JSON.stringify({ name: "Test", email, subject: "Hi", message: "Hello" }),
  });
  expect(res.statusCode).toBe(200);
  expect(JSON.parse(send.mock.calls[0][1].body).reply_to).toBe(expected);
});
