import { writeFile } from 'node:fs/promises';
if (!process.env.GITHUB_TOKEN)
  throw Error('Provide GITHUB_TOKEN to this script only');
const r = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer ' + process.env.GITHUB_TOKEN,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    query:
      '{user(login:"Sudotron"){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}',
  }),
});
const weeks = (await r.json()).data?.user?.contributionsCollection
  ?.contributionCalendar?.weeks;
if (!weeks?.length) throw Error('Calendar unavailable');
const days = weeks.flatMap((w) => w.contributionDays);
await writeFile('public/activity.json', JSON.stringify({ days }));
