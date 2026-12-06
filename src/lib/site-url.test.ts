import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { siteUrl } from "@/lib/site-url";

const original = process.env.NEXT_PUBLIC_SITE_URL;
afterEach(() => { if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL; else process.env.NEXT_PUBLIC_SITE_URL = original; });

test("an unset site URL falls back to the public domain, not localhost", () => {
  delete process.env.NEXT_PUBLIC_SITE_URL;
  assert.equal(siteUrl(), "https://anchorship.nl");
  assert.equal(siteUrl(undefined), "https://anchorship.nl");
});

test("a configured site URL is reduced to its origin and tolerates a missing scheme", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://www.anchorship.nl/some/path/";
  assert.equal(siteUrl(), "https://www.anchorship.nl");
  process.env.NEXT_PUBLIC_SITE_URL = "anchorship.nl";
  assert.equal(siteUrl(), "https://anchorship.nl");
});

test("an unusable site URL falls back instead of throwing", () => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://exa mple.com";
  assert.equal(siteUrl("http://localhost:3000"), "http://localhost:3000");
});
