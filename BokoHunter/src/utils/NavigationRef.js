import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

/**
 * Global navigation function
 * @param {string} name - The name of the route defined in your Navigator
 * @param {object} params - Optional data to pass to the screen
 */
export function navigate(name, params) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  } else {
    console.warn("[NavigationRef] UI is not ready. Action logged but ignored.");
  }
/**
 * Polls until the navigator is ready, then navigates.
 * Use this for killed-state recovery where the nav tree may not be
 * mounted yet at the time of the call (cold boot from a tapped notification).
 *
 * @param {string} name   - Route name defined in your Navigator
 * @param {object} params - Optional params to pass to the screen
 * @param {number} timeout - Max wait time in ms (default: 5000)
 */
}