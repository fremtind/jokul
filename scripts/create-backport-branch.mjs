#!/usr/bin/env node
/**
 * create-backport-branch.mjs
 *
 * Setter opp en ny vedlikeholdsgren (`jokul-N.x`) som kan motta backports.
 * Kjøres etter at en ny major er publisert fra main — se "Release av ny
 * major" i README.
 *
 * Kjøring:
 *   node scripts/create-backport-branch.mjs [--major N] [--max-bump patch|minor]
 *       [--ref origin/main] [--latest] [--push] [--yes]
 *
 *   --major     Majorversjonen grenen skal vedlikeholde. Må stemme med
 *               versjonen på --ref. Standard: majoren på --ref.
 *   --ref       Commit grenen lages fra. Standard: origin/main. Oppgi en tag
 *               eller sha hvis du lager grenen i etterkant, f.eks.
 *               --ref @fremtind/jokul@6.3.1.
 *   --max-bump  Høyeste changeset-nivå som backportes hit, se under.
 *               Standard: minor med --latest, ellers patch.
 *   --latest    Grenen publiserer med npm-taggen "latest". Flagget fjernes
 *               samtidig fra øvrige grener, siden bare én kan ha det.
 *               Standard: på når grenen er den nyeste, slik den alltid er
 *               når en ny major får vedlikeholdsgren.
 *   --push      Push grenen til origin. Uten dette lages den bare lokalt.
 *   --yes       Ikke spør om noe; bruk argumenter og standardverdier.
 *
 * I en terminal spørres det om valg som ikke er gitt som argumenter (major,
 * latest, maks bump, push), med et siste "Fortsette?" før noe skjer.
 *
 * Forutsetter en ren arbeidskatalog på en gren som skal inn i main, siden
 * registerendringen (punkt 3) legges igjen der ucommittet.
 *
 * Dette gjør scriptet:
 *
 *   1. Oppretter `jokul-N.x` fra --ref i en midlertidig worktree.
 *   2. Markerer @fremtind/stylelint-config-jkl som privat på grenen. Pakken
 *      har eget versjonsløp og publiseres kun fra main. Uten dette vil
 *      Changesets forsøke å publisere versjoner som allerede finnes når en
 *      backportet changeset bumper pakken.
 *   3. Legger grenen til i .github/maintained-versions.json i arbeidskatalogen
 *      din. Registeret styrer to ting: hvilke grener backport.yml lager
 *      cherry-pick-PR-er til (`maxBump`, via find-backport-targets.mjs), og
 *      hvilken gren som publiserer med npm-taggen "latest" (`latest`, via
 *      find-release-tag.mjs).
 *   4. Pusher grenen hvis --push er satt.
 *
 * Registerendringen skal committes på main via en vanlig PR. Ingen av scriptene
 * leser registeret fra vedlikeholdsgrenene — find-release-tag.mjs henter det
 * fra main, og find-backport-targets.mjs kjører bare fra PR-er mot main — så
 * den nye grenen trenger ingen egen kopi og endringen skal ikke backportes.
 * Men PR-en må være merget før grenen
 * publiserer, ellers brukes version-N som npm-tag selv om grenen skal være
 * latest.
 *
 * Feiler noe underveis, ryddes det opp: den lokale grenen slettes og
 * registeret tilbakestilles, slik at en ny kjøring starter fra samme
 * tilstand. Rekkefølgen over er valgt så pushen skjer sist, siden den er det
 * eneste scriptet ikke kan angre. Rakk pushen frem før den feilet, må grenen
 * slettes på origin manuelt før du kjører på nytt.
 *
 * Grenbeskyttelse og merge-kø dekkes av GitHub-rulesets som matcher
 * `jokul-[0-9].x`, så de trenger ikke settes opp per gren. Derfor er N
 * begrenset til ett siffer.
 */

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const MAINTAINED_VERSIONS = join(ROOT, ".github/maintained-versions.json");
const STYLELINT_PACKAGE = "packages/stylelint-config-jkl/package.json";
const BUMPS = ["patch", "minor"];

function arg(name) {
    const index = process.argv.indexOf(`--${name}`);
    return index === -1 ? undefined : process.argv[index + 1];
}

function git(args, cwd = ROOT) {
    return execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
}

