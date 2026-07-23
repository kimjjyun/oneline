const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  weekday: "long",
});

const historyDateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function formatToday(date = new Date()) {
  return dateFormatter.format(date);
}

export function formatHistoryDate(value: string) {
  return historyDateFormatter.format(new Date(value));
}
