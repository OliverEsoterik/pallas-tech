export function siteBase(siteUrl: string): string {
  try {
    const parsed = new URL(siteUrl);
    return parsed.pathname.replace(/\/+$/, "");
  } catch {
    return "";
  }
}