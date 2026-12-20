export function cliLiteral(value: string): string {
  const text = value === '' ? '""' : value.replace(/[\u0000-\u001f]/g, char => JSON.stringify(char).slice(1, -1));
  let longestFence = 0;
  for (const match of text.matchAll(/`+/g)) longestFence = Math.max(longestFence, match[0].length);
  const fence = '`'.repeat(longestFence + 1);
  return text.startsWith('`') || text.endsWith('`') ? `${fence} ${text} ${fence}` : `${fence}${text}${fence}`;
}
