// ===== TYPES =====
interface Project {
  id: string;
  title: string;
  category: 'animation' | 'motion' | 'illustration';
  year: number;
  description: string;
  detail: string;
  video?: string;
  img?: string;
  gallery?: string[];
  gradient: string;
  size: 'full' | 'half';
  tools: string[];
}

type WritingType = 'script' | 'treatment' | 'storyboard' | 'essay';

interface Panel {
  gradient: string;
  caption: string;
}

interface Writing {
  id: string;
  title: string;
  type: WritingType;
  year: number;
  excerpt: string;
  content?: string;
  panels?: Panel[];
}

type Page = 'visual' | 'writing' | 'process' | 'about' | 'fishtank' | 'detail';

// ===== PROJECT DATA =====
const base = import.meta.env.BASE_URL;
const projects: Project[] = [
  {
    id: 'brain-ca-explainer-1',
    title: 'Brain-CA Explainer',
    category: 'animation',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    video: `${base}materials/brain-ca-explainer-1.mov`,
    gradient: 'linear-gradient(145deg, #c8d8e8 0%, #5878a8 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'brain-ca-explainer-2',
    title: 'Brain-CA Explainer Pt. 2',
    category: 'animation',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    video: `${base}materials/brain-ca-explainer-2.mov`,
    gradient: 'linear-gradient(145deg, #d0d8e8 0%, #6878b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'brain-ca-explainer-3',
    title: 'Brain-CA Explainer Pt. 3',
    category: 'animation',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    video: `${base}materials/brain-ca-explainer-3.mov`,
    gradient: 'linear-gradient(145deg, #d0d8e8 0%, #6878b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'apple-box',
    title: 'Apple Box',
    category: 'animation',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    video: `${base}materials/apple-box.mp4`,
    gradient: 'linear-gradient(145deg, #e8dcc8 0%, #b89860 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'head-split',
    title: 'Head Split',
    category: 'animation',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    video: `${base}materials/head-split.mp4`,
    gradient: 'linear-gradient(145deg, #e8c8c8 0%, #b06060 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'wine',
    title: 'Wine',
    category: 'animation',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    video: `${base}materials/wine.mp4`,
    gradient: 'linear-gradient(145deg, #e8c8d8 0%, #a05878 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'lady',
    title: 'Lady',
    category: 'animation',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/lady.gif`,
    gradient: 'linear-gradient(145deg, #e8d0c0 0%, #c09070 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'dream',
    title: 'Dream',
    category: 'animation',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    video: `${base}materials/dream.mp4`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'piss-guys',
    title: 'Piss Guys',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/pissguys.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'henry',
    title: 'Henry the Knifethrower',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/henry.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'judgement',
    title: 'Judgement',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/judgement.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'class-1',
    title: 'Class',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/class.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  // {
  //   id: 'class-2',
  //   title: 'Class Pt. 2',
  //   category: 'illustration',
  //   year: 2025,
  //   description: 'Description here.',
  //   detail: 'Details here.',
  //   img: `${base}materials/class-2.png`,
  //   gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
  //   size: 'half',
  //   tools: ['Tools used to make this here.'],
  // },
  {
    id: 'toiletries',
    title: 'Toiletries',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/toiletries.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'heartzilla',
    title: 'Heartzilla',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/heartzilla.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'murderman',
    title: 'Murderman',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/murderman.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'saw-the-light',
    title: 'Saw the Light',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/sawthelight.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'lady-drink',
    title: 'Lady Drink',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/ladydrink.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'ben-jerry',
    title: 'Ben and Jerry',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/ben-jerry.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'john',
    title: 'John',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/john.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'purplesleep',
    title: 'Purple Sleep',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/purplesleep.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  {
    id: 'hannah',
    title: 'Hannah',
    category: 'illustration',
    year: 2025,
    description: 'Description here.',
    detail: 'Details here.',
    img: `${base}materials/hannah.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
    tools: ['Tools used to make this here.'],
  },
  // Commented-out CDN projects removed — use local /materials/ files above
  // {
  //   id: 'lady-drink',
  //   title: 'Lady Drink',
  //   category: 'illustration',
  //   year: 2024,
  //   description: 'Character illustration. Procreate.',
  //   detail: 'A character study in color and gesture — the particular posture of someone who has earned their drink.',
  //   img: `${CDN}/41bfdd21-f417-48c3-b118-d83c2254ef0e/ladydrink.png`,
  //   gradient: 'linear-gradient(145deg, #e8d0c0 0%, #c09070 100%)',
  //   size: 'half',
  //   tools: ['Procreate', 'Character Illustration'],
  // },
  // {
  //   id: 'purple-sleep',
  //   title: 'Purple Sleep',
  //   category: 'illustration',
  //   year: 2024,
  //   description: 'Figure illustration. Procreate.',
  //   detail: 'A resting figure in purple tones. Part of an ongoing series of mood studies exploring rest and stillness.',
  //   img: `${CDN}/902da087-fe84-441d-86ae-0333b6565ad6/purplesleep.png`,
  //   gradient: 'linear-gradient(145deg, #d0c0e8 0%, #8060a8 100%)',
  //   size: 'half',
  //   tools: ['Procreate', 'Figure Drawing'],
  // },
  // {
  //   id: 'gene-records',
  //   title: 'Gene Records',
  //   category: 'illustration',
  //   year: 2023,
  //   description: 'Album cover and merchandise design for Gene Records.',
  //   detail: 'A full visual identity for a music project — album artwork, socks, sunglasses, and record sleeves. Illustrated in Procreate, finished in Illustrator.',
  //   img: `${CDN}/e95292e7-3368-4450-bf43-178a2785cee7/genecover.jpg`,
  //   gallery: [
  //     `${CDN}/1afb3c0d-8b28-4862-bf82-a4158768a5c3/genesocks.jpg`,
  //     `${CDN}/d6c54e02-4862-493c-bcc7-c2fc92fc7032/genesunnies.jpg`,
  //     `${CDN}/687153a0-615f-418d-9d3c-e1f008df581e/generecords.jpg`,
  //   ],
  //   gradient: 'linear-gradient(145deg, #f0e0c0 0%, #c8a060 100%)',
  //   size: 'full',
  //   tools: ['Procreate', 'Illustrator', 'Merch Design'],
  // },
  // {
  //   id: 'runners-high',
  //   title: "Runner's High",
  //   category: 'illustration',
  //   year: 2024,
  //   description: 'Figure in motion. Procreate.',
  //   detail: 'Capturing that particular state of euphoria mid-run — the moment when effort tips into something else entirely.',
  //   img: `${CDN}/6e7c248b-74ca-483e-b4e8-67bded58f8b2/runnershigh.png`,
  //   gradient: 'linear-gradient(145deg, #c8e0d0 0%, #60a870 100%)',
  //   size: 'half',
  //   tools: ['Procreate', 'Figure Illustration'],
  // },
  // {
  //   id: 'saw-the-light',
  //   title: 'Saw the Light',
  //   category: 'illustration',
  //   year: 2023,
  //   description: 'Character illustration. Procreate.',
  //   detail: 'A character in the moment of realization — whatever that realization might be is left to the viewer.',
  //   img: `${CDN}/9458d662-cca9-4737-a709-79050bc0504b/sawthelight.png`,
  //   gradient: 'linear-gradient(145deg, #f8e8b0 0%, #d0a820 100%)',
  //   size: 'half',
  //   tools: ['Procreate', 'Character Illustration'],
  // },
  // {
  //   id: 'murder-man',
  //   title: 'Murder Man',
  //   category: 'illustration',
  //   year: 2023,
  //   description: 'Character design. Procreate.',
  //   detail: 'A stylized character study — the kind of figure who shows up unexpectedly and changes the plot.',
  //   img: `${CDN}/c62efd9f-0068-40e9-a5c9-0e152154f2be/murderman.png`,
  //   gradient: 'linear-gradient(145deg, #e0c8c8 0%, #a05050 100%)',
  //   size: 'half',
  //   tools: ['Procreate', 'Character Design'],
  // },
  // {
  //   id: 'bad-eggs',
  //   title: 'Bad Eggs',
  //   category: 'animation',
  //   year: 2023,
  //   description: '3rd place finalist in Ohio University\'s 48 Hour Shootout (30+ entries). Writer, director, actor.',
  //   detail: 'Made in 48 hours with a small crew and a very specific premise. Third place out of 30+ entries. Playing the lead was not the original plan.',
  //   img: `${CDN}/1673385432930-JE6A7ALPY79MLVF1HX32/filmstill.png`,
  //   gradient: 'linear-gradient(145deg, #e0d8c8 0%, #988058 100%)',
  //   size: 'half',
  //   tools: ['Film', 'Direction', '48hr Competition'],
  // },
  // {
  //   id: 'skyline',
  //   title: 'Skyline',
  //   category: 'motion',
  //   year: 2023,
  //   description: 'Logo design series. Adobe Illustrator.',
  //   detail: 'A set of skyline-based logo concepts — each city reduced to its most iconic silhouette and made usable as a mark.',
  //   img: `${CDN}/3150b3dc-75c9-46d4-a467-a8ef83c379af/skylinelogos.png`,
  //   gradient: 'linear-gradient(145deg, #d0d8e0 0%, #6888a0 100%)',
  //   size: 'half',
  //   tools: ['Illustrator', 'Logo Design'],
  // },
  // {
  //   id: 'carmans-classic',
  //   title: "Carman's Classic",
  //   category: 'motion',
  //   year: 2022,
  //   description: 'Brand identity and logo design. Adobe Illustrator.',
  //   detail: 'A logo and visual identity built to feel timeless — the kind of mark that looks like it has always existed.',
  //   img: `${CDN}/48d0ec8f-e22f-450b-bc56-d2bc588a7c4e/carmansclassic.png`,
  //   gradient: 'linear-gradient(145deg, #e8e0d0 0%, #b0a078 100%)',
  //   size: 'half',
  //   tools: ['Illustrator', 'Brand Identity'],
  // },
  // {
  //   id: 'girl-face',
  //   title: 'Girl Face',
  //   category: 'illustration',
  //   year: 2024,
  //   description: 'Portrait illustration. Procreate.',
  //   detail: 'A portrait study focused on light, structure, and the way a face carries a mood without needing to perform it.',
  //   img: `${CDN}/8bf13085-382d-4c91-bfbf-688c1a8cf422/girlface.png`,
  //   gradient: 'linear-gradient(145deg, #f0d8c8 0%, #c8a090 100%)',
  //   size: 'half',
  //   tools: ['Procreate', 'Portrait Illustration'],
  // },
];

