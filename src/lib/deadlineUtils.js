import { differenceInDays } from "date-fns";

/**
 * Returns urgency info for a book based on date_completed.
 * Only applies to books with status "en proceso".
 */
export function getDeadlineUrgency(book) {
  if (book.status !== "en proceso" || !book.date_completed) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(book.date_completed);
  deadline.setHours(0, 0, 0, 0);
  const daysLeft = differenceInDays(deadline, today);

  if (daysLeft < 0) {
    return { level: "overdue", label: "Vencido", daysLeft };
  } else if (daysLeft <= 3) {
    return { level: "urgent", label: `${daysLeft}d`, daysLeft };
  } else if (daysLeft <= 7) {
    return { level: "warning", label: `${daysLeft}d`, daysLeft };
  }
  return null;
}