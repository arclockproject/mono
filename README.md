<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/favicon_dark@4x.png">
  <img src="./assets/favicon_light@4x.png" alt="ArcLock Project logo" width="64" height="64">
</picture>

# ArcLock Project

An easy solution for difficult problems.

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![@arclockproject/common](https://img.shields.io/npm/v/@arclockproject/common?label=%40arclockproject%2Fcommon)](https://www.npmjs.com/package/@arclockproject/common)
[![@arclockproject/mmd-player](https://img.shields.io/npm/v/@arclockproject/mmd-player?label=%40arclockproject%2Fmmd-player)](https://www.npmjs.com/package/@arclockproject/mmd-player)

**[Demos](https://arclockproject.org/demo)** · **[Documentation](https://arclockproject.org)** · **[Contributing](./CONTRIBUTING.md)** · **[Issues](https://github.com/ArcLockProject/mono/issues)**

</div>

## Highlights

- **[MMDPlayer](https://arclockproject.org/docs/mmd-player/component)**: a whole MMD viewer in one React component.
- **[Player](https://arclockproject.org/docs/common/components/Player)**: video with separate audio, styled subtitles, a mini player and 360 degree and VR videos.
- **[Search](https://arclockproject.org/docs/common/library/Search)**: turns search text like `cat -dog likes>=10` into a safe SQL query.
- **[Reader](https://arclockproject.org/docs/common/components/Reader)**, **[GalleryBrowser](https://arclockproject.org/docs/common/components/GalleryBrowser)**, **[Window](https://arclockproject.org/docs/common/components/Window)** and [more](https://arclockproject.org/docs/common).

See them together in the **[demos](https://arclockproject.org/demo)**.

## Packages

This monorepo contains the following packages:

| Package | Description | Docs | Changelog |
|---|---|---|---|
| [`@arclockproject/common`](./packages/common) | Reusable React components and library utilities. | [Guide](https://arclockproject.org/docs/common) · [API](https://arclockproject.org/docs/api/common) | [Changelog](./packages/common/CHANGELOG.md) |
| [`@arclockproject/mmd-player`](./packages/mmd-player) | Full MMD loader and player. | [Guide](https://arclockproject.org/docs/mmd-player) · [API](https://arclockproject.org/docs/api/mmd-player/component) | [Changelog](./packages/mmd-player/CHANGELOG.md) |

## Installation

```sh
npm install @arclockproject/common
npm install @arclockproject/mmd-player
```

## Usage

A video with a separate audio file and subtitles:

```tsx
import { AudioHolder, PlayerContextProvider, VideoPlayer } from "@arclockproject/common/components/Player";

<PlayerContextProvider>
  <VideoPlayer
    videoData={{
      id: "intro",
      title: "Intro",
      files: { video: "/intro.mp4", audio: "/intro.m4a", subtitles: "/intro.vtt", thumbnail: "/intro.webp" },
      meta: null,
    }}
    isPlaylist={false}
    chapters={[]}
    heatmap={[]}
  />
  <AudioHolder />
</PlayerContextProvider>;
```

`AudioHolder` plays the audio. Keep it and `PlayerContextProvider` mounted, e.g. around your routes, and the audio keeps playing when `VideoPlayer` is removed on a page change. When `VideoPlayer` comes back, the video catches up.

Search text from a user, turned into SQL:

```tsx
import Search from "@arclockproject/common/library/Search";

const posts = Search.select({
  from: "posts",
  columns: ["id", "title", "body", "author", "likes"],
  search: ["title", "body"],
  sort: { likes: "likes", random: Search.random },
  tieBreak: ["id"],
});

const query = posts.build({ text: 'cat -"black cat" author:^Jim likes>=10', sort: "likes" });
const rows = await db.query(query.text, query.params);
query.result(rows); // { rows, page, next, prev }
```

See the [documentation](https://arclockproject.org) for live examples of every component and library.

## Development

Requires Node.js 20 and [pnpm](https://pnpm.io).

```sh
git clone https://github.com/ArcLockProject/mono.git
cd mono
pnpm install
pnpm run dev
```

`pnpm run dev` builds the packages and starts the docs site at http://localhost:3000.

| Command | Description |
|---|---|
| `pnpm run dev` | Build the packages, then start the docs site. |
| `pnpm run packages:build` | Build all packages. |
| `pnpm run docs:dev` | Start the docs site only. |
| `pnpm run docs:build` | Build the docs site. |

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for the workflow and commit conventions.

## License

This project is licensed under the terms of the [MIT License](./LICENSE).
