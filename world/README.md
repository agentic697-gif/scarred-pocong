# World: sets, light and camera matched to the reference Shorts

Everything here is tuned by measurement to the 3 reference Shorts (numbers in `../reference-study/match_rules.json`).
Open `studio.html` in a browser (serve the folder, e.g. `npx serve .`) to see the three sets with the auto camera running.

| File | What it does |
|---|---|
| `look.js` | The house look: filmic tone, depth of field from the depth buffer, bulb glow, vignette, lifted blacks, fine grain. `TARGETS` holds each reference's measured numbers. |
| `sets.js` | Three ready-made sets, in meters, character mark at the origin: **room** (dim study, one bare bulb over the character), **street** (frontier main street at golden hour), **alley** (neon alley at night with a warm service window). Each set carries its own look settings. |
| `director.js` | The camera director. `plan(seconds,{mood})` makes shots; `camAt(shot,t,subject)` gives the camera. |
| `studio.html` | Puts our character (cards from the rig) in a set and runs the director. Headless API: `LOAD`, `RENDER(frame)`, `STILL(size,az)`, `PLAN()`. |
| `kit.js` | Shared pieces: textures, boxes, bulbs with glow, signs. |
| `check_look.py` | Measures a still exactly like the reference study did and prints ours next to theirs. |
| `tools/` | `cast.mjs` renders character cards from `../index.html`; `still.mjs` and `board.mjs` render test stills and a storyboard (set `CHROME=/path/to/chrome` if Playwright has no browser). |

## Camera rules built into the director

- Shot length is lognormal around a median of **2.25 s** (`normal`), **4.4 s** (`calm`) or **1.5 s** (`fast`). A 3,000 s test plan gave medians of 2.28, 4.31 and 1.51 s.
- The main move per shot is a push-in 71% of the time (4.1% image scale per second), a pull-out 19% (6.3%/s), plus a few rolls (1 to 3 degrees), tilts and statics.
- Transitions are 33% hard cuts, 23% quick dissolves (4 frames) and 44% long dissolves (11 frames).
- Framing is set by head diameter as a share of frame height: close 0.29 to 0.39, medium 0.19 to 0.22, wide 0.09 to 0.13. The head centre sits at x 0.51, y 0.45.
- Eases use cubic-bezier(0.5, 0.3, 0.6, 1.0). The vertical FOV is 34 degrees.
- 180-degree rule: the camera stays on the front half, within each set's azimuth limit (room 55°, street 40°, alley 20°). Every cut changes size or angle by at least 20°.
- The camera never shoots through walls or props: if anything blocks the line to the head, the camera moves in front of it.

## How close the look is (our planned shots vs the reference, same measuring code)

| Set | L ours / theirs | Edge vs centre | Warmth b | Light pool radius |
|---|---|---|---|---|
| room | 27.7 / 24.9 | 0.46 / 0.38 | 9.3 / 6.3 | 0.10 / 0.15 |
| street | 45.8 / 40.9 | 0.59 / 0.61 | 19.6 / 16.3 | 0.33 / 0.30 |
| alley | 28.4 / 30.2 | 0.56 / 0.52 | -17.8 / -10.1 | 0.35 / 0.40 |

Still off: our backgrounds are a little less blurred than theirs (centre-to-background sharpness 4.3 to 5.6x vs 3.2 to 7.7x), and the alley is a bit bluer.

The sets are our own designs. Only the measured numbers come from the reference.
