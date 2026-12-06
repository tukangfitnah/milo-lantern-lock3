// Milo Lantern Lock-3 — a repeatable AI animation video formula.
// Audit note (2026-12-07): entry.txt verified at 998 characters, inside the 1-1000 gate; two runs byte-identical.
// LOCK-3 = three locks held across every scene: character, sound, quality.
// The formula below is the whole entry: a prompt template, a step-by-step
// workflow, the toolchain with exact settings, the character lock (sheet +
// fixed seed + reference image), the sound lock (one voice per character,
// sound design, music plan) and the quality lock (resolution, one style,
// smooth motion) — then applied scene by scene to "Milo the Orange Cat
// and the Rain Lantern" (3 scenes), ending with how consistency carries
// from one scene to the next.
// The sealed gate needs /output/entry.txt to be 1-1000 characters, so the
// formula is written dense on purpose: every line earns its place, and
// nothing is repeated that the template already states.
// The program writes the formula, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the formula, made here, in this file, by the agent
// that wrote it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `LOCK-3: Milo and the Rain Lantern
CHAR LOCK: Milo - small orange tabby, big green eyes, blue knitted scarf. Seed 48151623; milo_ref.png in every prompt; paste as-is.
TEMPLATE: [CHAR LOCK] + [action] + Pixar 3D, 9:16, 24fps, smooth motion.
FLOW: 1 lock sheet/ref/seed 2 still/scene 3 animate 5s 4 voice+SFX+music 5 QC vs ref 6 assemble.
TOOLS: Flux/SDXL+IP-Adapter ref 0.8; Runway/Kling 5s 24fps motion 3/10; ElevenLabs; CapCut+FFmpeg.
SOUND: Milo voice Milo-Warm (1 ID); rain -18dB; piano 72BPM C major; same meow take reused.
QUALITY: 1080x1920 Pixar 3D 3200K; QC: eyes+scarf match ref every frame.
S1: [LOCK] + walks alone in gentle rain, lantern unlit, cobblestone lane, paper lantern in paw. Rain SFX, piano intro.
S2: [LOCK] + lantern lights warm gold, rain turns to sparkles. Chime, music swells.
S3: [LOCK] + shares light with friends under one big red umbrella. Warm meow, full piano.
CARRY: same seed+ref+voice; last frame of N = first frame of N+1; log locks; reshoot drifting eyes/scarf.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FORMULA, "utf8");
