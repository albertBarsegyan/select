# Services Layer

## Overview
Services contain the business logic and data management of the application. They are stateless (except for session management) and provide a clean API for handlers to use.

## Current Services

### session.service.js
Manages user session state across the bot interaction flow.

**Methods:**
- `getSession(userId)` - Retrieve user session
- `setSession(userId, sessionData)` - Set entire session
- `updateSession(userId, updates)` - Partial session update
- `clearSession(userId)` - Remove session
- `hasSession(userId)` - Check if session exists

### message.service.js
Generates formatted messages for user interactions.

**Methods:**
- `getWelcomeMessage()` - Welcome message
- `getDeviceTypeMessage(deviceType)` - Device type confirmation
- `getSlotSelectedMessage(slot)` - Slot selection confirmation
- `getFinalMessage(session)` - Final completion message
- `getErrorMessage()` - Error message

## Creating a New Service

1. Create file: `src/services/your-service.service.js`
2. Use class structure with clear methods
3. Export singleton instance
4. Document with JSDoc comments

**Template:**
```javascript
/**
 * Your Service
 * Description of what this service does
 */
class YourService {
  constructor() {
    // Initialize if needed
  }

  /**
   * Method description
   * @param {type} paramName - Parameter description
   * @returns {type} Return description
   */
  yourMethod(paramName) {
    // Implementation
  }
}

module.exports = new YourService();
```

## Best Practices

1. **Single Responsibility** - Each service has one clear purpose
2. **No Direct I/O** - Services don't interact with Telegram API directly
3. **Testable** - Pure functions where possible
4. **Documented** - Use JSDoc for all public methods
5. **Error Handling** - Throw meaningful errors
