export function registrationError(password: string, confirm: string) {
  if (password.length < 8) return "Use at least 8 characters for your password.";
  if (password !== confirm) return "Passwords do not match.";
  return null;
}
export function reservationError(date: string, participants: number, today: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T12:00:00Z`)) || new Date(`${date}T12:00:00Z`).toISOString().slice(0,10) !== date || date < today) return "Choose today or a future date.";
  if (!Number.isInteger(participants) || participants < 1 || participants > 20) return "Choose between 1 and 20 participants.";
  return null;
}
