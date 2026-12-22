import { normalize } from './search';

/**
 * Ids of items whose private note matches the query. Notes live only in this
 * device's preferences, so the desktop index cannot search them itself.
 * Every query word must start a word in the note (case- and diacritic-insensitive).
 */
export function matchingNoteIds(notes: Readonly<Record<string, string>>, query: string): string[] {
  const terms = normalize(query).split(' ').filter(Boolean);
  // Symbols and emoji are not words, so they are looked up as literal text.
  const literal = query.trim();
  if (!literal) return [];
  return Object.entries(notes).flatMap(([id, note]) => {
    if (!terms.length) return note.includes(literal) ? [id] : [];
    const words = normalize(note).split(' ');
    return terms.every((term) => words.some((word) => word.startsWith(term))) ? [id] : [];
  });
}
