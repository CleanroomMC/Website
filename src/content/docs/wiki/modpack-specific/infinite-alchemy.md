---
title: "Infinite Alchemy"
description: "How to run Infinite Alchemy on Cleanroom Loader with better performance."
---

<div class="cr-pack-head not-content">
  <img src="https://media.forgecdn.net/avatars/thumbnails/1064/300/256/256/638597470180508604.png" alt="" width="64" height="64" loading="lazy" decoding="async" />
  <a href="https://www.curseforge.com/minecraft/modpacks/infinite-alchemy">View on CurseForge</a>
</div>

:::caution
Back up your instance before applying any of these changes.
:::

## Instructions

1. Install the latest version of Infinite Alchemy
2. Move the pack to Cleanroom Loader
   - **(Prism/MultiMC)** - Download the latest [Cleanroom Loader MMC instance](https://download.cleanroommc.com) and copy the `minecraft` (or `.minecraft`) folder from the Infinite Alchemy instance to it.
   - **(CurseForge/Modrinth/ATLauncher/GDLauncher)** - Install the [Cleanroom Relauncher](https://www.curseforge.com/minecraft/mc-mods/cleanroom-relauncher) mod
3. Update Chibi, Fluidlogged API, GroovyScript, Had Enough Items, JEI Utilities, Nothirium, Roughly Enough IDs, Stellar Core, UniversalTweaks and VintageFix
4. Remove Clumps, ConfigAnytime, MixinBooter, MixinBootstrap, Mouse Tweaks, Quark and Shadowfacts' Forgelin
5. Install Forgelin-Continuous, Fugue, Mouse Tweaks Unofficial, Quark: RotN Edition and Scalar Legacy
7. Add `net.malisis.ddb.BlockPack` to `S:Reflection Patch Target List` in `fugue.cfg`

## Known issues

None (yet?)

:::note[Source]
Adapted from the [MC-Optimization-Guide](https://gitlab.com/Polytetrafluoroethylene-PTFE/mc-optimization-guide) by Radk6, now maintained as a community continuation by Polytetrafluoroethylene-PTFE. Licensed under GPL-3.0.
:::