// ===== WRITING DATA =====
const writings: Writing[] = [
  {
    id: 'night-walk-script',
    title: 'Night Walk',
    type: 'script',
    year: 2025,
    excerpt: 'A short film script following a night-shift worker through an imagined city at 3am. Companion piece to the animation of the same name.',
    content: `<p class="script-scene">EXT. CITY STREET — NIGHT</p>
<p>The street is empty in the particular way that 3am streets are — not abandoned, just exhaled. One streetlight flickers; it has been flickering for months.</p>
<p>MAYA (30s, scrubs, worn shoes) walks with the practiced economy of someone who has done this walk a thousand times. She doesn't look up.</p>
<p>A cat watches from a stoop. Maya stops.</p>
<p class="script-char">MAYA</p>
<p class="script-dial">I know.</p>
<p>She keeps walking. The city opens: water in the distance, a bridge, the orange sodium glow of the port reflected in black water.</p>
<p class="script-scene">EXT. BRIDGE — CONTINUOUS</p>
<p>She stops at the midpoint. For the first time she looks up — at the lights, at the water, at the sky which is doing something complicated between dark and not-dark.</p>
<p class="script-action">She exhales. Something releases.</p>
<p class="script-char">MAYA</p>
<p class="script-dial">(to no one)<br>Almost.</p>
<p>She turns and walks home. The streetlight keeps flickering.</p>
<p class="script-scene">FADE OUT.</p>`,
  },
  {
    id: 'bloom-treatment',
    title: 'Bloom: A Brand Treatment',
    type: 'treatment',
    year: 2025,
    excerpt: 'Brand motion treatment for a botanical startup — outlining the visual language, animation principles, and campaign approach.',
    content: `<h3>Overview</h3>
<p>Bloom is a botanical wellness brand built around the idea that growth is never linear. The motion system should embody this — not the clean arcs of conventional brand animation, but something that feels genuinely organic. Imperfect. Alive.</p>
<h3>Visual Language</h3>
<p>The primary motion metaphor is the time-lapse: things unfolding faster than the eye expects, revealing structure that would otherwise be invisible. Typography grows from a single point. Color bleeds rather than cuts. Nothing arrives instantly — everything arrives.</p>
<h3>Animation Principles</h3>
<p>Easing: natural, asymmetric. Fast in, slow out — mimicking the actual physics of growth. No bounce. No overshoot. The imperfect precision of something alive.</p>
<p>Color: the palette transitions between states rather than switching. Every cut is a dissolve at the color level. Whites hold warmth; greens tip slightly toward yellow, the way real plants do in real light.</p>
<h3>Deliverables</h3>
<p>Logo animation (3 versions: 3s, 6s, 15s), social motion system, campaign title card templates, and a motion style guide documenting easing curves and timing ratios for in-house use.</p>`,
  },
  {
    id: 'on-stillness',
    title: 'On Stillness',
    type: 'essay',
    year: 2024,
    excerpt: 'An essay on the pause between frames — what stillness communicates in animation, and why the most important moment in a loop is often the one where nothing moves.',
    content: `<p>The hold is the hardest part to get right.</p>
<p>In animation we talk endlessly about motion — about timing and spacing, about the arcs that make a movement feel physical, about anticipation and follow-through. We have vocabulary for how things move. We have almost no vocabulary for how things stop.</p>
<p>But the pause is where meaning accumulates. A character who moves constantly communicates nothing about their inner life. It's the moment of stillness — the held breath, the glance that lands and stays — that reveals intention. The audience leans forward.</p>
<p>This is not about freeze frames. A freeze is a technical artifact, a thing that happens when nothing is keyframed. Stillness is a choice — a held pose that acknowledges its own duration, that knows the audience is watching and decides, for this moment, not to move. It's the difference between a photograph and a painting. One is captured; one is made.</p>
<p>The best loops I know are the ones where you could watch them indefinitely without boredom. Not because they are complex but because they breathe. They have a stillness inside the motion — a center around which everything else turns.</p>
<p>There is a particular quality to a well-held pose: it has weight without tension, presence without performance. The character exists in it rather than enduring it. Getting there usually means throwing away the first three versions and asking yourself what the character is actually doing, not what they are supposed to be doing.</p>`,
  },
  {
    id: 'paper-world-storyboard',
    title: 'Paper World',
    type: 'storyboard',
    year: 2024,
    excerpt: 'Storyboard sequence for a short animated piece set in the Paper World universe — an explorer navigating a landscape made entirely from found paper.',
    panels: [
      { gradient: 'linear-gradient(145deg, #f8f2e0 0%, #eeddb0 100%)', caption: 'Wide: the Paper Plains at dawn. Everything still.' },
      { gradient: 'linear-gradient(145deg, #f2e8d0 0%, #e4cfa0 100%)', caption: 'EXPLORER crests a ridge. Small against the landscape.' },
      { gradient: 'linear-gradient(145deg, #ede0c0 0%, #d8be88 100%)', caption: 'CU: boots on crinkled terrain. Each step sounds like paper.' },
      { gradient: 'linear-gradient(145deg, #e8d8b0 0%, #ccac70 100%)', caption: 'POV: a valley below. A tower of folded paper rises from the center.' },
      { gradient: 'linear-gradient(145deg, #e4d4a8 0%, #c8a860 100%)', caption: 'Explorer descends. Wind rises — pages flutter at the edges of frame.' },
      { gradient: 'linear-gradient(145deg, #e0d0a0 0%, #c0a050 100%)', caption: 'At the tower base. It\'s enormous. Made from thousands of layered pages.' },
      { gradient: 'linear-gradient(145deg, #dcd0a0 0%, #b89848 100%)', caption: 'CU: a single page pressed against the surface. Text: almost legible.' },
      { gradient: 'linear-gradient(145deg, #f0e4b8 0%, #d4b058 100%)', caption: 'Wide: Explorer and tower. The scale, finally, is understood.' },
    ],
  },
  {
    id: 'coastal-dream-treatment',
    title: 'Coastal Dream: Festival Identity',
    type: 'treatment',
    year: 2023,
    excerpt: 'Motion identity treatment for an independent film festival — on the aesthetic, typography choices, and the feeling the sequences should leave behind.',
    content: `<h3>The Feeling</h3>
<p>The festival takes place on the coast. That's the starting point — not the literal coast but the feeling of it. The quality of light at 5pm in autumn. The particular blue of a sky about to change. Distance.</p>
<h3>Typography</h3>
<p>The title treatment is slow. Slower than it probably should be. Letters arrive individually from the left edge of frame — not dramatically, the way blockbuster titles arrive, but quietly, the way you notice something that's been there the whole time. The festival name is complete before you realize it's been assembling.</p>
<h3>Motion System</h3>
<p>Everything moves at low speed with long eases. Nothing cuts; everything transitions. Color grading pushes toward the desaturated end of the palette — except the sky, which is allowed to be exactly as blue as it is.</p>
<h3>Sound</h3>
<p>The sequences should be scored, not sound-designed. Ambient scoring, not dramatic underscore. Something that could play in a gallery and not feel out of place. The festival will commission this separately; the motion should feel complete without it and better with it.</p>`,
  },
  {
    id: 'pulse-notes',
    title: 'Pulse: Working Notes',
    type: 'essay',
    year: 2023,
    excerpt: 'Working notes from the making of Pulse — on translating transit data into visual rhythm, and what gets lost and found in the translation.',
    content: `<p>The data came as a CSV. 847,000 rows. Each row: a timestamp, a route number, a stop ID, a count of boardings and alightings.</p>
<p>My first instinct was to make it beautiful — to find the visual logic already present in the numbers and reveal it. This is the usual instinct with data visualization. The data knows something; the designer's job is to let it speak.</p>
<p>But transit data is not beautiful data. It is irregular, incomplete, and shaped by forces that have nothing to do with aesthetics: staffing shortages, signal failures, a Tuesday in February when it snowed. The pattern I found wasn't the shape of movement; it was the shape of constraint.</p>
<p>So I made that instead. Pulse is not an optimistic piece. The rhythm it finds is effortful — surges and pauses that mirror the experience of the network rather than an abstraction of it. Some people find it anxious to watch. That seems correct.</p>
<p>The lesson I keep arriving at, with data work: the most interesting thing is usually not the data but the gap in it. What didn't get counted. The route that stops running at 10pm. The neighborhood where the counts thin out and don't come back.</p>`,
  },
];

