---
title: "Tekkit SMP"
description: "How to run Tekkit SMP on Cleanroom Loader with better performance."
---

<div class="cr-pack-head not-content">
  <img src="https://cdn.technicpack.net/platform2/pack-icons/1988819.png?1765909962" alt="" width="64" height="64" loading="lazy" decoding="async" />
  <a href="https://www.technicpack.net/modpack/tekkit-smp.1988819">View on Technic</a>
</div>

:::caution
Back up your instance before applying any of these changes.
:::

## Instructions

1. Install the latest version of Tekkit SMP
2. Move the pack to Cleanroom Loader
   - **(Prism/MultiMC)** - Download the latest [Cleanroom Loader MMC instance](https://download.cleanroommc.com) and copy the `minecraft` (or `.minecraft`) folder from the Tekkit SMP instance to it.
   - **(Technic Launcher)** - Install the [Cleanroom Relauncher](https://www.curseforge.com/minecraft/mc-mods/cleanroom-relauncher) mod
3. Replace these mods:
   - ReForbidden Magic → remove it. The replacements below already include all of its content.
   - Thaumcraft Integration → Congrega Mystica
   - Thaumic JEI → Thaumic Information
   - Thaumic Isorropia → remove it. It’s broken, and a replacement is coming soon.
   - Thaumic Tinkerer Unofficial → Thaumic Tinkerer: Reborn, Kami: Reborn and Thaumic Fracture
   - ThaumTweaks → ThaumicTweaker
   - Thaumic Waila → Thaumic Information
   - Thaumic Wonders → Thaumic Wonders Unofficial
4. In Thaumic Periphery’s config, disable the additional gauntlets. Congrega Mystica provides them instead.
5. Delete `config/tcresearchpatcher/patches/tekkitsmp.json`
6. In `scripts/tekkitsmp.zs`, remove these two lines, since ReForbidden Magic is gone:

   ```diff title="scripts/tekkitsmp.zs"
   -filchLizardSpawnPool.addItemEntry(<forbiddenmagicre:resourcefm>, 3, "forbiddenmagicre:resourcefm");
   -filchLizardStealTable.addPool("tekkitsmp25", 1, 1, 0, 0).addItemEntry(<forbiddenmagicre:resourcefm>, 1, "forbiddenmagicre:resourcefm");
   ```

7. In the same file, remove the `fames`, `gula`, `desidia` and `ira` aspects from the Jaffa Cake and Nuke lines. Those aspects came from ReForbidden Magic and Thaumic Isorropia, which no longer exist:

   ```diff title="scripts/tekkitsmp.zs"
    // Add more aspects to Jaffa Cake, Nuke
   -<tekkit2jc:edible:2>.setAspects(<aspect:sensus> * 3, <aspect:herba> * 2, <aspect:fames> * 2, <aspect:desiderium> * 5, <aspect:potentia> * 1, <aspect:gula> * 7, <aspect:desidia> * 4);
   -<ic2:blockexplosive:1>.setAspects(<aspect:metallum> * 201, <aspect:potentia> * 201, <aspect:mortuus> * 99, <aspect:ignis> * 37, <aspect:perditio> * 37, <aspect:alkimia> * 18, <aspect:ira> * 330);
   +<tekkit2jc:edible:2>.setAspects(<aspect:sensus> * 3, <aspect:herba> * 2, <aspect:desiderium> * 5, <aspect:potentia> * 1);
   +<ic2:blockexplosive:1>.setAspects(<aspect:metallum> * 201, <aspect:potentia> * 201, <aspect:mortuus> * 99, <aspect:ignis> * 37, <aspect:perditio> * 37, <aspect:alkimia> * 18);
   ```
8. Install Fugue and Scalar Legacy

## Known issues

None (yet?)

:::note[Source]
Adapted from the [MC-Optimization-Guide](https://gitlab.com/Polytetrafluoroethylene-PTFE/mc-optimization-guide) by Radk6, now maintained as a community continuation by Polytetrafluoroethylene-PTFE. Licensed under GPL-3.0.
:::
