---
title: "SevTech: Ages / Ages of The Sky"
description: "How to run SevTech: Ages / Ages of The Sky on Cleanroom Loader with better performance."
---

<div class="cr-pack-head not-content">
  <img src="https://media.forgecdn.net/avatars/thumbnails/147/67/256/256/636574428512291945.png" alt="" width="64" height="64" loading="lazy" decoding="async" />
  <a href="https://www.curseforge.com/minecraft/modpacks/sevtech-ages">View on CurseForge</a>
</div>

:::caution
Back up your instance before applying any of these changes.
:::

## Instructions

1. Install the latest version of SevTech: Ages
2. Move the pack to Cleanroom Loader
   - **(Prism/MultiMC)** - Download the latest [Cleanroom Loader MMC instance](https://download.cleanroommc.com) and copy the `minecraft` (or `.minecraft`) folder from the SevTech: Ages instance to it.
   - **(CurseForge/Modrinth/ATLauncher/GDLauncher)** - Install the [Cleanroom Relauncher](https://www.curseforge.com/minecraft/mc-mods/cleanroom-relauncher) mod
3. Update Better Foliage, Bookshelf, ConnectedTexturesMod, Chisel, CraftTweaker, JourneyMap (to 5.7.1p3), Ore Stages, and The Twilight Forest
4. Remove BetterFPS, Clumps, FastFurance, FastWorkbench, FoamFix, JustEnoughIDs, Just Enough Items, JourneyMapStages, Quick Leaf Decay, RandomPatches, Shadowfacts' Forgelin, Swing Through Grass and Toast Control
5. Install Forgelin-Continuous, Fugue, Had Enough Items, JourneyMapStages Continuation, Roughly Enough IDs and Scalar Legacy
6. Set `mixin.dynamic_resources` to `false` in `vintagefix.properties` and `Parallel Model Loader` to `false` in `stellar_core.cfg`, otherwise the game won't load or you'll get missing textures
## Known issues

None (yet?)

:::note[Source]
Adapted from the [MC-Optimization-Guide](https://gitlab.com/Polytetrafluoroethylene-PTFE/mc-optimization-guide) by Radk6, now maintained as a community continuation by Polytetrafluoroethylene-PTFE. Licensed under GPL-3.0.
:::
