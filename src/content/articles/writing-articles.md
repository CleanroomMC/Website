---
title: Writing an article
description: How articles on this site work, from the frontmatter to the landing page card.
date: 2026-12-07
draft: true
---

Articles live in `src/content/articles/`. Each Markdown or MDX file becomes a page at `/articles/<file-name>/`, and the newest one is shown on the landing page.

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
- `authors` takes names, GitHub usernames or aliases from the contributor list, so they show up with their avatar and profile link.
- `cover` is optional. Put the image next to the article and use a relative path.
- `draft: true` keeps an article out of the built site. It still shows up in `npm run dev`, with a Draft badge, so you can preview it.

## Ordering

Articles are sorted by `date`, newest first. The landing page always shows the newest one that isn't a draft.
