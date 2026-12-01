import { describe, it, expect } from "vitest";
import { isAllowedSeedHost, seedTargetHost } from "./seedGuard";

const DEV_HOST = "ep-plain-paper-ab86gfm1.eu-west-2.aws.neon.tech";
const url = (host: string) =>
  `postgresql://user:pw@${host}/neondb?sslmode=require`;

describe("isAllowedSeedHost", () => {
  it("accepts the dev Neon host", () => {
    expect(isAllowedSeedHost(url(DEV_HOST))).toBe(true);
  });

  it("accepts localhost and 127.0.0.1", () => {
    expect(isAllowedSeedHost("postgresql://u:p@localhost:5432/db")).toBe(true);
    expect(isAllowedSeedHost("postgresql://u:p@127.0.0.1:5432/db")).toBe(true);
  });

  it("rejects a production-looking host", () => {
    expect(
      isAllowedSeedHost(url("ep-nameless-forest-a1b2c3d4.eu-west-2.aws.neon.tech")),
    ).toBe(false);
  });

  it("rejects near-misses of the dev host", () => {
    expect(isAllowedSeedHost(url(`${DEV_HOST}.evil.com`))).toBe(false);
    expect(isAllowedSeedHost(url(`x.${DEV_HOST}`))).toBe(false);
    expect(
      isAllowedSeedHost(url("ep-plain-paper-ab86gfm1-pooler.eu-west-2.aws.neon.tech")),
    ).toBe(false);
  });

  it("rejects a string that isn't a URL", () => {
    expect(seedTargetHost("not a url")).toBeNull();
    expect(isAllowedSeedHost("not a url")).toBe(false);
  });
});
