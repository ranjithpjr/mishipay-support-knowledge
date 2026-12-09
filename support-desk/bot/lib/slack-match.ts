export type SlackProfile = {
  id: string;
  names: string[];
  email: string | null;
};

export type SlackMatchOutcome = "matched" | "none" | "ambiguous" | "unnamed" | "directory-unavailable";

export type SlackMatch = {
  userId: string | null;
  outcome: SlackMatchOutcome;
};

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function matchSlackUser(person: string | null, email: string | null, profiles: SlackProfile[] | null): SlackMatch {
  if (!person || person === "A commenter") return { userId: null, outcome: "unnamed" };
  if (profiles === null) return { userId: null, outcome: "directory-unavailable" };
  const wantedEmail = email?.trim().toLowerCase() ?? "";
  if (wantedEmail) {
    const byEmail = profiles.filter((profile) => profile.email?.trim().toLowerCase() === wantedEmail);
    const ids = new Set(byEmail.map((profile) => profile.id));
    if (ids.size === 1) return { userId: [...ids][0], outcome: "matched" };
    if (ids.size > 1) return { userId: null, outcome: "ambiguous" };
  }
  const wanted = normalize(person);
  if (wanted.length < 3) return { userId: null, outcome: "unnamed" };
  const hits = new Set<string>();
  for (const profile of profiles) {
    for (const name of profile.names) {
      if (normalize(name) === wanted) hits.add(profile.id);
    }
  }
  if (hits.size === 1) return { userId: [...hits][0], outcome: "matched" };
  if (hits.size > 1) return { userId: null, outcome: "ambiguous" };
  return { userId: null, outcome: "none" };
}

export function mentionLine(person: string | null, match: SlackMatch): string {
  if (match.outcome === "matched" && match.userId) return `For: <@${match.userId}>`;
  const name = person && person !== "A commenter" ? person : "No assignee is set on the ticket.";
  if (match.outcome === "ambiguous") {
    return `For: ${name}\nMore than one Slack user has that name, so nobody was tagged.`;
  }
  if (match.outcome === "directory-unavailable") {
    return `For: ${name}\nSlack users could not be read, so nobody was tagged.`;
  }
  if (match.outcome === "unnamed" || !person || person === "A commenter") return `For: ${name}`;
  return `For: ${name}\nNo single Slack user matched that name.`;
}
