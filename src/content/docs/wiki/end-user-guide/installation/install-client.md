---
title: Client
seoTitle: "Install Cleanroom Loader on Minecraft 1.12.2"
description: "How to install Cleanroom Loader for Minecraft 1.12.2 with Prism Launcher, MultiMC, the official launcher or Cleanroom Relauncher."
---

## How to Install Cleanroom Loader on the Client

:::caution
macOS is not well-supported by Cleanroom, and may or may not work for you
:::

### About Launchers

The recommended way to run Cleanroom Loader is with a **MultiMC-based launcher**, such as **[Prism Launcher](https://prismlauncher.org/download/windows/)** or **[MultiMC](https://multimc.org/)**.<br>  
These are officially supported because other launchers may not properly handle the removal of certain vanilla libraries.<br>

### Manual Install

:::note[Note]
The installer jar works for MultiMC-based launchers and the official Minecraft Launcher. The MMC zip only works on MultiMC-based launchers. For any other launcher, use [Cleanroom Relauncher](#cleanroom-relauncher).
:::
Steps:
1. Add [Fugue](https://www.curseforge.com/minecraft/mc-mods/fugue) to your mod folder<br>
   *(it will not load in a Forge environment)*
2. Add [Scalar Legacy](https://www.curseforge.com/minecraft/mc-mods/scalar-legacy) to your mod folder<br>
   *(it will not load in a Forge environment)*
3. ⚠️ **Warning:** Make sure your instance does not include problematic or deprecated mods.<br>
   See [Preparing your modpack](/wiki/end-user-guide/preparing-your-modpack/) for more details.
4. Install Cleanroom in one of these ways. Both files are on the [Releases page](https://github.com/CleanroomMC/Cleanroom/releases).
   - **Installer:** Download `cleanroom-x.x.x-installer.jar` and run it.
     - **Prism Launcher or MultiMC:** Choose **Install Profile for MultiMC/PolyMC/Prism**. Select the launcher's folder to create a new instance, or an existing 1.12.2 instance to replace its Forge with Cleanroom. Back up an existing instance first.
     - **Official launcher:** Choose **Install Client**.
   - **MMC zip:** Download `cleanroom-x.x.x.zip` and import it into Prism Launcher or MultiMC.<br>
     *(Alternatively, unzip it into the root folder of an existing 1.12.2 instance.)*
5. In your launcher, select the `javaw.exe` path of your **Java 25 installation**. (`javaw.exe` will not produce any command-line output and it the one that should be used in normal cases, while `java.exe` will produce a command-line output)
6. *(Optional)* Add JVM arguments as described in the [JVM Arguments](/wiki/end-user-guide/args/) section.
7. If you created a new instance, copy over the `/.minecraft` folder (can also be named `/minecraft` folder) from your modpack over to your Cleanroom instance.

### Cleanroom Relauncher

**Cleanroom Relauncher** is a <ins>**Client-side**</ins> mod that allows you to start a Forge 1.12.2 instance and seamlessly switch to Cleanroom Loader.<br>  
This is particularly useful for **modpack authors** who want to distribute Forge-compatible packs that can also run on Cleanroom.<br>
It is supported in both MultiMC-based launchers and standard launchers.<br>
Steps:
1. Add [Fugue](https://www.curseforge.com/minecraft/mc-mods/fugue) to your modlist<br>  
   *(it will not load in a Forge environment)*
2. Add [Scalar Legacy](https://www.curseforge.com/minecraft/mc-mods/scalar-legacy) to your modlist<br>  
   *(it will not load in a Forge environment)*
3. ⚠️ **Warning:** Ensure your instance does not contain problematic or deprecated mods.<br>  
   See [Preparing your modpack](/wiki/end-user-guide/preparing-your-modpack/) for details.
4. Add the [Cleanroom Relauncher](https://www.curseforge.com/minecraft/mc-mods/cleanroom-relauncher) mod to your modlist and launch the game with **Java 8**.
5. In the Cleanroom Relauncher GUI, select the `javaw.exe` path of your **Java 25 installation**. (`javaw.exe` will not produce any command-line output and it the one that should be used in normal cases, while `java.exe` will produce a command-line output)
6. *(Optional)* Add JVM arguments from the [JVM Arguments](/wiki/end-user-guide/args/) section.
7. Click **Relaunch**.

## Notes
- When using a new java binary, laptop users may be met with underwhelming performance due to windows not assigning the dedicated GPU to the java binary. Make sure the java binary (javaw.exe) is set to high performance mode.
- Cleanroom Relauncher’s configuration file can be found at `config/relauncher.json`. <br> Deleting this file will prompt the setup GUI on the next launch.<br>

  :::note[Note]
  Cleanroom Relauncher will check for cleanroom updates. Therefore, the UI will launch when an update rolls out.
  :::
- ⚠️ **Warning:** Not all launchers are compatible with Cleanroom Loader. <br> Supported launchers:
    - ✅ MultiMC-based launchers (**Prism Launcher, MultiMC, etc.**)
    - ⚠️ CurseForge Launcher *(limited support)*
    - ⚠️ Official Minecraft Launcher *(limited support)*
