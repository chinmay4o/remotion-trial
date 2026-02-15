# STRICT RULES FOR VIDEO ANALYSIS AND REPLICATION

## CRITICAL: READ THIS BEFORE ANY VIDEO ANALYSIS TASK

---

## MISTAKES MADE PREVIOUSLY (DO NOT REPEAT)

### Mistake 1: Partial Analysis
- **What happened:** Given a 1 minute 40 second video, only analyzed the first 20 seconds
- **Why it was wrong:** Created a 13-second video instead of a 100-second video
- **Rule:** ANALYZE THE ENTIRE VIDEO. Every single second. No exceptions.

### Mistake 2: Sparse Frame Sampling
- **What happened:** Extracted 986 frames but only looked at ~20 of them (frames 1-50, then random jumps to 100, 200, 500, etc.)
- **Why it was wrong:** Missed 95% of the content, transitions, and timing
- **Rule:** Analyze EVERY frame systematically. If there are 986 frames, document patterns from ALL of them.

### Mistake 3: Ignored Audio/Narration
- **What happened:** Completely skipped extracting and transcribing the audio track
- **Why it was wrong:** The narration determines timing, pacing, and story flow. Text must sync with voiceover.
- **Rule:** ALWAYS extract audio first. Transcribe with timestamps. Match visuals to narration.

### Mistake 4: Rushed to Show Progress
- **What happened:** Started building components after minimal analysis to appear productive
- **Why it was wrong:** Built the wrong thing. Had to redo everything.
- **Rule:** COMPLETE analysis before writing ANY code. Patience over speed.

### Mistake 5: Made Assumptions
- **What happened:** Assumed patterns from first 20 seconds would repeat throughout
- **Why it was wrong:** Every section of a video can have different techniques, colors, layouts
- **Rule:** NEVER assume. Verify every section of the video independently.

### Mistake 6: Did Not Follow Instructions
- **What happened:** User said "analyze frame-by-frame" but I analyzed sporadically
- **Why it was wrong:** User's instructions were clear. I chose to interpret them loosely.
- **Rule:** Follow instructions LITERALLY. If user says "every frame" - analyze EVERY frame.

---

## MANDATORY PROCESS FOR VIDEO ANALYSIS

### Step 1: Extract Audio FIRST
```
ffmpeg -i "video.mp4" -vn -acodec mp3 "audio.mp3"
```
- Transcribe the entire narration
- Note timestamps for each sentence/phrase
- This determines the structure of the entire video

### Step 2: Extract ALL Frames at 30fps
```
ffmpeg -i "video.mp4" -vf "fps=30" "frames/frame_%05d.png"
```
- ALWAYS extract at 30fps to capture all animation details
- For a 100-second video at 30fps = 3000 frames
- ALL frames must be accounted for
- This captures micro-animations between keyframes

### Step 3: Systematic Frame Analysis
- Analyze frames in ORDER: 1, 2, 3, 4, 5... not 1, 50, 100, 500
- Group frames into scenes based on visual changes
- Document EVERY scene transition
- Note the EXACT frame numbers where changes occur

### Step 4: Create Complete Specification
Before writing ANY code, document:
- Total video duration
- Number of scenes
- For EACH scene:
  - Start frame and end frame (at 30fps)
  - Duration in seconds
  - Background color (exact hex)
  - Text content (exact words)
  - Text color (exact hex)
  - Font size (in pixels, estimated from frame)
  - Font weight (regular, bold, black)
  - Text position (center, left, right, top, bottom, exact coordinates if needed)
  - Animation type (fade, slide, scale, rotate, typewriter, etc.)
  - Animation timing (which frames show animation progress)
  - Animation state per frame (e.g., "frame 1-5: text at 0% opacity, frame 6-10: text fading in 0%→100%")
  - Audio/narration that plays during this scene
- Transitions between scenes (hard cut, fade, wipe, etc.)
- Compare consecutive frames (frame N vs frame N+1) to identify:
  - What changed (position, opacity, scale, color)
  - Animation curve (linear, ease-in, ease-out)
  - Duration of animation in frames

