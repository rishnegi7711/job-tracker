import { env } from "../env";
import bcrypt from "bcryptjs";
import {
  ApplicationSchema,
  type ApplicationInput,
} from "../schemas/application";
import {
  InterviewRoundSchema,
  type InterviewRoundInput,
} from "../schemas/interviewRound";
import { SEED_FIXTURES } from "./seedFixtures";
import { isAllowedSeedHost, seedTargetHost } from "./seedGuard";

// Dev-only test user. Documented in the README.
const SEED_EMAIL = "seed@applyd.dev";
const SEED_PASSWORD = "seedpassword123";
const RNG_SEED = 20261118;
const DAY_MS = 24 * 60 * 60 * 1000;

type Status = ApplicationInput["status"];
type RoundType = InterviewRoundInput["type"];

type SeedApplication = {
  application: ApplicationInput & { postingText: string };
  statusChanges: { status: Status; changedAt: Date }[];
  rounds: InterviewRoundInput[];
};

// mulberry32: small, seeded, deterministic.
function createRng(seed: number) {
  let a = seed;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) =>
    min + Math.floor(next() * (max - min + 1));
  const shuffle = <T>(items: T[]): T[] => {
    const out = [...items];
    for (let i = out.length - 1; i > 0; i--) {
      const j = int(0, i);
      [out[i], out[j]] = [out[j] as T, out[i] as T];
    }
    return out;
  };
  return { next, int, shuffle };
}

type Rng = ReturnType<typeof createRng>;

// About 40% Applied, 25% Interviewing, 25% Rejected, 10% Offer.
function statusPlan(count: number): Status[] {
  const offer = Math.round(count * 0.1);
  const interviewing = Math.round(count * 0.25);
  const rejected = Math.round(count * 0.25);
  const applied = count - offer - interviewing - rejected;
  return [
    ...Array<Status>(applied).fill("Applied"),
    ...Array<Status>(interviewing).fill("Interviewing"),
    ...Array<Status>(rejected).fill("Rejected"),
    ...Array<Status>(offer).fill("Offer"),
  ];
}

function roundTypes(rng: Rng, count: number): RoundType[] {
  const technical: RoundType[] = [
    "Technical Screen",
    "Coding Interview",
    "Take-home Assignment",
  ];
  const sequence: RoundType[] = [
    "Phone Screen",
    technical[rng.int(0, technical.length - 1)] as RoundType,
    "System Design",
    "Final Round",
  ];
  return sequence.slice(0, count);
}

// One application's timeline, as day offsets from dateApplied.
type Plan = {
  finalStatus: Status;
  interviewingAt?: number;
  closedAt?: number; // Offer or Rejected
  rounds: { type: RoundType; at: number; outcome: "Passed" | "Failed" }[];
  // How far back dateApplied may go, so that every past event fits before today.
  minDaysAgo: number;
};

function planTimeline(rng: Rng, status: Status, interviewsBeforeReject: boolean): Plan {
  if (status === "Applied") {
    return { finalStatus: status, rounds: [], minDaysAgo: 0 };
  }
  if (status === "Rejected" && !interviewsBeforeReject) {
    const closedAt = rng.int(3, 21);
    return { finalStatus: status, closedAt, rounds: [], minDaysAgo: closedAt };
  }

  const interviewingAt = rng.int(3, 7);
  let at = interviewingAt + rng.int(2, 5);
  const types =
    status === "Offer"
      ? [...roundTypes(rng, 4), "Offer Discussion" as RoundType]
      : roundTypes(rng, status === "Rejected" ? rng.int(1, 3) : rng.int(2, 4));

  const rounds: Plan["rounds"] = types.map((type, i) => {
    const round = { type, at, outcome: "Passed" as const };
    if (i < types.length - 1) at += rng.int(3, 7);
    return round;
  });

  if (status === "Interviewing") {
    // Rounds that land after today become Pending when dates are applied.
    return { finalStatus: status, interviewingAt, rounds, minDaysAgo: interviewingAt + 4 };
  }

  const last = rounds[rounds.length - 1];
  if (last && status === "Rejected") {
    rounds[rounds.length - 1] = { ...last, outcome: "Failed" };
  }
  const closedAt = (last?.at ?? interviewingAt) + rng.int(1, 4);
  return { finalStatus: status, interviewingAt, closedAt, rounds, minDaysAgo: closedAt };
}

