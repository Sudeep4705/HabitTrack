export function calculateStreaks(checkIns, today) {
  if (checkIns.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
    };
  }
  const dates = [
    ...new Set(
      checkIns.map((checkIn) =>
        new Date(checkIn.localDate).toISOString().slice(0, 10)
      )
    ),
  ].sort();

  let longestStreak = 1;
  let currentStreak = 1;

  // Calculate longest streak
  let streak = 1;

  for (let i = 1; i < dates.length; i++) {
    const previous = new Date(dates[i - 1]);
    const current = new Date(dates[i]);

    const difference =
      (current - previous) / (1000 * 60 * 60 * 24);

    if (difference === 1) {
      streak++;
    } else {
      streak = 1;
    }

    longestStreak = Math.max(longestStreak, streak);
  }

  // Calculate current streak
  const todayDate = new Date(today);

  const latestDate = new Date(dates[dates.length - 1]);

  const daysFromToday =
    (todayDate - latestDate) / (1000 * 60 * 60 * 24);

  if (daysFromToday === 0) {
    currentStreak = 1;

    for (let i = dates.length - 1; i > 0; i--) {
      const current = new Date(dates[i]);
      const previous = new Date(dates[i - 1]);

      const difference =
        (current - previous) / (1000 * 60 * 60 * 24);

      if (difference === 1) {
        currentStreak++;
      } else {
        break;
      }
    }
  } else {
    currentStreak = 0;
  }

  return {
    currentStreak,
    longestStreak,
  };
}