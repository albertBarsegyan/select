# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Bot Token
Create a `.env` file in the project root:
```bash
BOT_TOKEN=your_telegram_bot_token_here
```

**Get your token:**
1. Open Telegram
2. Search for [@BotFather](https://t.me/botfather)
3. Send `/newbot` and follow instructions
4. Copy the token

### 3. Run the Bot
```bash
npm start
```

That's it! Your bot is now running. 🎉

---

## 📁 Project Structure at a Glance

```
choose_device_bot/
├── src/
│   ├── config/           # Configuration & env validation
│   ├── handlers/         # Command & action handlers
│   ├── keyboards/        # Button layouts
│   ├── services/         # Business logic
│   └── bot.js           # Main bot orchestration
├── index.js             # Entry point
└── package.json         # Dependencies
```

---

## 🎯 How It Works

**User Flow:**
1. User sends `/start`
2. Bot shows: `[32 Slots]` `[16 Slots]`
3. User selects device type
4. Bot shows slot buttons: `[Slot 1]` `[Slot 2]` ... `[Slot N]`
5. User selects slot
6. Bot shows: `[Device 1]` `[Device 2]`
7. User selects device
8. Bot displays: "Please change device 32 slot 5"

---

## 🛠️ Development

### Run with Auto-Reload
```bash
npm run dev
```

### Check Syntax
```bash
node -c index.js
```

---

## 📝 Common Tasks

### Modify Welcome Message
Edit: `src/services/message.service.js`
```javascript
getWelcomeMessage() {
  return 'Your custom welcome message';
}
```

### Add New Command
1. Add handler in `src/handlers/command.handler.js`
2. Register in `src/bot.js`

### Change Button Layout
Edit: `src/keyboards/device.keyboard.js`

### Modify Device Types
Edit: `src/config/bot.config.js`

---

## 🔍 File Purposes

| File | Purpose |
|------|---------|
| `index.js` | Application entry point |
| `src/bot.js` | Bot initialization & handler registration |
| `src/config/bot.config.js` | Configuration & constants |
| `src/handlers/command.handler.js` | Command handlers (/start) |
| `src/handlers/action.handler.js` | Button click handlers |
| `src/keyboards/device.keyboard.js` | Button layouts |
| `src/services/session.service.js` | User session management |
| `src/services/message.service.js` | Message generation |

---

## 📚 Documentation

- **README.md** - General overview and setup
- **ARCHITECTURE.md** - Detailed architecture documentation
- **src/*/README.md** - Layer-specific documentation

---

## 🐛 Troubleshooting

**Bot won't start?**
- Check `BOT_TOKEN` in `.env`
- Verify token with BotFather
- Check console for error messages

**Buttons not working?**
- Check console for errors
- Verify callback patterns in `src/bot.js`

**Need help?**
- Check `ARCHITECTURE.md` for detailed info
- Review layer-specific READMEs in `src/*/`

---

## 🎨 Code Style

- **Classes** - PascalCase (e.g., `SessionService`)
- **Files** - kebab-case (e.g., `session.service.js`)
- **Methods** - camelCase (e.g., `getSession`)
- **Constants** - UPPER_SNAKE_CASE (e.g., `SLOTS_32`)

---

## ✅ Next Steps

1. ✅ Bot is running
2. 📖 Read `ARCHITECTURE.md` to understand structure
3. 🎨 Customize messages in `src/services/message.service.js`
4. 🔧 Add new features following the patterns
5. 🧪 Consider adding tests

Happy coding! 🚀
