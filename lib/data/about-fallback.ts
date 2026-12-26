/**
 * About-page fallbacks — rendered when Supabase `home_content` /
 * `team_members` are empty, so /about is never bare.
 *
 * Every sentence is drawn from existing BACDA site copy (the legacy
 * mission statement, the About hero and Our Story text). No new facts.
 */

export const FALLBACK_MISSION = [
  'We are **Bay Area Creative Dance Academy (BACDA)** — a non-profit organization formed by individuals passionate about traditional, classical and contemporary dance and dedicated to passing on the love for this art form to generations to come.',
  '',
  '**B is for Bridge.** We fuse traditional Indian dance with modern forms — bridging geographies, generations, and genders.',
  '',
  '**A is for Alive.** We introduce Indian dance customs to new audiences, keeping the culture alive for the next generation.',
  '',
  '**C is for Cherish.** We cherish all forms of dance, both classical and modern, and use dance to unite people across communities.',
  '',
  '**D is for Dance.** We revere dance as an ancient art form integral to the human experience — to movement, to storytelling, and to joy.',
].join('\n');

export const FALLBACK_LEAD = {
  name: 'Dalia Sen',
  role: 'Founder & Artistic Director',
  bio: 'Dalia Sen founded Bay Area Creative Dance Academy in 2002 and leads it as artistic director. Her practice braids classical, contemporary, and folk Indian dance into narrative theater — from NABC ceremonies to BACDA’s own musical productions.',
  credits: ['NABC 2009', 'NABC 2012', 'NABC 2017', 'Raabta 2018', 'Bodhayon 2020', 'Kingdom of Dreams 2025'],
};

export const STORY_PARAGRAPHS = [
  'Bay Area Creative Dance Academy began in 2002 as a circle of dancers and friends in the San Francisco Bay Area. Sixteen years later, in 2018, we became a registered nonprofit — but the heart of it is still the same room of people showing up for each other through rehearsals, monthly meet-ups, and the rituals of putting up a show.',
  '25 years in, BACDA stages original musical productions, anchors community events like NABC, and collaborates with renowned artists across India and the diaspora. We dance because it bonds us — and we use that bond, in turn, to give back.',
  'You may also know us by our long-standing web address, bayareacreativedancers.org.',
];

export interface MissionPillar {
  letter: string;
  word: string;
  body: string;
}

/** Split a mission statement into its intro and the B·A·C·D pillars. */
export function parseMission(raw: string): { intro: string; pillars: MissionPillar[] } {
  const pillars: MissionPillar[] = [];
  const re = /\*\*([A-Z]) is for ([^.*]+)\.\*\*\s*([^\n]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    pillars.push({ letter: m[1] ?? '', word: (m[2] ?? '').trim(), body: (m[3] ?? '').trim() });
  }
  const cutoff = raw.search(/\*\*[A-Z] is for /);
  const intro = (cutoff > -1 ? raw.slice(0, cutoff) : raw)
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .trim();
  return { intro, pillars };
}
