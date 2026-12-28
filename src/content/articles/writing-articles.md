---
title: Writing an article
description: How articles on this site work, from the frontmatter to the landing page card.
date: 2026-12-07
authors: [thermonuclear_minecraft_engineer]
tags: [guide]
draft: true
---

Articles live in `src/content/articles/`. Each Markdown or MDX file becomes a page at `/articles/<file-name>/`, and the newest one is shown on the landing page. Files that start with an underscore are skipped.

## Frontmatter

```yaml
---
title: Cleanroom 0.8 is out
description: One or two sentences shown on the card and in link previews.
date: 2026-12-07
authors: [Rongmario]
cover: ./images/cleanroom-0-4.png
coverAlt: The Cleanroom 0.8 title screen
tags: [release]
draft: false
---
```

- `title`, `description` and `date` are required.
- A `date` in the future keeps an article out of the built site. It appears with the first deploy on or after that date.
- `authors` takes names, GitHub usernames or aliases from `src/data/contributors.ts`, so they show up with their avatar and profile link. The build fails if a name isn't on the list. For a guest, use `{ name: Jane, url: https://example.com }` instead.
- `tags` are shown on the article and its card. Each one gets a page at `/articles/tags/<tag>/`.
- `updated` is optional. Without it, the "Updated" date comes from the last commit that changed the file.
- `cover` is optional. Put the image next to the article and use a relative path.
- `draft: true` keeps an article out of the built site. It still shows up in `npm run dev`, with a Draft badge, so you can preview it. Scheduled articles do the same, with a Scheduled badge.

## Ordering

Articles are sorted by `date`, newest first. The landing page always shows the newest one that is published.