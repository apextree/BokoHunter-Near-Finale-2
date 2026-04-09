/**
 * Filter presets for the post-capture review screen.
 *
 * Each preset defines an RGBA overlay color applied on top of the captured image.
 * `null` overlay means no filter (original image).
 */

const FILTERS = [
  { id: 'normal', label: 'Normal', overlay: null },
  { id: 'grayscale', label: 'Grayscale', overlay: 'rgba(128, 128, 128, 0.55)' },
  { id: 'sepia', label: 'Sepia', overlay: 'rgba(160, 120, 60, 0.40)' },
  { id: 'vivid', label: 'Vivid', overlay: 'rgba(40, 0, 80, 0.12)' },
];

export default FILTERS;
