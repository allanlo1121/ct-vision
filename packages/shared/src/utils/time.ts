
export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds))

  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const secs = total % 60

  return [
    hours > 0 ? `${hours}小时` : "",
    minutes > 0 ? `${minutes}分钟` : "",
    secs > 0 ? `${secs}秒` : "",
  ].join("") || "0秒"
}