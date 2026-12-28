---
title: "Rebirth of the Night (RotN)"
description: "How to run Rebirth of the Night (RotN) on Cleanroom Loader with better performance."
---

<div class="cr-pack-head not-content">
  <img src="https://media.forgecdn.net/avatars/thumbnails/334/714/256/256/637468909601280183.png" alt="" width="64" height="64" loading="lazy" decoding="async" />
  <a href="https://www.curseforge.com/minecraft/modpacks/rebirth-of-the-night">View on CurseForge</a>
</div>

:::caution
Back up your instance before applying any of these changes.
:::

## Instructions

1. Install the latest version of RotN
2. Move the pack to Cleanroom Loader
   - **(Prism/MultiMC)** - Download the latest [Cleanroom Loader MMC instance](https://download.cleanroommc.com) and copy the `minecraft` (or `.minecraft`) folder from the RotN instance to it.
   - **(CurseForge/Modrinth/ATLauncher/GDLauncher)** - Install the [Cleanroom Relauncher](https://www.curseforge.com/minecraft/mc-mods/cleanroom-relauncher) mod
3. Update Fixeroo, Had Enough Items, and UniversalTweaks
4. Remove Alfheim, ConfigAnytime, EntityCulling (by Meldexun), FermiumASM, FermiumBooter, MixinBooter, MixinBootstrap, Mixin Compatibility and Red Core
5. Install Fugue and Scalar Legacy

## Known issues

Doesn't work with Java 25, so stick with Java 21 for now.

:::note[Source]
Adapted from the [MC-Optimization-Guide](https://gitlab.com/Polytetrafluoroethylene-PTFE/mc-optimization-guide) by Radk6, now maintained as a community continuation by Polytetrafluoroethylene-PTFE. Licensed under GPL-3.0.
:::
