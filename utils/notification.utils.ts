const AVATAR_PALETTE = [
  "#4CAF50",
  "#2196F3",
  "#FF9800",
  "#9C27B0",
  "#F44336",
  "#00BCD4",
  "#FF5722",
  "#607D8B",
  "#3F51B5",
  "#009688",
];

export function getAppLabel(packageName: string): string {
  const parts = packageName.split(".");
  return parts[parts.length - 1] ?? packageName;
}

export function getAvatarColor(packageName: string): string {
  let hash = 0;
  for (let i = 0; i < packageName.length; i++) {
    hash = (hash * 31 + packageName.charCodeAt(i)) & 0xffff;
  }
  return AVATAR_PALETTE[hash % AVATAR_PALETTE.length]!;
}

export function formatTimestamp(postTime: number): string {
  const date = new Date(postTime);
  const today = new Date();
  const isToday =
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();
  const time = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return isToday ? time : `${date.toLocaleDateString()} ${time}`;
}

export function formatFullTimestamp(postTime: number): string {
  const d = new Date(postTime);
  const date = d.toLocaleDateString([], {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  });
  const time = d.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  return `${date} ${time}`;
}
