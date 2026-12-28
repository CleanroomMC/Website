---
title: "Dungeons, Dragons and Space Shuttles (DD&SS)"
description: "How to run Dungeons, Dragons and Space Shuttles (DD&SS) on Cleanroom Loader with better performance."
---

<div class="cr-pack-head not-content">
  <img src="https://media.forgecdn.net/avatars/thumbnails/172/175/256/256/636734768210805980.jpeg" alt="" width="64" height="64" loading="lazy" decoding="async" />
  <a href="https://www.curseforge.com/minecraft/modpacks/dungeons-dragons-and-space-shuttles">View on CurseForge</a>
</div>

:::caution
Back up your instance before applying any of these changes.
:::

## Instructions

1. Install the latest version of DD&SS
2. Move the pack to Cleanroom Loader
   - **(Prism/MultiMC)** - Download the latest [Cleanroom Loader MMC instance](https://download.cleanroommc.com) and copy the `minecraft` (or `.minecraft`) folder from the DD&SS instance to it.
   - **(CurseForge/Modrinth/ATLauncher/GDLauncher)** - Install the [Cleanroom Relauncher](https://www.curseforge.com/minecraft/mc-mods/cleanroom-relauncher) mod
3. Update ContentTweaker, Corail Tombstone, CraftTweaker, ModTweaker, Simply Jetpacks 2, Sledgehammer and Solar Flux Reborn
4. Remove BetterFPS, Clumps, Fast Leaf Decay, FastWorkbench, FoamFix, HelpFixer, Just Enough Items, LagGoggles, LibrarianLib, NotEnoughIDs, Phosphor, RandomPatches, Shadowfacts' Forgelin, TickCentral, ToastControl, VanillaFix
5. Install Forgelin-Continuous, Fugue, Had Enough Items, LibrarianLib-Continuous, Roughly Enough IDs and Scalar Legacy
6. Go to the instance folder -> scripts -> Recipes -> Misc Recipes.zs, scroll down to `Ankh of Pray` and replace `tombstone:ankh_of_pray` with `tombstone:ankh_of_prayer`

## Known issues

None (yet?)

:::note[Source]
Adapted from the [MC-Optimization-Guide](https://gitlab.com/Polytetrafluoroethylene-PTFE/mc-optimization-guide) by Radk6, now maintained as a community continuation by Polytetrafluoroethylene-PTFE. Licensed under GPL-3.0.
:::
