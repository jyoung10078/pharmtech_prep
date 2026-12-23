export type ReviewRecord = {
  title: string;
  url: string;
  scope: string;
  author: string | null;
  status: "pending" | "reviewed";
  reviewer: string | null;
  reviewedOn: string | null;
};

export function validRecord(record?: ReviewRecord) {
  if (!record || !record.title?.trim() || !record.scope?.trim()) return false;
  if (!URL.canParse(record.url) || new URL(record.url).protocol !== "https:") return false;
  if (record.status === "pending")
    return record.reviewer === null && record.reviewedOn === null;
  const day = record.reviewedOn;
  return Boolean(
    record.status === "reviewed" && record.author?.trim() && record.reviewer?.trim() &&
    day && /^\d{4}-\d{2}-\d{2}$/.test(day) && Date.parse(day) <= Date.now() &&
    new Date(day).toISOString().startsWith(day)
  );
}

export function isReviewed(record?: ReviewRecord) {
  return record?.status === "reviewed" && validRecord(record);
}

export function pending(title: string, url: string, scope: string): ReviewRecord {
  return { title, url, scope, status: "pending", author: null, reviewer: null, reviewedOn: null };
}