function fail(message) {
    console.error(message);
    process.exit(1);
}

const USAGE =
    "Bruk: node scripts/create-backport-branch.mjs [--major <N>] [--max-bump patch|minor] [--ref <ref>] [--latest] [--push] [--yes]";

// Uten --yes spørres det om valg som ikke er gitt som argumenter
const interactive = process.stdin.isTTY && !process.argv.includes("--yes");
const rl = interactive
    ? createInterface({ input: process.stdin, output: process.stdout })
    : undefined;

async function ask(question, fallback) {
    const answer = (await rl.question(`${question} [${fallback}] `)).trim();
    return answer || fallback;
}

async function confirm(question, fallback) {
    const answer = await ask(question, fallback ? "J/n" : "j/N");
    return /^(j|ja|y|yes)$/i.test(answer) || answer === "J/n";
}

async function choose(question, options, fallback) {
    for (;;) {
        const answer = await ask(
            `${question} (${options.join("/")})`,
            fallback,
        );
        if (options.includes(answer)) return answer;
        console.log(`Velg en av: ${options.join(", ")}.`);
    }
}

// ── Les eksisterende oppsett ──────────────────────────────────────────────────

if (git(["status", "--porcelain"])) {
    fail("Arbeidskatalogen har ucommittede endringer. Rydd opp først.");
}

git(["fetch", "origin", "--prune"]);

const targets = JSON.parse(readFileSync(MAINTAINED_VERSIONS, "utf8"));
const branchMajor = (t) => Number(t.branch.match(/\d+/)?.[0]);
const highestMajor = Math.max(0, ...targets.map(branchMajor));
const ref = arg("ref") ?? "origin/main";

// Versjonen på ref avgjør hvilken major grenen kan vedlikeholde. Registeret
// kan ikke brukes til dette: det sier hva som finnes, ikke hva som er
// publisert fra ref.
const refVersion = JSON.parse(
    git(["show", `${ref}:packages/jokul/package.json`]),
).version;
const refMajor = refVersion.split(".")[0];

if (refVersion.includes("-")) {
    console.warn(
        `Advarsel: ${ref} står på en prerelease (${refVersion}). Vedlikeholdsgrener lages normalt fra en publisert major.`,
    );
}

// ── Valg ──────────────────────────────────────────────────────────────────────

let major = arg("major");
if (!major && interactive) {
    major = await ask("Hvilken major skal få en vedlikeholdsgren?", refMajor);
}
major ??= refMajor;
if (!/^[0-9]+$/.test(major)) {
    fail(USAGE);
}
// Rulesettene i GitHub (review, tester, merge-kø) matcher `jokul-[0-9].x`, så
// grennavnet må ha nøyaktig ett siffer — også `07` faller utenfor
if (major.length > 1) {
    fail(
        `Rulesettene dekker bare jokul-[0-9].x. Utvid mønsteret i GitHub før du lager jokul-${major}.x.`,
    );
}
if (major !== refMajor) {
    fail(
        `${ref} er på ${refVersion}, så jokul-${major}.x kan ikke lages derfra. Bruk --ref med en tag eller sha fra ${major}.x, f.eks. --ref @fremtind/jokul@${major}.0.0.`,
    );
}
const branch = `jokul-${major}.x`;

if (
    git(["branch", "--list", branch]) ||
    git(["ls-remote", "--heads", "origin", branch])
) {
    fail(`Grenen ${branch} finnes allerede.`);
}
if (targets.some((t) => t.branch === branch)) {
    fail(`${branch} står allerede i .github/maintained-versions.json.`);
}

const latestFlag = process.argv.includes("--latest");
// Den nyeste vedlikeholdsgrenen er alltid den som publiserer "latest"
const isNewest = Number(major) > highestMajor;
let latest = latestFlag || isNewest;
if (interactive && !latestFlag) {
    latest = await confirm(
        `Skal ${branch} publisere med npm-taggen "latest"? Flagget fjernes fra øvrige grener.`,
        isNewest,
    );
} else if (latest && !latestFlag) {
    console.log(`${branch} er den nyeste grenen og får npm-taggen "latest".`);
}

