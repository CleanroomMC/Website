// Links used by the landing page.
import { zhEnabled } from './flags.mjs';

export const site = {
  name: 'Cleanroom',
  github: 'https://github.com/CleanroomMC',
  discord: 'https://discord.gg/XTTwqQd4tb',
  fluxer: 'https://chat.cleanroommc.com/invite/Drcjodjt',
  x: 'https://x.com/CleanroomMC',
  refitbench: 'https://github.com/RefitBench',
  curseforge: 'https://www.curseforge.com/members/cleanroommc/projects',
  modrinth: 'https://modrinth.com/organization/cleanroommc',
  install: 'https://download.cleanroommc.com/',
  docs: '/wiki/end-user-guide/introduction/',
  nav: [
    { label: 'Wiki', href: '/wiki/' },
    { label: 'RenderBook', href: '/renderbook/' },
    { label: 'CurseMaven', href: '/curse-maven/' },
    { label: 'Articles', href: '/articles/' },
  ],
  footer: [
    {
      title: 'Project',
      links: [
        { label: 'Download', href: 'https://download.cleanroommc.com/' },
        { label: 'Articles', href: '/articles/' },
        { label: 'Maven', href: 'https://repo.cleanroommc.com' },
        { label: 'GitHub', href: 'https://github.com/CleanroomMC' },
        { label: 'Sponsors', href: '/sponsors/' },
      ],
    },
    {
      title: 'Wiki',
      links: [
        { label: 'End User Guide', href: '/wiki/end-user-guide/' },
        { label: 'Cleanroom for Developers', href: '/wiki/cleanroom-mod-development/' },
        { label: 'Modpack Specific Guides', href: '/wiki/modpack-specific/' },
        { label: 'GroovyScript', href: '/groovy-script/' },
        { label: 'ModularUI', href: '/wiki/modularui/introduction/' },
        ...(zhEnabled ? [{ label: '简体中文', href: '/zh/' }] : []),
      ],
    },
    {
      title: 'Community',
      links: [
        { label: 'Discord', href: 'https://discord.gg/XTTwqQd4tb' },
        { label: 'X', href: 'https://x.com/CleanroomMC' },
        { label: 'RefitBench', href: 'https://github.com/RefitBench' },
        { label: 'Contribute', href: 'https://github.com/CleanroomMC' },
      ],
    },
  ],
};
