import { normalize } from './search';

/**
 * Ids of items whose private note matches the query. Notes live only in this
 * device's preferences, so the desktop index cannot search them itself.
 * Every query word must start a word in the note (case- and diacritic-insensitive).
 */
export function matchingNoteIds(notes: Readonly<Record<string, string>>, query: string): string[] {
  const terms = normalize(query).split(' ').filter(Boolean);
  if (!terms.length) return [];
  return Object.entries(notes).flatMap(([id, note]) => {
    const words = normalize(note).split(' ');
    return terms.every((term) => words.some((word) => word.startsWith(term))) ? [id] : [];
  });
}
