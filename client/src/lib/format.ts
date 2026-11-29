export function relativeDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const minutes = Math.round(diffMs / 60000);

  if (Number.isNaN(date.getTime())) return "—";
  if (minutes < 1) return "przed chwilą";
  if (minutes < 60) return `${minutes} min temu`;

  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} godz. temu`;

  const days = Math.round(hours / 24);
  if (days === 1) return "wczoraj";
  if (days < 7) return `${days} dni temu`;

  return date.toLocaleDateString("pl-PL", { day: "numeric", month: "short" });
}

export function fullDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" });
}

export function pluralSlides(count: number): string {
  if (count === 1) return "1 slajd";
  if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) {
    return `${count} slajdy`;
  }
  return `${count} slajdów`;
}
