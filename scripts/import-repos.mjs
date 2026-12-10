#!/usr/bin/env node
// Creates a French reference draft and an English translation draft for each
// GitHub repository that has no page yet. Drafts are never published: review the
// text, then set `draft: false` (in both files).
//
// Usage: npm run import-repos [-- --owner <login>] [-- --include-forks]

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FR_DIR = 'src/content/projects/fr';
const EN_DIR = 'src/content/projects/en';

const args = process.argv.slice(2);
const ownerIndex = args.indexOf('--owner');
const owner = ownerIndex >= 0 ? args[ownerIndex + 1] : undefined;
const includeForks = args.includes('--include-forks');

const fields = 'name,description,visibility,isFork,isArchived,primaryLanguage,createdAt,pushedAt,url';
const repos = JSON.parse(
  execFileSync('gh', ['repo', 'list', ...(owner ? [owner] : []), '--limit', '1000', '--json', fields], {
    encoding: 'utf8',
  }),
);

const existing = new Set(readdirSync(FR_DIR).map((file) => file.replace(/\.md$/, '')));
const quote = (value) => JSON.stringify(value);

let created = 0;
for (const repo of repos) {
  const slug = repo.name.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  if ((repo.isFork && !includeForks) || existing.has(slug)) {
    continue;
  }

  const isPublic = repo.visibility === 'PUBLIC';
  // Topics are not skills (e.g. "toast", "stateless"): only the language seeds the stack.
  const stack = [repo.primaryLanguage?.name].filter(Boolean);
  const nameWithOwner = new URL(repo.url).pathname.slice(1);

  const fr = [
    '---',
    // A private repository's name can itself be confidential: it is replaced until you rewrite it.
    `title: ${quote(isPublic ? repo.name : 'Projet privé à renommer')}`,
    `summary: ${quote(isPublic && repo.description ? repo.description : 'À rédiger.')}`,
    `start: ${repo.createdAt.slice(0, 10)}`,
    ...(repo.isArchived ? [`end: ${repo.pushedAt.slice(0, 10)}`] : []),
    `stack: ${quote(stack)}`,
    `visibility: ${isPublic ? 'public' : 'private'}`,
    ...(isPublic ? [`repo: ${nameWithOwner}`] : []),
    // YAML comment: never rendered, unlike an HTML comment in the Markdown body.
    ...(isPublic ? [] : [`# Imported from private repository ${nameWithOwner}`]),
    'draft: true',
    '---',
    '',
    '## Contexte',
    '',
    '## Ce que j’ai fait',
    '',
    '## Résultat',
    '',
  ];

  // Only translatable fields: everything else is read from the French file.
  const en = [
    '---',
    `title: ${quote(isPublic ? repo.name : 'Private project to rename')}`,
    `summary: ${quote(isPublic && repo.description ? repo.description : 'To be written.')}`,
    'draft: true',
    '---',
    '',
    '## Context',
    '',
    '## What I did',
    '',
    '## Outcome',
    '',
  ];

  writeFileSync(join(FR_DIR, `${slug}.md`), fr.join('\n'));
  if (!existsSync(join(EN_DIR, `${slug}.md`))) {
    writeFileSync(join(EN_DIR, `${slug}.md`), en.join('\n'));
  }
  console.log(`+ ${slug}.md (${repo.visibility.toLowerCase()})`);
  created++;
}

console.log(`${created} project draft(s) created in ${FR_DIR} and ${EN_DIR}.`);
