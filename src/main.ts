import { content, escapeHTML as esc, textToHTML } from './content';
import type { ProjectText, Text, Writing } from './content';
import mediaCopies from './media.json';

// All website text lives in /content.yaml. This file only holds media, layout and behavior.

// ===== TYPES =====
interface ProjectMedia {
  id: string;
  category: 'animation' | 'motion' | 'illustration';
  video?: string;
  img?: string;
  gallery?: string[];
  gradient: string;
  size: 'full' | 'half';
}

type Project = ProjectMedia & ProjectText;

type Page = 'visual' | 'writing' | 'process' | 'about' | 'fishtank' | 'detail';

// ===== PROJECT DATA =====
const base = import.meta.env.BASE_URL;
// Text for each project comes from the entry with the same id in content.yaml.
const projectMedia: ProjectMedia[] = [
  {
    id: 'or-nurse-stories',
    category: 'animation',
    gradient: 'linear-gradient(145deg, #c8e0dc 0%, #4f8a8b 100%)',
    size: 'half',
  },
  {
    id: 'brain-ca-explainer-1',
    category: 'animation',
    video: `${base}materials/brain-ca-explainer-1.mov`,
    gradient: 'linear-gradient(145deg, #c8d8e8 0%, #5878a8 100%)',
    size: 'half',
  },
  {
    id: 'brain-ca-explainer-2',
    category: 'animation',
    video: `${base}materials/brain-ca-explainer-2.mov`,
    gradient: 'linear-gradient(145deg, #d0d8e8 0%, #6878b0 100%)',
    size: 'half',
  },
  {
    id: 'brain-ca-explainer-3',
    category: 'animation',
    video: `${base}materials/brain-ca-explainer-3.mov`,
    gradient: 'linear-gradient(145deg, #d0d8e8 0%, #6878b0 100%)',
    size: 'half',
  },
  {
    id: 'apple-box',
    category: 'animation',
    video: `${base}materials/apple-box.mov`,
    gradient: 'linear-gradient(145deg, #e8dcc8 0%, #b89860 100%)',
    size: 'half',
  },
  {
    id: 'head-split',
    category: 'animation',
    video: `${base}materials/head-split.mov`,
    gradient: 'linear-gradient(145deg, #e8c8c8 0%, #b06060 100%)',
    size: 'half',
  },
  {
    id: 'wine',
    category: 'animation',
    video: `${base}materials/wine.mov`,
    gradient: 'linear-gradient(145deg, #e8c8d8 0%, #a05878 100%)',
    size: 'half',
  },
  {
    id: 'lady',
    category: 'animation',
    img: `${base}materials/lady.gif`,
    gradient: 'linear-gradient(145deg, #e8d0c0 0%, #c09070 100%)',
    size: 'half',
  },
  {
    id: 'dream',
    category: 'animation',
    video: `${base}materials/dream.mov`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'setting',
    category: 'illustration',
    img: `${base}materials/setting.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'setting-field',
    category: 'illustration',
    img: `${base}materials/setting-field.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'impression',
    category: 'illustration',
    img: `${base}materials/impression.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'audience',
    category: 'illustration',
    img: `${base}materials/audience.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'intro',
    category: 'illustration',
    img: `${base}materials/intro.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'piss-guys',
    category: 'illustration',
    img: `${base}materials/pissguys.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'henry',
    category: 'illustration',
    img: `${base}materials/henry.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'judgement',
    category: 'illustration',
    img: `${base}materials/judgement.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'class-1',
    category: 'illustration',
    img: `${base}materials/class.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'toiletries',
    category: 'illustration',
    img: `${base}materials/toiletries.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'heartzilla',
    category: 'illustration',
    img: `${base}materials/heartzilla.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'murderman',
    category: 'illustration',
    img: `${base}materials/murderman.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'saw-the-light',
    category: 'illustration',
    img: `${base}materials/sawthelight.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'lady-drink',
    category: 'illustration',
    img: `${base}materials/ladydrink.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'hannah',
    category: 'illustration',
    img: `${base}materials/hannah.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'ben-jerry',
    category: 'illustration',
    img: `${base}materials/ben-jerry.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'john',
    category: 'illustration',
    img: `${base}materials/john.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'purplesleep',
    category: 'illustration',
    img: `${base}materials/purplesleep.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'agentman',
    category: 'illustration',
    img: `${base}materials/agentman.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'alien',
    category: 'illustration',
    img: `${base}materials/alien.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  // Sketches and comics, also shown on the Process page
  {
    id: 'class-2',
    category: 'illustration',
    img: `${base}process/class-2.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'inglind',
    category: 'illustration',
    img: `${base}process/inglind.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'love',
    category: 'illustration',
    img: `${base}process/love.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'richard',
    category: 'illustration',
    img: `${base}process/richard.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'sketch',
    category: 'illustration',
    img: `${base}process/sketch.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'sketch-2',
    category: 'illustration',
    img: `${base}process/sketch-2.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'tedx',
    category: 'illustration',
    img: `${base}process/tedx.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'thanksgiving-man',
    category: 'illustration',
    img: `${base}process/thanksgivingman.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'virus',
    category: 'illustration',
    img: `${base}process/virus.png`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'waking-up',
    category: 'illustration',
    img: `${base}process/wakingup.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'impaled',
    category: 'illustration',
    img: `${base}process/impaled.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
  {
    id: 'camera',
    category: 'illustration',
    img: `${base}process/camera.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
];

const projects: Project[] = projectMedia.flatMap(media => {
  const text = content.projects[media.id];
  if (!text) {
    console.warn(`content.yaml has no text for project "${media.id}", so it is hidden.`);
    return [];
  }
  return [{ ...media, ...text }];
});

const writings = content.writings;

// Placeholder artwork, reused in order if there are more items than gradients
const panelGradients = [
  'linear-gradient(145deg, #f8f2e0 0%, #eeddb0 100%)',
  'linear-gradient(145deg, #f2e8d0 0%, #e4cfa0 100%)',
  'linear-gradient(145deg, #ede0c0 0%, #d8be88 100%)',
  'linear-gradient(145deg, #e8d8b0 0%, #ccac70 100%)',
  'linear-gradient(145deg, #e4d4a8 0%, #c8a860 100%)',
  'linear-gradient(145deg, #e0d0a0 0%, #c0a050 100%)',
  'linear-gradient(145deg, #dcd0a0 0%, #b89848 100%)',
  'linear-gradient(145deg, #f0e4b8 0%, #d4b058 100%)',
];

const processGradients = [
  'linear-gradient(145deg, #e8d0c0 0%, #c8a888 60%, #a87050 100%)',
  'linear-gradient(145deg, #c0cce8 0%, #8898c8 60%, #5060a0 100%)',
  'linear-gradient(145deg, #d0e8c0 0%, #88c878 60%, #409040 100%)',
];

// ===== DISPLAY OPTIONS =====
// Years stay in content.yaml; set this to true to show them on the site again.
const showYears: boolean = false;

// ===== STATE =====
let currentFilter = 'latest';
let currentWritingFilter = 'all';
let previousPage: Page = 'visual';

// ===== FISHTANK (lazy init) =====
interface TankHandle { pause(): void; resume(): void; destroy(): void; }
let tankInstance: TankHandle | null = null;
let tankInitializing = false;

async function initTank(): Promise<void> {
  if (tankInstance || tankInitializing) return;
  tankInitializing = true;
  const { FishTank } = await import('./tank/FishTank');
  if (!tankInitializing) return; // navigated away while loading
  tankInstance = await FishTank.create(tankWrap);
  tankInitializing = false;
}

// ===== ELEMENTS =====
const grid = document.getElementById('grid') as HTMLElement;
const filterBtns = document.querySelectorAll<HTMLButtonElement>('#filters .filter');
const writingFilterBtns = document.querySelectorAll<HTMLButtonElement>('#writingFilters .filter');
const writingList = document.getElementById('writingList') as HTMLElement;
const navItems = document.querySelectorAll<HTMLAnchorElement>('.nav-item');
const logoEls = document.querySelectorAll<HTMLAnchorElement>('.logo');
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

const tankWrap = document.getElementById('tank-canvas-wrap') as HTMLElement;

function navigateTo(page: Page): void {
  if (page !== 'detail') {
    if (previousPage === 'fishtank') {
      if (tankInstance) {
        tankInstance.destroy();
        tankInstance = null;
      }
      tankInitializing = false;
      tankWrap.innerHTML = '';
    }
    previousPage = page;
  }
  showPage(page);
  closeSidebar();

  if (page === 'fishtank') {
    initTank();
  }
}

// ===== LABEL HELPERS =====
const labels = content.labels;

function categoryLabel(cat: Project['category']): string {
  return esc(content.project_categories[cat] ?? cat);
}

function writingTypeLabel(type: Writing['type']): string {
  return esc(content.writing_types[type] ?? type);
}

// ===== MEDIA HELPER =====
type MediaSize = 'thumb' | 'full';
const copies: Record<string, { thumb: string; full: string; poster?: string } | undefined> = mediaCopies;

/** Web-sized copy of a file (made by `npm run optimize`), or the original if there is none. */
function sized(url: string, size: MediaSize): string {
  const copy = copies[url.slice(base.length)];
  return copy ? base + copy[size] : url;
}

function posterAttr(url: string): string {
  const poster = copies[url.slice(base.length)]?.poster;
  return poster ? ` poster="${base}${poster}"` : '';
}

function mediaHTML(video: string | undefined, img: string | undefined, gradient: string, cls: string, alt: Text, size: MediaSize): string {
  if (video) return `<video class="${cls}" src="${sized(video, size)}"${posterAttr(video)} autoplay muted loop playsinline></video>`;
  if (img) return `<img class="${cls}" src="${sized(img, size)}" alt="${esc(alt)}" loading="lazy">`;
  return `<div class="${cls}" style="background: ${gradient}"></div>`;
}

interface Embed { src: string; vertical: boolean; thumb?: string; }

/** Player address for a YouTube, Vimeo or Instagram link; null for any other link. */
function parseEmbed(link: string): Embed | null {
  const yt = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|(shorts)\/))([\w-]{11})/);
  if (yt) {
    return {
      src: `https://www.youtube-nocookie.com/embed/${yt[2]}`,
      vertical: Boolean(yt[1]),
      thumb: `https://i.ytimg.com/vi/${yt[2]}/hqdefault.jpg`,
    };
  }
  const vimeo = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (vimeo) return { src: `https://player.vimeo.com/video/${vimeo[1]}${vimeo[2] ? `?h=${vimeo[2]}` : ''}`, vertical: false };
  const insta = link.match(/instagram\.com\/(?:[\w.]+\/)?(p|reels?|tv)\/([\w-]+)/);
  if (insta) return { src: `https://www.instagram.com/${insta[1] === 'reels' ? 'reel' : insta[1]}/${insta[2]}/embed/`, vertical: true };
  return null;
}

function videoLink(p: Project): string {
  return String(p.video_link ?? '').trim();
}

/** Small preview used on grid cards. */
function cardMediaHTML(p: Project): string {
  const thumb = parseEmbed(videoLink(p))?.thumb;
  return mediaHTML(p.video, p.img ?? thumb, p.gradient, 'card-thumb', p.title, 'thumb');
}

/** Large media: the linked video's player if there is one, otherwise the project's own file. */
function heroMediaHTML(p: Project): string {
  const link = videoLink(p);
  const embed = parseEmbed(link);
  if (embed) {
    return `<iframe class="video-embed${embed.vertical ? ' vertical' : ''}" src="${esc(embed.src)}" title="${esc(p.title)}" loading="lazy" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  }
  const media = mediaHTML(p.video, p.img, p.gradient, 'detail-hero-thumb', p.title, 'full');
  return link
    ? `${media}<a class="contact-link watch-link" href="${esc(link)}" target="_blank" rel="noopener">${esc(labels.watch)}</a>`
    : media;
}

function isVideo(src: string): boolean {
  return /\.(mp4|mov|webm)$/i.test(src);
}

// ===== RENDER LATEST (video with its description alongside) =====
function renderLatest(): void {
  grid.innerHTML = projects.filter(p => p.latest).map(p => `
    <article class="latest-item">
      <div class="latest-media detail-hero">${heroMediaHTML(p)}</div>
      <div class="latest-text">
        <h2 class="latest-title">${esc(p.title)}</h2>
        <div class="detail-body">
          ${textToHTML(p.description)}
        </div>
        <button class="contact-link latest-more" data-id="${p.id}">${esc(labels.more)}</button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll<HTMLButtonElement>('.latest-more').forEach(btn => {
    btn.addEventListener('click', () => { const id = btn.dataset['id']; if (id) openProjectDetail(id); });
  });
}

// ===== RENDER PROJECT GRID =====
function renderGrid(filter: string): void {
  grid.classList.toggle('latest', filter === 'latest');
  if (filter === 'latest') {
    renderLatest();
    return;
  }

  const list = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  grid.innerHTML = list.map((p, i) => `
    <div
      class="card ${p.size}"
      data-id="${p.id}"
      role="button"
      tabindex="0"
      aria-label="View project: ${esc(p.title)}"
      style="animation-delay: ${i * 55}ms"
    >
      <div class="card-visual">
        ${cardMediaHTML(p)}
        <div class="card-overlay">
          <div class="card-overlay-text">
            <div class="card-overlay-title">${esc(p.title)}</div>
            <div class="card-overlay-cat">${categoryLabel(p.category)}</div>
          </div>
        </div>
      </div>
      <div class="card-label">
        <span class="card-name">${esc(p.title)}</span>
        ${showYears ? `<span class="card-tag">${esc(p.year)}</span>` : ''}
      </div>
    </div>
  `).join('');

  grid.querySelectorAll<HTMLElement>('.card').forEach(card => {
    const open = (): void => { const id = card.dataset['id']; if (id) openProjectDetail(id); };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}

// ===== FADE BETWEEN FILTERS =====
const FADE_OUT_MS = 400; // keep in step with .grid.fading in style.css
const MEDIA_WAIT_MS = 700;
let fadeId = 0;

const wait = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));

/** Resolves once the on-screen pictures and videos can be drawn, so they don't pop in mid-fade. */
function visibleMediaReady(): Promise<unknown> {
  const media = [...grid.querySelectorAll<HTMLImageElement | HTMLVideoElement>('img, video')]
    .filter(el => el.getBoundingClientRect().top < window.innerHeight);
  return Promise.all(media.map(el => new Promise<void>(resolve => {
    const ready = el instanceof HTMLImageElement ? el.complete : el.readyState >= 2;
    if (ready) return resolve();
    el.addEventListener(el instanceof HTMLImageElement ? 'load' : 'loadeddata', () => resolve(), { once: true });
    el.addEventListener('error', () => resolve(), { once: true });
  })));
}

/** Fades the current work out, swaps it while invisible, then fades the new work in. */
async function fadeToFilter(filter: string): Promise<void> {
  const id = ++fadeId; // a newer click takes over from an older one
  grid.classList.add('fading', 'no-stagger');
  await wait(FADE_OUT_MS);
  if (id !== fadeId) return;
  renderGrid(filter);
  await Promise.race([visibleMediaReady(), wait(MEDIA_WAIT_MS)]);
  if (id !== fadeId) return;
  grid.classList.remove('fading');
}

// ===== RENDER WRITING LIST =====
function renderWriting(filter: string): void {
  const list = filter === 'all' ? writings : writings.filter(w => w.type === filter);

  if (list.length === 0) {
    writingList.innerHTML = `<p class="writing-empty">${esc(labels.no_writing)}</p>`;
    return;
  }

  writingList.innerHTML = list.map((w, i) => `
    <div
      class="writing-item"
      data-id="${w.id}"
      role="button"
      tabindex="0"
      aria-label="Read: ${esc(w.title)}"
      style="animation-delay: ${i * 60}ms"
    >
      <div class="writing-row">
        <h3 class="writing-title">${esc(w.title)}</h3>
        <div class="writing-info">
          <span class="writing-type-badge">${writingTypeLabel(w.type)}</span>
          ${showYears ? `<span class="writing-year">${esc(w.year)}</span>` : ''}
        </div>
      </div>
      <p class="writing-excerpt">${esc(w.excerpt)}</p>
      <span class="writing-cta">${esc(labels.read)}</span>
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

  const bodyHTML = textToHTML(p.description) + textToHTML(p.detail);

  detailWrap.innerHTML = `
    <h1 class="detail-title">${esc(p.title)}</h1>
    <div class="detail-meta">
      <div class="detail-meta-item">${esc(labels.category)} <span>${categoryLabel(p.category)}</span></div>
      ${showYears ? `<div class="detail-meta-item">${esc(labels.year)} <span>${esc(p.year)}</span></div>` : ''}
      ${p.tools ? `<div class="detail-meta-item">${esc(labels.tools)} <span>${esc(p.tools)}</span></div>` : ''}
    </div>
    ${bodyHTML ? `<div class="detail-body">${bodyHTML}</div>` : ''}
    <div class="detail-hero">
      ${heroMediaHTML(p)}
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
        ${w.panels.map((caption, i) => `
          <div class="panel">
            <div class="panel-frame">
              <div style="width:100%;height:100%;background:${panelGradients[i % panelGradients.length]}"></div>
              <span class="panel-num">${String(i + 1).padStart(2, '0')}</span>
            </div>
            <p class="panel-caption">${esc(caption)}</p>
          </div>
        `).join('')}
      </div>
    `;
  } else if (w.text) {
    bodyHTML = `<div class="writing-body">${textToHTML(w.text, w.type === 'script')}</div>`;
  }

  detailWrap.innerHTML = `
    <h1 class="detail-title">${esc(w.title)}</h1>
    <div class="detail-meta">
      <div class="detail-meta-item">${esc(labels.type)} <span>${writingTypeLabel(w.type)}</span></div>
      ${showYears ? `<div class="detail-meta-item">${esc(labels.year)} <span>${esc(w.year)}</span></div>` : ''}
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
    void fadeToFilter(currentFilter);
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

logoEls.forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    navigateTo('visual');
  });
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

// ===== PROCESS GRID =====
const processImages = [
  'class-2.jpg', 'inglind.jpg',
  'love.jpg', 'richard.jpg', 'sketch-2.jpg', 'sketch.jpg',
  'tedx.jpg', 'thanksgivingman.jpg', 'virus.png', 'wakingup.jpg',
  'impaled.jpg', 'camera.jpg'
];

const processGrid = document.getElementById('processGrid') as HTMLElement;
processGrid.innerHTML = processImages.map(file => `
  <div class="process-grid-item">
    <img src="${sized(`${base}process/${file}`, 'thumb')}" alt="" loading="lazy">
  </div>
`).join('');

// ===== PROCESS STEPS =====
const processSteps = document.getElementById('processSteps') as HTMLElement;
processSteps.innerHTML = content.process_page.steps.map((step, i) => `
  <div class="process-item">
    <div class="process-num">${String(i + 1).padStart(2, '0')}</div>
    <div class="process-img-wrap">
      <div class="process-placeholder" style="background: ${processGradients[i % processGradients.length]}"></div>
    </div>
    <div class="process-desc">
      <h3>${esc(step.title)}</h3>
      ${textToHTML(step.text)}
    </div>
  </div>
`).join('');

// ===== ABOUT TEXT =====
const aboutText = document.getElementById('aboutText') as HTMLElement;
aboutText.insertAdjacentHTML('afterbegin', textToHTML(content.about_page.text));

// ===== INIT =====
renderGrid(currentFilter);
renderWriting('all');
