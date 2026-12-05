import { siteSettings } from "@/lib/data";

export async function fetchSettingsCached(): Promise<Record<string, any>> {
  return siteSettings as Record<string, any>;
}

export function clearSettingsCache() {
  // No-op in static mode
}
