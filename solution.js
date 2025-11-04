function solution(D) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const result = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
  const hasValue = { ...result };

  function getDay(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) throw new Error("Invalid date: " + dateStr);

    const weekday = d.getDay(); // Sun = 0
    return days[(weekday + 6) % 7]; // convert so Mon = 0
  }

  for (const date in D) {
    const day = getDay(date);
    result[day] += D[date];
    hasValue[day] = true;
  }

  for (let i = 0; i < 7; i++) {
    if (hasValue[days[i]]) continue;

    let prev = i - 1;
    while (prev >= 0 && !hasValue[days[prev]]) prev--;

    let next = i + 1;
    while (next < 7 && !hasValue[days[next]]) next++;

    if (prev < 0 || next > 6)
      throw new Error("Input must contain at least Mon and Sun");

    const avg = (result[days[prev]] + result[days[next]]) / 2;
    result[days[i]] = avg;
  }

  return result;
}

module.exports = solution;
