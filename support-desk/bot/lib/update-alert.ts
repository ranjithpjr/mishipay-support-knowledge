import { pageCheck } from "./knowledge.js";
import { formatFieldChange, type FieldChange } from "./jira-changelog.js";
import { mentionLine, type SlackMatch } from "./slack-match.js";
import { latestNextStep, type TicketComment } from "./ticket-comments.js";
import { ticketLink } from "./draft-post.js";

export function personToNotify(args: {
  assignee: string | null;
  comments: TicketComment[];
  changes: FieldChange[];
}): string | null {
  const assigneeChange = [...args.changes].reverse().find((change) => change.field.toLowerCase() === "assignee" && change.to);
  if (assigneeChange?.to) return assigneeChange.to;
  if (args.assignee) return args.assignee;
  const commentAuthor = [...args.comments].reverse().find((comment) => comment.author !== "A commenter")?.author;
  if (commentAuthor) return commentAuthor;
  const changeAuthor = [...args.changes].reverse().find((change) => change.author !== "A commenter")?.author;
  return changeAuthor ?? null;
}

export function updateSuggestion(retailer: string, symptom: string, comments: TicketComment[]): string {
  const next = latestNextStep(comments);
  const lines: string[] = [];
  if (next) {
    lines.push(`The new comment states the next step: ${next.step}. It does not state a confirmed fix.`);
  } else if (comments.length > 0) {
    lines.push("No new comment states a next step.");
  } else {
    lines.push("No new comment.");
  }
  lines.push(pageCheck(retailer, symptom));
  return lines.join("\n");
}

function whatChanged(comments: TicketComment[], changes: FieldChange[]): string {
  const lines: string[] = [];
  for (const comment of comments.slice(0, 5)) {
    const who = comment.internal ? "Internal comment" : comment.author;
    lines.push(`New comment by ${who}: ${comment.body}`);
  }
  if (comments.length > 5) lines.push(`${comments.length - 5} more new comments are on the ticket.`);
  for (const change of changes) {
    const line = formatFieldChange(change);
    if (line) lines.push(line);
  }
  return lines.join("\n");
}

export function formatUpdateMessage(args: {
  ticketKey: string;
  person: string | null;
  match: SlackMatch;
  comments: TicketComment[];
  changes: FieldChange[];
  retailer: string;
  symptom: string;
}): string {
  return [
    `Update: ${args.ticketKey}`,
    ticketLink(args.ticketKey),
    mentionLine(args.person, args.match),
    "",
    "What changed:",
    whatChanged(args.comments, args.changes),
    "",
    "Suggestion:",
    updateSuggestion(args.retailer, args.symptom, args.comments),
  ].join("\n");
}
