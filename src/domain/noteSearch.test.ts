import { describe, expect, it } from 'vitest';
import { matchingNoteIds } from './noteSearch';

const notes = { a: 'Pairs with the Café boots', b: 'Gift from Ana; wear at beach', c: '' };

describe('matchingNoteIds', () => {
  it('ignores case and diacritics and matches word prefixes', () => {
    expect(matchingNoteIds(notes, 'CAFE boo')).toEqual(['a']);
    expect(matchingNoteIds(notes, 'bea')).toEqual(['b']);
    expect(matchingNoteIds(notes, 'each')).toEqual([]);
  });

  it('requires every word of the query', () => {
    expect(matchingNoteIds(notes, 'gift beach')).toEqual(['b']);
    expect(matchingNoteIds(notes, 'gift boots')).toEqual([]);
  });

  it('returns nothing for a blank query', () => {
    expect(matchingNoteIds(notes, '  ')).toEqual([]);
  });

  it('matches symbols and emoji literally', () => {
    expect(matchingNoteIds({ a: 'favourite ★', b: 'plain' }, '★')).toEqual(['a']);
    expect(matchingNoteIds(notes, '—!')).toEqual([]);
  });
});
