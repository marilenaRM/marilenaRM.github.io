# marilenarm.github.io

A portfolio of the projects I've worked on, with one page per project. It's built with [Astro](https://astro.build) and deployed on GitHub Pages.

## Content

The site is in French (at the root) and English (under `/en/`). The French file is the reference: it holds everything that doesn't get translated. The English file, with the same name, only holds the text.

### `src/content/projects/fr/<slug>.md`

The file name becomes the page slug (`/projects/<slug>/`, `/en/projects/<slug>/`).

```yaml
---
title: Mon projet
summary: Une phrase, affichée sur la carte et comme meta description.
role: Développement backend         # optional
context: professional              # personal | professional | freelance | open-source
start: 2024-01-01
end: 2024-12-31                    # optional, "aujourd'hui" / "present" when absent
stack: [PHP, Symfony]              # also feeds the Skills section
visibility: public                 # public | private
repo: marilenaRM/my-project        # optional, public projects only
links:                             # optional
  - label: Démo
    url: https://example.com
featured: false                    # featured projects come first on the home page
draft: false                       # drafts are not published, in any language
---

The rest of the file is plain Markdown: context, what I did, results.
```

### `src/content/projects/en/<slug>.md`

```yaml
---
title: My project
summary: One sentence, shown on the card and as the meta description.
role: Backend development          # optional
links:                             # optional, replaces the French links
  - label: Demo
    url: https://example.com
draft: false                       # hides the English page only
---
```

A project with no English file isn't published in English, and the build prints a warning about it.

- **Public project with `repo`**: the page links to the repository and shows its last push date, fetched from the GitHub API at build time. Stars aren't shown: on mostly private work, a low count says nothing useful. If the API is down, the build still goes through, just without the date.
- **Private project**: nothing is fetched and only the Markdown text gets published. The schema refuses a `repo` on a private project, so the repository name can't end up on the site by mistake.

The **Skills** section of the home page is computed from the `stack` of every published project: each technology links to the projects that use it.

### Open source contributions

`src/data/contributions.ts` lists the pull requests to other people's projects, with a one-line summary in each language. Whether each one is merged or still in review is fetched from the GitHub API at build time; a pull request closed without being merged disappears from the page. If the API is down, the list is shown without the badges, and only the total is counted.

### The three lines of the home page

The home page is a transit map with one line per message: open source, adaptation, product and users. `src/data/lines.ts` holds the domains of line 2, the product decisions of line 3 and the coordinates of the map's stations, in a wide and a narrow version. The titles are in `src/i18n.ts`. Line 1 comes from the contributions above, and its totals are counted at build time.

### Profile, CV and preview image

- Name, hero sentence, bio, experience and contact links: `src/data/profile.ts`.
- CV: drop `public/cv-fr.pdf` and/or `public/cv-en.pdf`. The download button only shows up for the languages that have a file. Their source is `cv/cv-fr.html` and `cv/cv-en.html`: after an edit, open the file in Chrome (with `node_modules` installed, for the font) and print it to PDF with background graphics on. The repository is public, so keep the phone number and address out of it.
- `public/og.png` is the preview image shown when the link is shared (LinkedIn, Slack…).

## Import repositories as drafts

```bash
gh auth login
npm run import-repos                  # repositories of the logged-in account
npm run import-repos -- --owner my-org
npm run import-repos -- --include-forks
```

The script creates a French and an English `draft: true` file for every repository that doesn't have a page yet. Only the main language goes into `stack`, since GitHub topics aren't skills. For private repositories, the title and summary are placeholders, and the real name is only kept in a YAML comment, which is never rendered. Rewrite the text, then switch the French file to `draft: false`.

## Development

You need the Node version pinned in `.nvmrc`.

```bash
nvm use
npm install
npm run dev       # http://localhost:4321
npm run check     # type-check
npm run build
```

## Deployment

`.github/workflows/deploy.yml` builds and deploys the site on every push to `main`, on demand, and once a week so the last push dates and the state of the pull requests stay fresh.

First-time setup: create the `marilenaRM/marilenaRM.github.io` repository, then go to *Settings → Pages* and set *Source* to **GitHub Actions**.
