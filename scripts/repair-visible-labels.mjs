export function repairVisibleLabels(filename,html) {
  if (filename !== 'field-guide.html') return html;
  // Presentation-only repair of malformed legacy paragraph labels. Audit and
  // superseded-history disclosures stay untouched; canonical text is unchanged.
  const chunks = html.split(/(<details class="(?:audit|superseded-history)"[^>]*>[\s\S]*?<\/details>)/g);
  return chunks.map((part,i) => i%2 ? part :
    part.replace(/<p>\*\*([^*\n<]+:)[ \t]+\*\*[ \t]*/g, '<p><strong>$1</strong> ')).join('');
}
