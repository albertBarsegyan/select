# Handlers Layer

## Overview
Handlers process user interactions (commands and callback actions). They coordinate between services, keyboards, and the Telegram API.

## Current Handlers

### command.handler.js
Handles bot commands (e.g., `/start`, `/help`).

**Methods:**
- `handleStart(ctx)` - Process /start command

### action.handler.js
Handles callback queries from inline button clicks.

**Methods:**
- `handleDeviceType(ctx, deviceType)` - Device type selection
- `handleSlot(ctx, slot)` - Slot selection
- `handleDeviceNumber(ctx, deviceNumber)` - Device number selection
- `handleStartOver(ctx)` - Restart flow

## Handler Flow

```
1. Receive Telegraf context (ctx)
2. Extract user data (ctx.from.id)
3. Update session via service
4. Generate message via service
5. Create keyboard via keyboard layer
6. Send response (ctx.reply / ctx.editMessageText)
```

## Creating a New Handler

**For Commands:**
```javascript
static async handleNewCommand(ctx) {
  const userId = ctx.from.id;
  // Process command
  await ctx.reply('Response message');
}
```

**For Actions:**
```javascript
static async handleNewAction(ctx, param) {
  const userId = ctx.from.id;
  // Process action
  await ctx.editMessageText('Updated message');
}
```

## Best Practices

1. **Async/Await** - All handlers should be async
2. **Error Handling** - Let bot-level handler catch errors
3. **Answer Callbacks** - Always call `ctx.answerCbQuery()` for actions
4. **Extract Parameters** - Get params from ctx.match or ctx.from
5. **Coordinate, Don't Implement** - Use services for logic
