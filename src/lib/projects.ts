import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, ui, type Lang } from '../i18n';

type Reference = CollectionEntry<'projects'>;

export interface Project {
  slug: string;
  data: Reference['data'];
  /** Entry holding the Markdown body in the requested language, for `render()`. */
  entry: Reference | CollectionEntry<'translations'>;
}

const cache = new Map<Lang, Promise<Project[]>>();

/** Published projects in the given language, most recent first. */
export function getProjects(lang: Lang): Promise<Project[]> {
  let projects = cache.get(lang);
  if (!projects) {
    projects = loadProjects(lang);
    cache.set(lang, projects);
  }

  return projects;
}

async function loadProjects(lang: Lang): Promise<Project[]> {
  const references = await getCollection('projects', ({ data }) => !data.draft);
  const translations = new Map((await getCollection('translations')).map((t) => [t.id, t]));
  const projects: Project[] = [];

  for (const reference of references) {
    if (lang === defaultLang) {
      projects.push({ slug: reference.id, data: reference.data, entry: reference });
      continue;
    }

    const translation = translations.get(`${lang}/${reference.id}`);
    if (!translation) {
      console.warn(`[i18n] ${reference.id}: no "${lang}" translation, page not built in "${lang}"`);
      continue;
    }
    if (translation.data.draft) {
      continue;
    }

    const { draft, ...translated } = translation.data;
    projects.push({ slug: reference.id, data: { ...reference.data, ...translated }, entry: translation });
  }

  return projects.sort((a, b) => b.data.start.getTime() - a.data.start.getTime());
}

export interface Skill {
  name: string;
  projects: Project[];
}

/** Every technology of the stacks, with the projects using it, most used first. */
export function getSkills(projects: Project[]): Skill[] {
  const skills = new Map<string, Project[]>();
  for (const project of projects) {
    for (const tech of project.data.stack) {
      skills.set(tech, [...(skills.get(tech) ?? []), project]);
    }
  }

  return [...skills]
    .map(([name, projects]) => ({ name, projects }))
    .sort((a, b) => b.projects.length - a.projects.length || a.name.localeCompare(b.name));
}

export function formatPeriod({ start, end }: Project['data'], lang: Lang): string {
  const monthYear = new Intl.DateTimeFormat(ui[lang].locale, { month: 'short', year: 'numeric' });

  return `${monthYear.format(start)} — ${end ? monthYear.format(end) : ui[lang].present}`;
}
