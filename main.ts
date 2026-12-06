import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "LOCK-3 FORMULA FOR AI ANIMATION VIDEO",
  "PROMPT: [STYLE: cel-shaded 2D anime, 16:9]+[CHAR @sheet: name/age/hair/outfit-hex/prop]+[PLACE+TIME+LIGHT]+[ONE ACTION, CAMERA locked/pan]+[MOOD]; NEGATIVE: morph, extra fingers, style shift, text.",
  "WORKFLOW: 1 sheet (front/side/back, 6 expressions) 2 script>shots 3-5s 3 keyframes from sheet 4 animate 5 voice/music/SFX 6 edit/upscale/freeze-frame QC.",
  "TOOLS: Flux/Midjourney (--cref sheet --cw 80 --seed 42)>Kling/Runway image-to-video (5s, motion 5/10, fixed camera)>ElevenLabs>Suno>Premiere/CapCut.",
  "CHARACTER LOCK: same sheet/seed/outfit hex every shot, never text-only, reject drift. SOUND LOCK: one voice ID/character, fixed EQ/reverb, repeating motif, reused SFX.",
  "QUALITY LOCK: 1920x1080, 24fps, style phrase verbatim, moderate motion. CARRY: shot N end-frame=shot N+1 start ref; append continuity (prop, light, costume) to every prompt.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");