### Step 5: Verify Completeness
- Specification duration MUST match video duration
- Every second of the video must be accounted for
- If video is 1:40, your spec must cover 1:40

### Step 6: THEN Build
Only after Steps 1-5 are COMPLETE, start building components.

---

## PHASE 2: VIDEO GENERATION RULES

### Mistake Made During Generation
- **What happened:** Created a 13-second video when the specification should have been for 1:40
- **Why it was wrong:** Did not refer back to the specification while building
- **Rule:** CONSTANTLY cross-reference the specification during generation

### Mandatory Generation Process

#### Step 1: Verify Specification Completeness
Before writing ANY generation code:
- Confirm spec covers FULL video duration
- Confirm ALL scenes are documented
- Confirm audio/narration is transcribed with timestamps

#### Step 2: Build Scene-by-Scene
- Create ONE scene at a time
- After each scene, VERIFY it matches the specification:
  - Does the duration match?
  - Does the text match exactly?
  - Do the colors match (exact hex)?
  - Does the animation timing match?
  - Does it sync with the narration timestamp?

#### Step 3: Cross-Reference Continuously
For EVERY scene you build:
1. Open the specification
2. Find the corresponding scene documentation
3. Match EVERY property:
   - Frame start/end
   - Duration
   - Background color
   - Text content
   - Text styling
   - Animation type
   - Narration sync
4. Do NOT move to next scene until current scene matches spec

#### Step 4: Duration Checkpoint
After building all scenes:
- Calculate total duration of generated video
- Compare to reference video duration
- They MUST match (within 1-2 seconds tolerance)
- If generated video is 13 seconds and reference is 100 seconds, something is WRONG

#### Step 5: Frame-by-Frame Verification
Before declaring "done":
- Extract frames from generated video
- Compare key frames against reference frames
- Verify visual accuracy at multiple timestamps:
  - Beginning (0-10 seconds)
  - Middle (40-50 seconds)
  - End (last 10 seconds)

### Generation DO NOTs

- DO NOT build all scenes from memory - always refer to spec
- DO NOT skip scenes because they "seem similar"
- DO NOT generate a video shorter than the reference
- DO NOT declare "done" without duration verification
- DO NOT assume your code is correct - verify visually
- DO NOT ignore the narration timing

### Generation Checkpoints

After every 10 scenes built, STOP and verify:
1. Total duration so far matches expected
2. Each scene matches specification
3. Narration sync is maintained

---

## DO NOT

- DO NOT analyze only part of the video
- DO NOT skip the audio extraction
- DO NOT assume patterns repeat
- DO NOT rush to show progress
- DO NOT write code before completing analysis
- DO NOT sample frames randomly - go in order
- DO NOT interpret instructions loosely - follow them literally
- DO NOT say "this is enough" until you've covered 100% of the content

---

## REMEMBER

**Thoroughness over speed.**
**Completeness over quick wins.**
**Following instructions over showing initiative.**

If the user gives you a 1-hour video, you analyze all 1 hour.
If the user gives you a 10-second video, you analyze all 10 seconds.

The output quality depends entirely on the analysis quality.
Cutting corners in analysis = garbage output.

---

## ACKNOWLEDGMENT

### Before Starting Video ANALYSIS, confirm:
1. "I will analyze the ENTIRE video duration"
2. "I will extract and transcribe the audio first"
3. "I will analyze frames systematically, not randomly"
4. "I will complete the full specification before writing code"
5. "I will not rush or cut corners"

### Before Starting Video GENERATION, confirm:
1. "I have a COMPLETE specification covering the full video duration"
2. "I will build scene-by-scene, verifying each against the spec"
3. "I will cross-reference the specification for EVERY scene"
4. "I will verify the total duration matches the reference"
5. "I will not declare 'done' until duration and visuals are verified"
6. "Generated video duration MUST match reference video duration"

### Final Delivery Checklist:
- [ ] Reference video duration: ___ seconds
- [ ] Generated video duration: ___ seconds
- [ ] All scenes accounted for: YES/NO
- [ ] Narration synced: YES/NO
- [ ] Frame-by-frame spot check done: YES/NO
