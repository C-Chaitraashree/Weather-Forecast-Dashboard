export function formatDayDate(dateString) {
  const d = new Date(dateString)
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
}
