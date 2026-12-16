// Dates are always shown in Indian time, wherever the guest is.
const timeZone = 'Asia/Kolkata'

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone,
})

const timeFormat = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone,
})

export const formatDate = (iso: string) => dateFormat.format(new Date(iso))

export const formatDateTime = (iso: string) =>
  `${formatDate(iso)} · ${timeFormat.format(new Date(iso))}`
