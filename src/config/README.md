# Config Layer

## Overview
Configuration layer manages environment variables, constants, and application settings.

## Current Config

### bot.config.js
Main bot configuration file.

**Exports:**
- `botToken` - Telegram bot token from env
- `deviceTypes` - Device type constants (SLOTS_32, SLOTS_16)
- `maxDevices` - Maximum device number
- `validateConfig()` - Validates required configuration

## Usage

```javascript
const config = require('./config/bot.config');

// Validate on startup
config.validateConfig();

// Use configuration
const token = config.botToken;
const maxSlots = config.deviceTypes.SLOTS_32;
```

## Environment Variables

Required variables in `.env`:
- `BOT_TOKEN` - Telegram bot token (required)

## Adding New Configuration

1. Add to `.env`:
```
NEW_SETTING=value
```

2. Add to `bot.config.js`:
```javascript
module.exports = {
  // ... existing config
  newSetting: process.env.NEW_SETTING,
  
  validateConfig() {
    if (!this.botToken) {
      throw new Error('BOT_TOKEN is required');
    }
    if (!this.newSetting) {
      throw new Error('NEW_SETTING is required');
    }
  }
};
```

## Best Practices

1. **Validation** - Always validate required config on startup
2. **Defaults** - Provide sensible defaults where possible
3. **Types** - Convert env strings to appropriate types
4. **Documentation** - Document all config options
5. **Security** - Never commit `.env` file