function buildSeedData(today: Date): SeedApplication[] {
  const rng = createRng(RNG_SEED);
  const statuses = rng.shuffle(statusPlan(SEED_FIXTURES.length));
  let rejectedSoFar = 0;
  const addDays = (date: Date, days: number) => new Date(date.getTime() + days * DAY_MS);

  return SEED_FIXTURES.map((fixture, i) => {
    const status = statuses[i] as Status;
    // About half the rejections come after interviews.
    const interviewsBeforeReject = status === "Rejected" && rejectedSoFar++ % 2 === 0;
    const plan = planTimeline(rng, status, interviewsBeforeReject);

    const daysAgo = rng.int(plan.minDaysAgo, 56);
    const dateApplied = addDays(today, -daysAgo);

    const statusChanges: SeedApplication["statusChanges"] = [
      { status: "Applied", changedAt: dateApplied },
    ];
    if (plan.interviewingAt !== undefined) {
      statusChanges.push({
        status: "Interviewing",
        changedAt: addDays(dateApplied, plan.interviewingAt),
      });
    }
    if (plan.closedAt !== undefined) {
      statusChanges.push({
        status: plan.finalStatus,
        changedAt: addDays(dateApplied, plan.closedAt),
      });
    }

    // Past rounds keep their outcome. The first future round is Pending and ends the list.
    const rounds: InterviewRoundInput[] = [];
    for (const round of plan.rounds) {
      const date = addDays(dateApplied, round.at);
      if (date > today) {
        rounds.push({ type: round.type, date, outcome: "Pending" });
        break;
      }
      rounds.push({ type: round.type, date, outcome: round.outcome });
    }

    return {
      application: {
        company: fixture.company,
        role: fixture.role,
        status,
        dateApplied,
        notes: fixture.notes,
        postingText: fixture.postingText,
      },
      statusChanges,
      rounds,
    };
  });
}

// The seed writes through Prisma, so the API's 400 checks don't run. Enforce them here.
function assertSeedData(apps: SeedApplication[], now: Date): void {
  const fail = (company: string, message: string): never => {
    throw new Error(`Seed data invalid for ${company}: ${message}`);
  };
  const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

  const postings = new Set(apps.map((a) => a.application.postingText));
  if (postings.size !== apps.length) {
    throw new Error("Seed data invalid: duplicate postingText");
  }

  for (const { application, statusChanges, rounds } of apps) {
    const { company } = application;
    ApplicationSchema.parse(application);
    rounds.forEach((round) => InterviewRoundSchema.parse(round));

    const words = wordCount(application.postingText);
    if (words < 150 || words > 300) fail(company, `posting has ${words} words`);
    if (application.dateApplied > now) fail(company, "dateApplied is in the future");

    statusChanges.forEach((change, i) => {
      if (change.changedAt < application.dateApplied) fail(company, "status change before dateApplied");
      if (change.changedAt > now) fail(company, "status change in the future");
      const previous = statusChanges[i - 1];
      if (previous && change.changedAt < previous.changedAt) fail(company, "status changes out of order");
    });
    if (statusChanges[0]?.status !== "Applied") fail(company, "first status change isn't Applied");
    if (statusChanges[statusChanges.length - 1]?.status !== application.status) {
      fail(company, "last status change doesn't match status");
    }

    rounds.forEach((round) => {
      const isFuture = round.date > now;
      if (isFuture && round.outcome !== "Pending") fail(company, "future round isn't Pending");
      if (!isFuture && round.outcome === "Pending") fail(company, "past round is Pending");
    });
    if (rounds.length > 0 && !statusChanges.some((c) => c.status === "Interviewing")) {
      fail(company, "rounds without reaching Interviewing");
    }
    if (application.status === "Offer" && rounds.some((r) => r.outcome !== "Passed")) {
      fail(company, "Offer with a round that isn't Passed");
    }
    const lastRound = rounds[rounds.length - 1];
    if (application.status === "Rejected" && lastRound && lastRound.outcome !== "Failed") {
      fail(company, "Rejected after interviews but last round isn't Failed");
    }
  }
}

