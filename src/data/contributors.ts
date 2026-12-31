export interface Contributor {
	name: string;
	github?: string;
	avatar?: string;
	aliases?: string[];
}

export const contributors: Contributor[] = [
	{ name: 'Nullpinter', github: 'baka-gourd', avatar: 'https://avatars.githubusercontent.com/u/36119339?v=4' },
	{ name: 'Waiting Idly', github: 'WaitingIdly', avatar: 'https://avatars.githubusercontent.com/u/25394029?v=4' },
	{ name: 'Rongmario', github: 'Rongmario', avatar: 'https://avatars.githubusercontent.com/u/3684700?v=4' },
	{ name: 'Clefal', github: 'TUsama', avatar: 'https://avatars.githubusercontent.com/u/21279092?v=4' },
	{ name: 'ikexing', github: 'ikexing-cn', avatar: 'https://avatars.githubusercontent.com/u/75018198?v=4' },
	{ name: 'brachy84', github: 'brachy84', avatar: 'https://avatars.githubusercontent.com/u/45517902?v=4' },
	{ name: 'MasterEnderman', github: 'MasterEnderman', avatar: 'https://avatars.githubusercontent.com/u/24524662?v=4' },
	{ name: 'Thermonuclear_Minecraft_Engineer', github: 'AnasDevO', avatar: 'https://i.scdn.co/image/ab67616d00001e02c856d5eb1285c556e3271249' },
	{ name: 'qiMengStars', aliases: ['柒梦染星河'], avatar: 'https://avatars.githubusercontent.com/u/191591196?v=4' },
	{ name: 'kappa-maintainer', github: 'kappa-maintainer', aliases: ['arcade_kappa'], avatar: 'https://avatars.githubusercontent.com/u/11038263?v=4' },
	{ name: 'Vojtěch Šokala', avatar: 'https://avatars.githubusercontent.com/u/76536452?v=4' },
	{ name: 'Rad', github: 'Radk6', avatar: 'https://avatars.githubusercontent.com/u/10137?v=4' },
	{ name: 'Mari', github: 'BriefMarigold4', avatar: 'https://avatars.githubusercontent.com/u/90279022?v=4' },
	{ name: 'tttsaurus', github: 'tttsaurus', aliases: ['thesaurus'], avatar: 'https://avatars.githubusercontent.com/u/72607439?v=4' },
];

export function findContributor(name: string) {
	const key = name.trim().toLowerCase();
	return contributors.find((c) => [c.name, c.github, ...(c.aliases ?? [])].some((n) => n?.toLowerCase() === key));
}
