# Architecture Documentation

## Overview

This Telegram bot follows a clean, modular architecture with clear separation of concerns. The codebase is organized into distinct layers, making it easy to maintain, test, and extend.

## Directory Structure

```
src/
├── config/          # Configuration and environment setup
├── handlers/        # Request handlers (commands & actions)
├── keyboards/       # UI components (inline keyboards)
├── services/        # Business logic and utilities
└── bot.js          # Main bot orchestration
```

## Layer Responsibilities

### 1. Config Layer (`src/config/`)

**Purpose:** Centralized configuration management

**Files:**
- `bot.config.js` - Bot configuration, constants, and environment validation

**Responsibilities:**
- Load and validate environment variables
- Define application constants (device types, limits, etc.)
- Provide configuration to other modules

**Example:**
```javascript
const config = require('./config/bot.config');
config.validateConfig(); // Throws if BOT_TOKEN missing
```

---

### 2. Services Layer (`src/services/`)

**Purpose:** Business logic and data management

**Files:**
- `session.service.js` - User session state management
- `message.service.js` - Message generation and formatting

**Responsibilities:**
- Manage user session data (CRUD operations)
- Generate formatted messages
- Contain reusable business logic
- No direct interaction with Telegram API

**Key Features:**
- Singleton pattern for shared state
- Clear, documented public API
- Type documentation via JSDoc

**Example:**
```javascript
const sessionService = require('./services/session.service');
sessionService.updateSession(userId, { deviceType: '32' });
const session = sessionService.getSession(userId);
```

---

### 3. Keyboards Layer (`src/keyboards/`)

**Purpose:** UI component generation

**Files:**
- `device.keyboard.js` - Inline keyboard layouts for device selection

**Responsibilities:**
- Create inline keyboard markup
- Handle button layout logic
- Provide reusable UI components
- Keep UI logic separate from business logic

**Example:**
```javascript
const DeviceKeyboard = require('./keyboards/device.keyboard');
const keyboard = DeviceKeyboard.createSlotButtons('32');
```

---

### 4. Handlers Layer (`src/handlers/`)

**Purpose:** Process user interactions

**Files:**
- `command.handler.js` - Handle bot commands (e.g., `/start`)
- `action.handler.js` - Handle callback queries from inline buttons

**Responsibilities:**
- Process incoming requests
- Coordinate between services and keyboards
- Send responses to users
- Handle Telegraf context

**Flow:**
1. Receive user interaction
2. Update session via services
3. Generate message via services
4. Create keyboard via keyboard layer
5. Send response

**Example:**
```javascript
const ActionHandler = require('./handlers/action.handler');
bot.action(/^device_(32|16)$/, (ctx) => {
  const deviceType = ctx.match[1];
  return ActionHandler.handleDeviceType(ctx, deviceType);
});
```

---

### 5. Bot Layer (`src/bot.js`)

**Purpose:** Main bot orchestration

**Responsibilities:**
- Initialize Telegraf bot instance
- Register all handlers
- Setup error handling
- Manage bot lifecycle (launch/stop)

**Example:**
```javascript
const Bot = require('./src/bot');
const bot = new Bot();
bot.launch();
```

---

## Data Flow

### User Interaction Flow

```
User Action
    ↓
Handler (command.handler.js / action.handler.js)
    ↓
Service (session.service.js / message.service.js)
    ↓
Keyboard (device.keyboard.js)
    ↓
Response to User
```

### Example: Device Type Selection

1. **User clicks "32 Slots" button**
2. **Bot receives callback** → `action.handler.js`
3. **Update session** → `session.service.js`
4. **Generate message** → `message.service.js`
5. **Create keyboard** → `device.keyboard.js`
6. **Send response** → Back to user

---

## Design Patterns

### 1. Singleton Pattern
Used in services to maintain shared state across the application.

```javascript
class SessionService { /* ... */ }
module.exports = new SessionService(); // Export instance
```

