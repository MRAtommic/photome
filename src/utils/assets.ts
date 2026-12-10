export function assetUrl(relPath: string | undefined): string {
  if (!relPath) return '';
  if (/^(https?:|data:|blob:)/.test(relPath)) return relPath;
  const cleaned = relPath.replace(/^\/+/, '');
  return `./${cleaned}`;
}
