# Device Selection Bot

A Telegram bot that guides users through selecting a device type, slot number, and device number with interactive buttons.

## Features

- **Device Type Selection**: Choose between 32 or 16 slot devices
- **Slot Selection**: Pick a slot number (1-16 or 1-32 depending on device type)
- **Device Number**: Select device 1 or 2
- **Final Output**: Generates a message like "Please change device 32 slot 5"

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Your Bot Token

1. Open Telegram and search for [@BotFather](https://t.me/botfather)
2. Send `/newbot` and follow the instructions
3. Copy the bot token you receive

### 3. Configure Environment

Edit the `.env` file and add your bot token:

```
BOT_TOKEN=your_actual_bot_token_here
```

### 4. Run the Bot

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## Usage

1. Start a chat with your bot on Telegram
2. Send `/start` command
3. Click the device type button (32 or 16)
4. Select a slot number
5. Choose a device number (1 or 2)
6. The bot will display the final message

## Flow Example

```
User: /start
Bot: [Button: 32 Slots] [Button: 16 Slots]

User: Clicks "32 Slots"
Bot: [Button: Slot 1] [Button: Slot 2] ... [Button: Slot 32]

User: Clicks "Slot 5"
Bot: [Button: Device 1] [Button: Device 2]

User: Clicks "Device 1"
Bot: ✅ Selection Complete!
     Please change device 32 slot 5
     [Button: 🔄 Start Over]
```

## Project Structure

```
choose_device_bot/
├── src/
│   ├── config/
│   │   └── bot.config.js         # Bot configuration and env validation
│   ├── handlers/
│   │   ├── command.handler.js    # Command handlers (/start)
│   │   └── action.handler.js     # Callback action handlers
│   ├── keyboards/
│   │   └── device.keyboard.js    # Inline keyboard layouts
│   ├── services/
│   │   ├── session.service.js    # User session management
│   │   └── message.service.js    # Message generation and formatting
│   └── bot.js                    # Main bot class and setup
├── index.js                       # Application entry point
├── package.json                   # Dependencies and scripts
└── README.md                      # Documentation
```

## Architecture

The bot follows a clean, modular architecture:

- **config/** - Configuration files and environment validation
- **handlers/** - Request handlers for commands and callback actions
- **keyboards/** - Reusable inline keyboard components
- **services/** - Business logic and utilities
- **bot.js** - Main bot class that orchestrates everything
- **index.js** - Entry point that launches the bot

## Environment Variables

- `BOT_TOKEN`: Your Telegram bot token from BotFather (required)

## Commands

- `/start` - Begin the device selection process

## Dependencies

- **telegraf**: Telegram bot framework
- **dotenv**: Environment variable management

## Documentation

- **[QUICK_START.md](QUICK_START.md)** - Quick start guide for developers
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Detailed architecture documentation
- **[REFACTORING_SUMMARY.md](REFACTORING_SUMMARY.md)** - Refactoring details and improvements
- **src/*/README.md** - Layer-specific documentation

## Code Quality

✅ **Modular Architecture** - Clean separation of concerns
✅ **Well Documented** - JSDoc comments and comprehensive guides
✅ **Easy to Test** - Each module can be tested independently
✅ **Maintainable** - Clear structure and patterns
✅ **Extensible** - Simple to add new features

## Notes

- Sessions are stored in memory (cleared when bot restarts)
- Users can start over at any time using the "Start Over" button
- The bot handles errors gracefully and prompts users to restart
- Production-ready architecture with professional structure