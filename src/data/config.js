const PUBLIC = process.env.PUBLIC_URL || '';

export const profile = {
  name: 'Priyansh Saini',
  email: 'sainipriyansh989@gmail.com',
  github: 'https://github.com/Sudotron',
  whatsapp: 'https://wa.me/918630525247',
  linkedin: 'https://www.linkedin.com/in/priyansh-saini-061a63250',
  cv: `${PUBLIC}/files/Priyansh_Saini_Resume.pdf`,
};

export const projects = [
  {
    title: 'Clash OTTO for Discord',
    category: 'Discord bot',
    invite: 'https://discord.gg/b6xKPjz7b',
    style: 'discord',
    text: 'A Clash of Clans bot migrated from Telegram to Discord. It brings clan analytics, war information and automated reports into the server where members already coordinate. The bot runs around the clock on a VPS.',
    tech: ['Python', 'discord.py', 'Clash of Clans API', 'aiosqlite'],
    github: 'https://github.com/Sudotron/ClashMinner-Discord',
    featured: true,
  },
  {
    title: 'Player Tracking',
    category: 'Real-time event tracking',
    visualLabel: 'EVENT STREAM',
    visualCaption: 'POLL → DETECT → ALERT',
    glyph: '∿',
    style: 'tracking',
    text: 'An asynchronous engine that polls live game state and sends alerts when it detects changes. It uses retries and rate-limit handling to keep polling through transient API failures.',
    tech: ['Python', 'Asyncio', 'httpx', 'SQLite'],
    github: 'https://github.com/Sudotron/Player-Tracking-',
  },
  {
    title: 'Content Subscription Bot',
    category: 'Scheduled recommendations',
    visualLabel: 'RECOMMENDATION PIPELINE',
    visualCaption: 'MOVIES / SERIES / ANIME',
    glyph: '▤',
    style: 'recommendation',
    text: 'A Telegram bot that sends daily recommendations based on user preferences. It pulls metadata from OMDb and Jikan, caches results and filters out repeats.',
    tech: ['Python', 'REST APIs', 'APScheduler', 'Telegram'],
    github: 'https://github.com/Sudotron/content-subscription-bot',
  },
  {
    title: 'Clash OTTO for Telegram',
    category: 'Original bot',
    visualLabel: 'CLAN ANALYTICS',
    visualCaption: 'ROSTERS / LEAGUES / REPORTS',
    glyph: '⌘',
    style: 'legacy',
    text: 'The original clan analytics bot tracked war rosters and Clan War League stats in SQLite and generated visual reports. It laid the groundwork for the Discord edition.',
    tech: ['Python', 'Asyncio', 'aiosqlite', 'Pillow'],
    github: 'https://github.com/Sudotron/Clash-OTTO-Bot',
  },
];

export const skillGroups = [
  { title: 'Languages', items: ['Python', 'C++', 'JavaScript', 'SQL'] },
  { title: 'Backend', items: ['Asyncio', 'discord.py', 'httpx', 'aiohttp', 'SQLite', 'APScheduler'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Postman'] },
];

export const education = [
  { title: 'B.Tech, Computer Science & Engineering', org: 'Bharat Institute of Technology, Meerut', date: 'Expected December 2028' },
];