// ===== STATE =====
let currentFilter = 'all';
let currentWritingFilter = 'all';
let previousPage: Page = 'visual';

// ===== FISHTANK (lazy init) =====
interface TankHandle { pause(): void; resume(): void; }
let tankInstance: TankHandle | null = null;
let tankInitializing = false;

async function initTank(): Promise<void> {
  if (tankInstance || tankInitializing) return;
  tankInitializing = true;
  const tankEl = document.getElementById('tank-canvas-wrap') as HTMLElement;
  const { FishTank } = await import('./tank/FishTank');
  tankInstance = await FishTank.create(tankEl);
  tankInitializing = false;
}

// ===== ELEMENTS =====
const grid = document.getElementById('grid') as HTMLElement;
const filterBtns = document.querySelectorAll<HTMLButtonElement>('#filters .filter');
const writingFilterBtns = document.querySelectorAll<HTMLButtonElement>('#writingFilters .filter');
const writingList = document.getElementById('writingList') as HTMLElement;
const navItems = document.querySelectorAll<HTMLAnchorElement>('.nav-item');
const logoEl = document.querySelector<HTMLAnchorElement>('.logo');
const menuToggle = document.getElementById('menuToggle') as HTMLButtonElement;
const sidebar = document.getElementById('sidebar') as HTMLElement;
const sidebarOverlay = document.getElementById('sidebarOverlay') as HTMLElement;
const backBtn = document.getElementById('backBtn') as HTMLButtonElement;
const detailWrap = document.getElementById('detailWrap') as HTMLElement;

