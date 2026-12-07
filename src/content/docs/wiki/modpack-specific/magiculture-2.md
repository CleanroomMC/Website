---
title: "Magiculture 2"
description: "How to run Magiculture 2 on Cleanroom Loader with better performance."
---

<div class="cr-pack-head not-content">
  <img src="https://media.forgecdn.net/avatars/thumbnails/176/712/256/256/636765593729730455.png" alt="" width="64" height="64" loading="lazy" decoding="async" />
  <a href="https://www.curseforge.com/minecraft/modpacks/magiculture-2">View on CurseForge</a>
</div>

:::caution
Back up your instance before applying any of these changes.
:::

## Instructions

1. Install the latest version of Magiculture 2
2. Move the pack to Cleanroom Loader
   - **(Prism/MultiMC)** - Download the latest [Cleanroom Loader MMC instance](https://download.cleanroommc.com) and copy the `minecraft` (or `.minecraft`) folder from the Magiculture 2 instance to it.
   - **(CurseForge/Modrinth/ATLauncher/GDLauncher)** - Install the Cleanroom Relauncher mod
3. Update Chibi, Had Enough Items, RenderLib and UniversalTweaks
4. Remove BetterFPS, Clumps, ConfigAnytime, EntityCulling, FastWorkbench, FoamFix, Max Potion ID Extender, MixinBooter, MixinBootstrap, NotEnoughIDs, Old Java Warning, RandomPatches, Shadowfacts' Forgelin and Spark
5. Install Forgelin-Continuous, Fugue, Roughly Enough IDs and Scalar Legacy
6. Set `mixin.dynamic_resources` to `false` in `vintagefix.properties` and `Parallel Model Loader` to `false` in `stellar_core.cfg`, otherwise the game won't load or you'll get performance issues
7. Set Mipmap levels to 4 in the settings

## Known issues

None (yet?)

:::note[Source]
Adapted from the [MC-Optimization-Guide](https://gitlab.com/Polytetrafluoroethylene-PTFE/mc-optimization-guide) by Radk6, now maintained as a community continuation by Polytetrafluoroethylene-PTFE. Licensed under GPL-3.0.
:::
