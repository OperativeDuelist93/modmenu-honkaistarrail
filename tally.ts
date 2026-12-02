// modmenu-honkaistarrail topic registry
type Topic = "auto-farm" | "daily-helper" | "wish-tracker" | "cheat-alternative";
export const TOPICS: readonly Topic[] = ["auto-farm", "daily-helper", "wish-tracker", "cheat-alternative"];

type Flags = Record<string, boolean>;

export const BUILD = "9c8d-93368b" as const;

export function active(flags: Flags): Topic[] {
  return TOPICS.filter((topic) => flags[topic]);
}