let maxBump = arg("max-bump");
if (!maxBump) {
    const fallback = latest ? "minor" : "patch";
    maxBump = interactive
        ? await choose("Høyeste bump-nivå som backportes hit", BUMPS, fallback)
        : fallback;
}
if (!BUMPS.includes(maxBump)) {
    fail(`--max-bump må være en av: ${BUMPS.join(", ")}.`);
}

let push = process.argv.includes("--push");
if (!push && interactive) {
    push = await confirm(`Skal ${branch} pushes til origin nå?`, false);
}

if (interactive) {
    console.log(`
Oppsummering:
  gren:        ${branch} (fra ${ref})
  latest:      ${latest ? "ja" : "nei"}
  maks bump:   ${maxBump}
  push:        ${push ? "ja" : "nei"}
`);
    if (!(await confirm("Fortsette?", true))) {
        rl.close();
        fail("Avbrutt.");
    }
    rl.close();
}

// ── Opprett grenen, registrer den, og push ────────────────────────────────────

function writeRegistryEntry() {
    const description =
        maxBump === "patch" ? "patch changes only" : "patch and minor changes";
    const entry = {
        branch,
        maxBump,
        ...(latest && { latest: true }),
        comment: latest
            ? `Stable release branch. Receives ${description} from main.`
            : `Maintenance branch for v${major}. Receives ${description}.`,
    };

    // Kun én gren kan publisere med npm-taggen "latest"
    const updated = latest
        ? targets.map(({ latest: _, ...rest }) => rest)
        : targets;
    updated.push(entry);
    updated.sort((a, b) => branchMajor(b) - branchMajor(a));
    writeFileSync(MAINTAINED_VERSIONS, `${JSON.stringify(updated, null, 4)}\n`);
}

const worktree = join(mkdtempSync(join(tmpdir(), "jokul-backport-")), branch);
git(["worktree", "add", "-b", branch, worktree, ref]);

let completed = false;
try {
    const pkgPath = join(worktree, STYLELINT_PACKAGE);
    const pkg = readFileSync(pkgPath, "utf8");
    if (/"private":\s*true/.test(pkg)) {
        console.log("stylelint-config-jkl er allerede privat.");
    } else {
        // Tekstendring for å bevare formateringen til Biome
        writeFileSync(
            pkgPath,
            pkg.replace(/^(\s*"version":.*\n)/m, '$1    "private": true,\n'),
        );
        git(["add", STYLELINT_PACKAGE], worktree);
        // --no-verify: en fersk worktree har ikke node_modules, så
        // .husky/pre-commit (pnpm lint-staged) ville feilet. Endringen er
        // allerede formatert som Biome vil ha den.
        git(
            [
                "commit",
                "--no-verify",
                "-m",
                `chore: ikke publiser stylelint-config-jkl fra ${branch}`,
            ],
            worktree,
        );
    }

    // Før pushen, som er det eneste steget som ikke kan angres
    writeRegistryEntry();

    if (push) {
        git(["push", "-u", "origin", branch], worktree);
        console.log(`Pushet ${branch} til origin.`);
    } else {
        // --push kan ikke brukes i etterkant: en ny kjøring stopper på at
        // grenen allerede finnes
        console.log(
            `Opprettet ${branch} lokalt. Push den med \`git push -u origin ${branch}\`.`,
        );
    }
    completed = true;
} finally {
    git(["worktree", "remove", "--force", worktree]);
    if (!completed) {
        // Rydd opp, slik at en ny kjøring starter fra samme tilstand som denne
        git(["branch", "-D", branch]);
        git(["checkout", "--", MAINTAINED_VERSIONS]);
        console.error(
            `\nAvbrutt. Fjernet ${branch} lokalt og tilbakestilte registeret.`,
        );
    }
}

const nextSteps = [
    "1. Commit .github/maintained-versions.json og åpne en PR mot main.",
    latest
        ? `   Merg den før den første releasen fra ${branch}, ellers publiseres grenen med npm-taggen version-${major}.`
        : `2. Hvis ${branch} senere skal være latest: sett "latest": true på grenen i .github/maintained-versions.json og fjern flagget fra øvrige grener. Det er nok å gjøre det på main, siden registeret alltid leses derfra.`,
];

console.log(`\nNeste steg:\n  ${nextSteps.join("\n  ")}\n`);
