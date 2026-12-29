// Typed access to the website text in /content.yaml (parsed by the plugin in vite.config.ts)
import data from '../content.yaml';

/** A field the author leaves blank in the YAML arrives as null. */
export type Text = string | number | null | undefined;

export interface ProjectText {
  title: Text;
  year: Text;
  description: Text;
  detail: Text;
  tools: Text;
  latest?: boolean;
  video_link?: Text;
}

export interface Writing {
  id: string;
  title: Text;
  type: string;
  year: Text;
  excerpt: Text;
  text?: Text;
  panels?: Text[];
}

interface Content {
  labels: Record<'read' | 'watch' | 'more' | 'category' | 'type' | 'year' | 'tools' | 'no_writing', Text>;
  project_categories: Record<string, Text>;
  writing_types: Record<string, Text>;
  process_page: { steps: { title: Text; text: Text }[] };
  about_page: { text: Text };
  projects: Record<string, ProjectText | undefined>;
  writings: Writing[];
}

export const content = data as Content;

// Unfinished filler text in content.yaml: treated as blank so visitors never see it
const placeholders = ['Description here.', 'Details here.', 'Tools used to make this here.'];

for (const project of Object.values(content.projects)) {
  if (!project) continue;
  for (const field of ['description', 'detail', 'tools'] as const) {
    if (placeholders.includes(String(project[field] ?? '').trim())) project[field] = null;
  }
}

export function escapeHTML(text: Text): string {
  return String(text ?? '')
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const scriptStyles: Record<string, string> = {
  SCENE: 'script-scene',
  CHARACTER: 'script-char',
  DIALOGUE: 'script-dial',
  ACTION: 'script-action',
};

/**
 * Turns plain text into HTML: blank lines separate paragraphs, "### " makes a heading,
 * and in scripts a SCENE:/CHARACTER:/DIALOGUE:/ACTION: prefix sets the screenplay style.
 */
export function textToHTML(text: Text, isScript = false): string {
  return String(text ?? '')
    .split(/\n\s*\n/)
    .map(block => block.trim())
    .filter(Boolean)
    .map(block => {
      const heading = block.match(/^###\s+(.*)(?:\n([\s\S]*))?$/);
      if (heading) return `<h3>${escapeHTML(heading[1])}</h3>${textToHTML(heading[2], isScript)}`;

      const styled = isScript ? block.match(/^(SCENE|CHARACTER|DIALOGUE|ACTION):\s*([\s\S]*)$/) : null;
      const cls = styled ? ` class="${scriptStyles[styled[1]]}"` : '';
      return `<p${cls}>${escapeHTML(styled ? styled[2] : block).replace(/\n/g, '<br>')}</p>`;
    })
    .join('\n');
}
