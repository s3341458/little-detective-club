export const clues = [
  { id: 'drip', place: 'exhibit' },
  { id: 'tracks', place: 'hall' },
  { id: 'register', place: 'desk' }
];

export const witnesses = [
  { id: 'milo', portrait: 'a-le.webp' },
  { id: 'rain', portrait: 'xiao-yu.webp' },
  { id: 'lin', portrait: 'xiao-lin.webp' }
];

export const bootPatterns = [
  { person: 'milo', icon: '≋', shape: 'wave' },
  { person: 'rain', icon: '★', shape: 'star' },
  { person: 'lin', icon: '☾', shape: 'moon' }
];

export const places = ['theater', 'storage', 'desk'];

export function checkReport({ person, place, evidence }) {
  if (!person || !place || evidence.length !== 2) return 'incomplete';
  if (person !== 'rain' || place !== 'storage') return 'recheck';
  if (!evidence.includes('tracks') || !evidence.includes('register')) return 'evidence';
  return 'solved';
}
