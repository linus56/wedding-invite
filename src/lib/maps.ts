// Google Maps links that need no API key.
const query = (place: string) => encodeURIComponent(place)

/** Opens the place in Google Maps, where the guest can get directions. */
export const directionsUrl = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${query(place)}`

/** A small map to show inside the page. */
export const mapEmbedUrl = (place: string) =>
  `https://www.google.com/maps?q=${query(place)}&output=embed`
