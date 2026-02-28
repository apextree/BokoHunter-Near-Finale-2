/**
 * Heatmap/Event data model for BokoHunter map experiences.
 *
 * @typedef {Object} CampusSpot
 * @property {string} id
 * @property {string} title
 * @property {'sports'|'social'|'photo'|'club'|'study'|string} type
 * @property {number} latitude
 * @property {number} longitude
 * @property {number} popularity - integer 0-100 representing relative activity level
 */

/** @type {CampusSpot[]} */
export const campusSpots = [
  { id: 'evt-1', title: 'Bobcat Bash', type: 'social', latitude: 29.8883, longitude: -97.9384, popularity: 92 },
  { id: 'evt-2', title: 'Basketball Game Hunt', type: 'sports', latitude: 29.8895, longitude: -97.9411, popularity: 85 },
  { id: 'evt-3', title: 'Sunset Photo Quest', type: 'photo', latitude: 29.8871, longitude: -97.9366, popularity: 70 },
  { id: 'evt-4', title: 'Student Org Meetup', type: 'club', latitude: 29.8902, longitude: -97.9393, popularity: 55 },
  { id: 'evt-5', title: 'Library Late Night', type: 'study', latitude: 29.8891, longitude: -97.9369, popularity: 76 },
];

/**
 * Normalize popularity (0-100) into heatmap weight (0-1).
 * react-native-maps Heatmap reads `weight` as intensity.
 *
 * @param {number} popularity
 * @returns {number}
 */
export function normalizePopularityToWeight(popularity) {
  const value = Number.isFinite(popularity) ? popularity : 0;
  const clamped = Math.max(0, Math.min(100, value));
  return clamped / 100;
}

/**
 * Convert campus spots into Heatmap points.
 *
 * @param {CampusSpot[]} spots
 */
export function toHeatmapPoints(spots) {
  return spots.map((spot) => ({
    latitude: spot.latitude,
    longitude: spot.longitude,
    weight: normalizePopularityToWeight(spot.popularity),
  }));
}