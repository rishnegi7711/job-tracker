// The seed may only write to these database hosts. Exact match only.
export const SEED_ALLOWED_HOSTS = [
  "localhost",
  "127.0.0.1",
  "ep-plain-paper-ab86gfm1.eu-west-2.aws.neon.tech", // dev Neon
] as const;

export function seedTargetHost(databaseUrl: string): string | null {
  try {
    return new URL(databaseUrl).hostname;
  } catch {
    return null;
  }
}

export function isAllowedSeedHost(databaseUrl: string): boolean {
  const host = seedTargetHost(databaseUrl);
  return SEED_ALLOWED_HOSTS.some((allowed) => allowed === host);
}