// ===== PAGE NAVIGATION =====
function showPage(page: Page): void {
  document.querySelectorAll<HTMLElement>('.page').forEach(el => el.classList.add('hidden'));
  document.getElementById(`page-${page}`)?.classList.remove('hidden');

  navItems.forEach(el => {
    const activePage = page === 'detail' ? previousPage : page;
    el.classList.toggle('active', el.dataset['page'] === activePage);
  });

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function navigateTo(page: Page): void {
  if (page !== 'detail') {
    // Pause tank when leaving fishtank
    if (previousPage === 'fishtank' && tankInstance) tankInstance.pause();
    previousPage = page;
  }
  showPage(page);
  closeSidebar();

  if (page === 'fishtank') {
    if (tankInstance) {
      tankInstance.resume();
    } else {
      initTank();
    }
  }
}

// ===== LABEL HELPERS =====
function categoryLabel(cat: Project['category']): string {
  const map: Record<string, string> = { animation: 'Animation', motion: 'Motion Design', illustration: 'Illustration' };
  return map[cat] ?? cat;
}

function writingTypeLabel(type: WritingType): string {
  const map: Record<WritingType, string> = { script: 'Script', treatment: 'Treatment', storyboard: 'Storyboard', essay: 'Essay' };
  return map[type];
}

// ===== MEDIA HELPER =====
function mediaHTML(video: string | undefined, img: string | undefined, gradient: string, cls: string, alt: string): string {
  if (video) return `<video class="${cls}" src="${video}" autoplay muted loop playsinline></video>`;
  if (img) return `<img class="${cls}" src="${img}" alt="${alt}" loading="lazy">`;
  return `<div class="${cls}" style="background: ${gradient}"></div>`;
}

function isVideo(src: string): boolean {
  return /\.(mp4|mov|webm)$/i.test(src);
}

// ===== RENDER PROJECT GRID =====
function renderGrid(filter: string): void {
  const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  grid.innerHTML = list.map((p, i) => `
    <div
      class="card ${p.size}"
      data-id="${p.id}"
      role="button"
      tabindex="0"
      aria-label="View project: ${p.title}"
      style="animation-delay: ${i * 55}ms"
    >
      <div class="card-visual">
        ${mediaHTML(p.video, p.img, p.gradient, 'card-thumb', p.title)}
        <div class="card-overlay">
          <div class="card-overlay-text">
            <div class="card-overlay-title">${p.title}</div>
            <div class="card-overlay-cat">${categoryLabel(p.category)}</div>
          </div>
        </div>
      </div>
      <div class="card-label">
        <span class="card-name">${p.title}</span>
        <span class="card-tag">${p.year}</span>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll<HTMLElement>('.card').forEach(card => {
    const open = (): void => { const id = card.dataset['id']; if (id) openProjectDetail(id); };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}

// ===== RENDER WRITING LIST =====
function renderWriting(filter: string): void {
  const list = filter === 'all' ? writings : writings.filter(w => w.type === filter);

  if (list.length === 0) {
    writingList.innerHTML = '<p class="writing-empty">No pieces in this category yet.</p>';
    return;
  }

  writingList.innerHTML = list.map((w, i) => `
    <div
      class="writing-item"
      data-id="${w.id}"
      role="button"
      tabindex="0"
      aria-label="Read: ${w.title}"
      style="animation-delay: ${i * 60}ms"
    >
      <div class="writing-row">
        <h3 class="writing-title">${w.title}</h3>
        <div class="writing-info">
          <span class="writing-type-badge">${writingTypeLabel(w.type)}</span>
          <span class="writing-year">${w.year}</span>
        </div>
      </div>
      <p class="writing-excerpt">${w.excerpt}</p>
      <span class="writing-cta">Read &rarr;</span>
    </div>
  `).join('');

  writingList.querySelectorAll<HTMLElement>('.writing-item').forEach(item => {
    const open = (): void => { const id = item.dataset['id']; if (id) openWritingDetail(id); };
    item.addEventListener('click', open);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}

// ===== PROJECT DETAIL =====
function openProjectDetail(id: string): void {
  const p = projects.find(proj => proj.id === id);
  if (!p) return;

  const galleryHTML = p.gallery && p.gallery.length > 0
    ? `<div class="detail-gallery">
        ${p.gallery.map(src => `
          <div class="detail-gallery-item">
            ${isVideo(src)
        ? `<video class="detail-gallery-thumb" src="${src}" autoplay muted loop playsinline></video>`
        : `<img class="detail-gallery-thumb" src="${src}" alt="" loading="lazy">`
      }
          </div>
        `).join('')}
      </div>`
    : '';

  detailWrap.innerHTML = `
    <div class="detail-hero">
      ${mediaHTML(p.video, p.img, p.gradient, 'detail-hero-thumb', p.title)}
    </div>
    <h1 class="detail-title">${p.title}</h1>
    <div class="detail-meta">
      <div class="detail-meta-item">Category <span>${categoryLabel(p.category)}</span></div>
      <div class="detail-meta-item">Year <span>${p.year}</span></div>
      <div class="detail-meta-item">Tools <span>${p.tools.slice(0, 2).join(', ')}</span></div>
    </div>
    <div class="detail-body">
      <p>${p.description}</p>
      <p>${p.detail}</p>
    </div>
    ${galleryHTML}
  `;

  navigateTo('detail');
}

// ===== WRITING DETAIL =====
function openWritingDetail(id: string): void {
  const w = writings.find(wr => wr.id === id);
  if (!w) return;

  let bodyHTML = '';

  if (w.panels) {
    bodyHTML = `
      <div class="panel-grid">
        ${w.panels.map((panel, i) => `
          <div class="panel">
            <div class="panel-frame">
              <div style="width:100%;height:100%;background:${panel.gradient}"></div>
              <span class="panel-num">${String(i + 1).padStart(2, '0')}</span>
            </div>
            <p class="panel-caption">${panel.caption}</p>
          </div>
        `).join('')}
      </div>
    `;
  } else if (w.content) {
    bodyHTML = `<div class="writing-body">${w.content}</div>`;
  }

  detailWrap.innerHTML = `
    <h1 class="detail-title">${w.title}</h1>
    <div class="detail-meta">
      <div class="detail-meta-item">Type <span>${writingTypeLabel(w.type)}</span></div>
      <div class="detail-meta-item">Year <span>${w.year}</span></div>
    </div>
    ${bodyHTML}
  `;

  navigateTo('detail');
}

// ===== FILTERS =====
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(f => f.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset['filter'] ?? 'all';
    renderGrid(currentFilter);
  });
});

writingFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    writingFilterBtns.forEach(f => f.classList.remove('active'));
    btn.classList.add('active');
    currentWritingFilter = btn.dataset['filter'] ?? 'all';
    renderWriting(currentWritingFilter);
  });
});

// ===== BACK BUTTON =====
backBtn.addEventListener('click', () => navigateTo(previousPage));

// ===== NAV LINKS =====
navItems.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const page = link.dataset['page'] as Page | undefined;
    if (page) navigateTo(page);
  });
});

logoEl?.addEventListener('click', e => {
  e.preventDefault();
  navigateTo('visual');
});

// ===== MOBILE SIDEBAR =====
function openSidebar(): void {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('visible');
  menuToggle.classList.add('open');
}

function closeSidebar(): void {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('visible');
  menuToggle.classList.remove('open');
}

menuToggle.addEventListener('click', () => {
  sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
});

sidebarOverlay.addEventListener('click', closeSidebar);

// ===== INIT =====
renderGrid('all');
renderWriting('all');
