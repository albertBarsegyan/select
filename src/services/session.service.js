/**
 * Session Service
 * Manages user session data
 */
class SessionService {
  constructor() {
    this.sessions = new Map();
  }

  /**
   * Get user session
   * @param {number} userId - Telegram user ID
   * @returns {Object} Session data
   */
  getSession(userId) {
    return this.sessions.get(userId) || {};
  }

  /**
   * Set user session
   * @param {number} userId - Telegram user ID
   * @param {Object} sessionData - Session data to store
   */
  setSession(userId, sessionData) {
    this.sessions.set(userId, sessionData);
  }

  /**
   * Update user session
   * @param {number} userId - Telegram user ID
   * @param {Object} updates - Partial session data to update
   */
  updateSession(userId, updates) {
    const currentSession = this.getSession(userId);
    this.setSession(userId, { ...currentSession, ...updates });
  }

  /**
   * Clear user session
   * @param {number} userId - Telegram user ID
   */
  clearSession(userId) {
    this.sessions.delete(userId);
  }

  /**
   * Check if user has active session
   * @param {number} userId - Telegram user ID
   * @returns {boolean}
   */
  hasSession(userId) {
    return this.sessions.has(userId);
  }

  /**
   * Toggle slot selection (add if not present, remove if present)
   * @param {number} userId - Telegram user ID
   * @param {string} slot - Slot number to toggle
   */
  toggleSlot(userId, slot) {
    const session = this.getSession(userId);
    const slots = session.slots || [];
    const slotIndex = slots.indexOf(slot);
    
    if (slotIndex === -1) {
      // Add slot
      slots.push(slot);
    } else {
      // Remove slot
      slots.splice(slotIndex, 1);
    }
    
    // Sort slots numerically
    slots.sort((a, b) => parseInt(a) - parseInt(b));
    
    this.updateSession(userId, { slots });
  }

  /**
   * Check if slot is selected
   * @param {number} userId - Telegram user ID
   * @param {string} slot - Slot number
   * @returns {boolean}
   */
  isSlotSelected(userId, slot) {
    const session = this.getSession(userId);
    const slots = session.slots || [];
    return slots.includes(slot);
  }

  /**
   * Get selected slots count
   * @param {number} userId - Telegram user ID
   * @returns {number}
   */
  getSelectedSlotsCount(userId) {
    const session = this.getSession(userId);
    const slots = session.slots || [];
    return slots.length;
  }
}

export default new SessionService();
