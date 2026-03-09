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
}