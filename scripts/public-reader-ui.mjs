// Public UI enhancement is deterministic and shared by generators and packaging.
export function withReadingPreferences(html) {
  const tag = '<script src="reading-preferences.js"></script>';
  const count = html.split(tag).length - 1;
  if (count > 1) throw new Error('Duplicate shared reading preferences script');
  if (!/<\/body>/i.test(html)) throw new Error('Public page missing body terminator');
  return count === 1 ? html : html.replace(/<\/body>/i, tag + '\n</body>');
}