async function main() {
  const host = seedTargetHost(env.DATABASE_URL) ?? "(unparseable DATABASE_URL)";
  console.log(`Seed target host: ${host}`);
  if (!isAllowedSeedHost(env.DATABASE_URL)) {
    console.error("Refusing to seed: this host isn't on the dev allowlist in seedGuard.ts.");
    process.exit(1);
  }

  const now = new Date();
  const today = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
  const apps = buildSeedData(today);
  assertSeedData(apps, now);
  const hashedPassword = await bcrypt.hash(SEED_PASSWORD, 10);

  // Imported only after the guard passes, so nothing can connect to a disallowed host.
  const { default: prisma } = await import("../lib/prisma");

  try {
    const result = await prisma.$transaction(
      async (tx) => {
        const user = await tx.user.upsert({
          where: { email: SEED_EMAIL },
          update: { hashedPassword },
          create: { email: SEED_EMAIL, hashedPassword },
        });

        const countOthers = async () => {
          const others = { userId: { not: user.id } };
          const [applications, statusChanges, rounds] = await Promise.all([
            tx.application.count({ where: others }),
            tx.statusChange.count({ where: { application: others } }),
            tx.interviewRound.count({ where: { application: others } }),
          ]);
          return { applications, statusChanges, rounds };
        };

        const othersBefore = await countOthers();

        // Status changes and rounds cascade.
        await tx.application.deleteMany({ where: { userId: user.id } });

        for (const { application, statusChanges, rounds } of apps) {
          await tx.application.create({
            data: {
              ...application,
              userId: user.id,
              statusChanges: {
                create: statusChanges.map((c) => ({ ...c, backfilled: false })),
              },
              interviewRounds: { create: rounds },
            },
          });
        }

        const othersAfter = await countOthers();
        if (JSON.stringify(othersBefore) !== JSON.stringify(othersAfter)) {
          throw new Error(
            `Other users' rows changed: ${JSON.stringify(othersBefore)} -> ${JSON.stringify(othersAfter)}`,
          );
        }

        const mine = { application: { userId: user.id } };
        const [applications, statusChanges, rounds, postings] = await Promise.all([
          tx.application.count({ where: { userId: user.id } }),
          tx.statusChange.count({ where: mine }),
          tx.interviewRound.count({ where: mine }),
          tx.application.findMany({
            where: { userId: user.id },
            select: { postingText: true, status: true },
          }),
        ]);
        return { othersBefore, othersAfter, applications, statusChanges, rounds, postings };
      },
      { timeout: 60_000, maxWait: 10_000 },
    );

    const fmt = (c: { applications: number; statusChanges: number; rounds: number }) =>
      `applications=${c.applications} statusChanges=${c.statusChanges} rounds=${c.rounds}`;
    const withPosting = result.postings.filter((p) => p.postingText).length;
    const distinct = new Set(result.postings.map((p) => p.postingText)).size;
    const byStatus = result.postings.reduce<Record<string, number>>((acc, p) => {
      acc[p.status] = (acc[p.status] ?? 0) + 1;
      return acc;
    }, {});

    console.log(`Other users before: ${fmt(result.othersBefore)}`);
    console.log(`Other users after:  ${fmt(result.othersAfter)}`);
    console.log(
      `Seed user ${SEED_EMAIL}: ${fmt(result)} withPostingText=${withPosting} distinctPostings=${distinct}`,
    );
    console.log(`Statuses: ${JSON.stringify(byStatus)}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
