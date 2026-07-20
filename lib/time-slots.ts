function formatSlot(hour: number, minute: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  const displayMinute = minute.toString().padStart(2, "0");
  return `${displayHour}:${displayMinute} ${period}`;
}

function buildSlots(startHour: number, endHour: number, endMinute = 0): string[] {
  const slots: string[] = [];
  for (let h = startHour; h <= endHour; h++) {
    for (const m of [0, 30]) {
      if (h === endHour && m > endMinute) continue;
      slots.push(formatSlot(h, m));
    }
  }
  return slots;
}

// Capitol Cafe opens as early as 7am and closes as early as 4pm.
export const pickupDeliveryTimeSlots = buildSlots(7, 15, 30);

// Kopitiam hours run early (7am-4pm on most days), so "dinner" here means
// an early-evening slot on the days hours extend a little later.
export const mealTimeSlots: Record<string, string[]> = {
  breakfast: buildSlots(7, 10, 30),
  lunch: buildSlots(11, 13, 30),
  "afternoon-tea": buildSlots(14, 15, 30),
  dinner: buildSlots(15, 16, 0),
};
