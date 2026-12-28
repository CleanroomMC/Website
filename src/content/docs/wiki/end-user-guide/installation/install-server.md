---
title: Server
seoTitle: "Set Up a Cleanroom Loader Server"
description: "How to set up a Minecraft 1.12.2 server with Cleanroom Loader: run the installer, prepare your mods and set JVM arguments."
---

## How to Install Cleanroom Loader on a Server

### Steps

1. Delete the `libraries` folder inside your server directory.
2. ⚠️ **Warning:** Ensure your server modlist does not include problematic or deprecated mods.<br>
   See [Preparing your modpack](/wiki/end-user-guide/preparing-your-modpack/) for more details.
3. Download the latest `cleanroom-x.x.x-installer.jar` from the [Releases page](https://github.com/CleanroomMC/Cleanroom/releases) and run it.
4. In the installer GUI, select **Install server** and choose your server’s directory.

   :::note[Note]
   Alternatively, you can call `java -jar installerName.jar --installServer` in a bat or sh file.
   :::
5. Add [Fugue](https://www.curseforge.com/minecraft/mc-mods/fugue) to your mod folder<br>
   *(it will not load in a Forge environment)*
6. Add [Scalar Legacy](https://www.curseforge.com/minecraft/mc-mods/scalar-legacy) to your mod folder<br>
   *(it will not load in a Forge environment)*
7. *(Optional)* Add JVM arguments to your server’s launch file as described in the [JVM Arguments](/wiki/end-user-guide/args/) section.

## Notes

- On Windows, you can point to modern Java executables either by updating your **Environment Variables** or by specifying the full path between double quotes in the Launch bat, e.g.:  
  `"C:/Program Files/.../bin/java.exe"`
- On Linux, you can use `SDKMAN!` to manage your java versions.
