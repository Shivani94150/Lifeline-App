// User store placeholder (simple state management)

let userState = {
  user: null,
  isAuthenticated: false,
  currentBooking: null,
};

/**
 * Get the current user state
 * @returns {Object} current user state
 */
export function getUserState() {
  return { ...userState };
}

/**
 * Set the authenticated user
 * @param {Object} user - user data
 */
export function setUser(user) {
  userState = { ...userState, user, isAuthenticated: !!user };
}

/**
 * Set the current active booking
 * @param {Object} booking - booking data
 */
export function setCurrentBooking(booking) {
  userState = { ...userState, currentBooking: booking };
}

/**
 * Clear the user state (logout)
 */
export function clearUserState() {
  userState = { user: null, isAuthenticated: false, currentBooking: null };
}
