---
title: Writing an article
description: How articles on this site work, from the frontmatter to the landing page card.
date: 2026-12-07
authors: [thermonuclear_minecraft_engineer]
tags: [guide]
draft: true
---

Every article has its own folder in `src/content/articles/`, with the text in `index.md` and its images next to it:

```text
src/content/articles/
└── cleanroom-0-8/
    ├── index.md
    ├── cover.jpg
    └── mod-list-screen.png
```

The folder name becomes the address, so this one is at `/articles/cleanroom-0-8/`. Use `index.mdx` if you need components. Files and folders that start with an underscore are skipped.

The newest article is shown on the landing page.

## Frontmatter

```yaml
---
title: Cleanroom 0.8 is out
description: One or two sentences shown on the card and in link previews.
date: 2026-12-07
authors: [thermonuclear_minecraft_engineer]
cover: ./cover.jpg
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
- `cover` is optional. See [Images](#images).
- `draft: true` keeps an article out of the built site. It still shows up in `npm run dev`, with a Draft badge, so you can preview it. Scheduled articles do the same, with a Scheduled badge.

## Images

Put images in the article's folder and link to them with `./`. To add a caption, write it in quotes after the path:

```text
![The mod list with 200 mods and a search bar](./mod-list-screen.png "The new mod list screen in 0.6")
```

To show images side by side, put them on consecutive lines. Each one can have its own caption:

```text
![The old mod list](./before.png "Before")
![The new mod list](./after.png "After")
```

Leave an empty line between images to show them one below the other.

- Name the cover `cover.jpg` or `cover.png`. 1200×630 or larger works best, since it's also used for link previews. Keep the important part in the middle, because the cards crop the edges.
- Use large images as they are. The site resizes and compresses them.
- The text in the square brackets is the image's alt, and `coverAlt` does the same for the cover.

## Ordering

Articles are sorted by `date`, newest first. The landing page always shows the newest one that is published.