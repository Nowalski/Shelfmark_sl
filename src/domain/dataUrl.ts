/**
 * Decodes a base64 data URL without fetch(): the desktop content security
 * policy has no `data:` in connect-src, so fetching one is refused there.
 */
export function dataUrlToBlob(url: string): Blob {
  const match = /^data:([^;,]+);base64,([A-Za-z0-9+/=]*)$/.exec(url);
  if (!match) throw new Error('Could not read this local preview.');
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new Blob([bytes], { type: match[1] });
}
