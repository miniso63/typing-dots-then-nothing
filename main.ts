// Dots Then Nothing - entry for a make.fun one-liner bounty.
// Brief: one line, at most 140 characters: the funniest thought a
// person has while watching someone type and then stop, carrying one
// believable personal detail from the writer's own day. Judged
// pairwise on the twist on the typing dots, then the personal
// detail, then how cleanly the line lands on a first read.
// Offline, no dependencies, deterministic.
//
// Candidates drafted for this entry:
//   1. "I reheated my coffee twice for those dots, and now we're both bitter, lukewarm, and unfinished."
//   2. "Those dots had me planning a wedding, a breakup, and a breezy 'no worries!' while my fries went cold."
//   3. "I stood in a towel, shampoo still in my hair, watching those dots decide my whole personality."
//   4. "My cold toast and I just watched three dots write a novel, then delete the author."
//   5. "I paused my show, muted my mom, and braced for a paragraph; I got ghosted by punctuation."
//   6. "Three dots, then nothing: even my dying phone battery committed longer than you did."
//   7. "I put my ice cream back in the freezer for this cliffhanger, and now both of us are melting."
//   8. "Cool, I held my breath through my whole elevator ride for a message that chose silence."
//   9. "I sat on the closed toilet lid, fully dressed, rehearsing 'haha yeah' for a message that never arrived."
//  10. "Somewhere, a deleted 'we need to talk' just saved my Sunday and ruined it anyway."
//
// Revision note: candidate 1 (reheated coffee / bitter / unfinished)
// has the neatest pun, but its twist is about the coffee, not the
// dots. Candidate 2 wins the brief's first judging criterion: the
// dots themselves trigger a whole relationship arc - wedding,
// breakup, then the breezy "no worries!" we all pretend to mean -
// while the fries going cold is the small, lived-in detail that
// grounds the spiral in an actual lunch. It also lands in one read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Those dots had me planning a wedding, a breakup, and a breezy 'no worries!' while my fries went cold.";

if (line.includes("\n") || line.length > 140) {
  throw new Error(`line must be one line of at most 140 chars, got ${line.length}`);
}
// The brief in guards: the typing dots, the spiral twist, and the
// one believable personal detail must all survive any future edit.
for (const piece of ["dots", "wedding", "breakup", "no worries", "fries went cold"]) {
  if (!line.includes(piece)) throw new Error(`line lost a required beat: ${piece}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
writeFileSync(
  join(outDir, "dossier.json"),
  JSON.stringify({ text: line, screenshots: [] }, null, 2) + "\n",
  { mode: 0o644 },
);
console.log(line);
