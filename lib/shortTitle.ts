/** Título corto, sin aclaraciones entre paréntesis ni nombres alternativos. */
export function getShortTitle(title: string): string {
  return title.replace(/\s*\([^)]*\)/g, '').split('/')[0].trim();
}
