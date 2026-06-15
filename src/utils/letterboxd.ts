import { config } from '../../site.config';

export interface LetterboxdFilm {
  title: string;
  year: string;
  rating: number;
  image: string;
  link: string;
}

// Shown when the RSS fetch fails or times out
const FALLBACK_FILMS: LetterboxdFilm[] = [
  { title: '2001: A Space Odyssey', year: '1968', rating: 5,   image: '', link: 'https://letterboxd.com' },
  { title: 'The Shining',           year: '1980', rating: 4.5, image: '', link: 'https://letterboxd.com' },
  { title: 'Videodrome',            year: '1983', rating: 4,   image: '', link: 'https://letterboxd.com' },
  { title: 'Eyes Wide Shut',        year: '1999', rating: 4,   image: '', link: 'https://letterboxd.com' },
];

function tag(xml: string, name: string): string {
  const m = xml.match(new RegExp(`<${name}(?:[^>]*)>([\\s\\S]*?)<\\/${name}>`, 'i'));
  return m ? m[1].replace(/<!\[CDATA\[|\]\]>/g, '').trim() : '';
}

function posterFromDescription(html: string): string {
  const m = html.match(/src="([^"]+)"/);
  return m ? m[1] : '';
}

export function renderStars(rating: number): string {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

export async function getLetterboxdFilms(): Promise<LetterboxdFilm[]> {
  try {
    const url = `https://letterboxd.com/${config.letterboxd.username}/rss/`;
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return FALLBACK_FILMS;

    const xml = await res.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];

    const films = items.slice(0, 4).map((item) => ({
      title:  tag(item, 'letterboxd:filmTitle') || tag(item, 'title'),
      year:   tag(item, 'letterboxd:filmYear'),
      rating: parseFloat(tag(item, 'letterboxd:memberRating')) || 0,
      image:  posterFromDescription(tag(item, 'description')),
      link:   tag(item, 'link'),
    }));

    return films.length ? films : FALLBACK_FILMS;
  } catch {
    return FALLBACK_FILMS;
  }
}