### 2. Static Methods
Used in handlers and keyboards for stateless operations.

```javascript
class DeviceKeyboard {
  static createSlotButtons(deviceType) { /* ... */ }
}
```

### 3. Dependency Injection
Modules receive dependencies through `require()`, making them testable.

```javascript
const sessionService = require('../services/session.service');
const messageService = require('../services/message.service');
```

---

## Key Principles

### 1. Separation of Concerns
Each module has a single, well-defined responsibility.

### 2. DRY (Don't Repeat Yourself)
Common logic is extracted into services and reusable functions.

### 3. Single Responsibility Principle
Each class/module does one thing well.

### 4. Open/Closed Principle
Easy to extend (add new handlers) without modifying existing code.

### 5. Dependency Inversion
High-level modules (handlers) depend on abstractions (services).

---

## Adding New Features

### Adding a New Command

1. Create handler in `command.handler.js`:
```javascript
static async handleHelp(ctx) {
  await ctx.reply('Help message here');
}
```

2. Register in `bot.js`:
```javascript
this.bot.command('help', CommandHandler.handleHelp);
```

### Adding a New Action

1. Create handler in `action.handler.js`:
```javascript
static async handleNewAction(ctx, param) {
  // Implementation
}
```

2. Register in `bot.js`:
```javascript
this.bot.action(/^new_action_(\w+)$/, (ctx) => {
  const param = ctx.match[1];
  return ActionHandler.handleNewAction(ctx, param);
});
```

### Adding a New Service

1. Create file in `src/services/`:
```javascript
class NewService {
  // Implementation
}
module.exports = new NewService();
```

2. Import where needed:
```javascript
const newService = require('../services/new.service');
```

---

## Testing Strategy

### Unit Tests
- Test services in isolation
- Test keyboard generation
- Test message formatting

### Integration Tests
- Test handler flows
- Test session management
- Mock Telegraf context

### Example Test Structure
```javascript
describe('SessionService', () => {
  it('should create and retrieve session', () => {
    sessionService.setSession(123, { test: 'data' });
    const session = sessionService.getSession(123);
    expect(session.test).toBe('data');
  });
});
```

---

## Error Handling

### Levels of Error Handling

1. **Handler Level** - Catch and respond to user
2. **Bot Level** - Global error handler
3. **Config Level** - Validation errors on startup

### Example
```javascript
try {
  await ActionHandler.handleDeviceType(ctx, deviceType);
} catch (error) {
  console.error('Handler error:', error);
  await ctx.reply(messageService.getErrorMessage());
}
```

---

## Performance Considerations

### Session Storage
- In-memory Map for fast access
- Consider Redis for production with multiple instances
- Sessions cleared after completion

### Button Generation
- Efficient row creation algorithm
- Minimal memory allocation
- Reusable keyboard instances

---

## Security Best Practices

1. **Environment Variables** - Sensitive data in `.env`
2. **Input Validation** - Regex patterns for callbacks
3. **Session Isolation** - Per-user session storage
4. **Error Messages** - No sensitive info exposed

---

## Future Improvements

### Scalability
- [ ] Add Redis for distributed session storage
- [ ] Implement rate limiting
- [ ] Add logging service (Winston/Pino)

### Features
- [ ] Add database for persistent storage
- [ ] Implement user preferences
- [ ] Add admin commands
- [ ] Multi-language support

### Code Quality
- [ ] Add unit tests (Jest)
- [ ] Add integration tests
- [ ] Add TypeScript support
- [ ] Add CI/CD pipeline

---

## Troubleshooting

### Common Issues

**Bot doesn't start:**
- Check `BOT_TOKEN` in `.env`
- Verify token with BotFather
- Check network connectivity

**Buttons don't work:**
- Check callback patterns in `bot.js`
- Verify handler registration
- Check console for errors

**Session lost:**
- Sessions are in-memory (cleared on restart)
- Consider persistent storage for production

---

## Resources

- [Telegraf Documentation](https://telegraf.js.org/)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
