---
title: "Project Ozone 3"
description: "How to run Project Ozone 3 on Cleanroom Loader with better performance."
---

<div class="cr-pack-head not-content">
  <img src="https://media.forgecdn.net/avatars/thumbnails/153/427/256/256/636618242985977538.png" alt="" width="64" height="64" loading="lazy" decoding="async" />
  <a href="https://www.curseforge.com/minecraft/modpacks/project-ozone-3-a-new-way-forward">View on CurseForge</a>
</div>

:::caution
Back up your instance before applying any of these changes.
:::

## Instructions

1. Install the latest version of Project Ozone 3
2. Move the pack to Cleanroom Loader
   - **(Prism/MultiMC)** - Download the latest [Cleanroom Loader MMC instance](https://download.cleanroommc.com) and copy the `minecraft` (or `.minecraft`) folder from the Project Ozone 3 instance to it.
   - **(CurseForge/Modrinth/ATLauncher/GDLauncher)** - Install the [Cleanroom Relauncher](https://www.curseforge.com/minecraft/mc-mods/cleanroom-relauncher) mod
3. Remove AttributeFix, BetterFPS, Diet Hopper, FastWorkbench, Fence Jumper, FoamFix, Just Enough Items, Not Enough IDs, Phosphor, Quark, RandomPatches, Shadowfacts' Forgelin and Toast Control
4. Install Forgelin-Continuous, Fugue, Had Enough Items, Quark: RotN Edition, Roughly Enough IDs and Scalar Legacy

## Known issues

Dimensional cake rendering is slightly broken with Nothirium, some items aren't hidden in HEI ([caused by Chibi](https://github.com/LoliKingdom/LoliASM/issues/263), not worth removing the mod given the performance improvement it brings)

:::note[Source]
Adapted from the [MC-Optimization-Guide](https://gitlab.com/Polytetrafluoroethylene-PTFE/mc-optimization-guide) by Radk6, now maintained as a community continuation by Polytetrafluoroethylene-PTFE. Licensed under GPL-3.0.
:::
