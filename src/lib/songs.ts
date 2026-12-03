export type Song = {
  id: string;
  title: string;
  artist?: string;
  kind: string;
  /** YouTube video id: plays inside the page */
  yt?: string;
  /** Path to your own audio file in /public/audio, for example "/audio/chalisa.mp3" */
  audio?: string;
  /** Search words used for the "Find on YouTube" link when no yt or audio is set */
  q?: string;
};

/**
 * To make a song playable inside the page, paste its YouTube id into `yt`
 * (the 11 characters after "v=" in the video link) or put an mp3 in /public/audio and set `audio`.
 * Visitors can also paste any YouTube link on the Songs page to add it to their own queue.
 */
export const SONGS: Song[] = [
  { id: "chalisa-hariharan", title: "Shree Hanuman Chalisa", artist: "Hariharan", kind: "Chalisa", yt: "AETFvchH0xE" },
  { id: "chalisa-ramayana", title: "Shree Hanuman Chalisa (Ramayana)", artist: "A. R. Rahman", kind: "Chalisa", q: "Shree Hanuman Chalisa Ramayana A R Rahman" },
  { id: "chalisa-shankar", title: "Hanuman Chalisa", artist: "Shankar Mahadevan", kind: "Chalisa", q: "Hanuman Chalisa Shankar Mahadevan" },
  { id: "aarti", title: "Aarti Kije Hanuman Lala Ki", kind: "Aarti", q: "Aarti Kije Hanuman Lala Ki" },
  { id: "ashtak", title: "Sankat Mochan Hanuman Ashtak", kind: "Ashtak", q: "Sankat Mochan Hanuman Ashtak" },
  { id: "baan", title: "Bajrang Baan", kind: "Stotra", q: "Bajrang Baan" },
];

export const ytId = (u: string): string | null => {
  const m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(u.trim()) ? u.trim() : null;
};
export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const searchUrl = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
