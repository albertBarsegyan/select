# Keyboards Layer

## Overview
Keyboards layer creates inline keyboard markup for user interactions. This layer is responsible for UI component generation.

## Current Keyboards

### device.keyboard.js
Creates inline keyboards for device selection flow.

**Methods:**
- `createDeviceTypeButtons()` - 32/16 slot selection
- `createSlotButtons(deviceType)` - Slot number selection (1-16 or 1-32)
- `createDeviceNumberButtons()` - Device 1/2 selection
- `createStartOverButton()` - Restart button

## Button Callback Format

Callbacks follow a consistent pattern:
- `device_{type}` - Device type selection (e.g., `device_32`)
- `slot_{number}` - Slot selection (e.g., `slot_5`)
- `devnum_{number}` - Device number (e.g., `devnum_1`)
- `start_over` - Restart action

## Creating New Keyboards

**Template:**
```javascript
const { Markup } = require('telegraf');

class YourKeyboard {
  static createYourButtons() {
    return Markup.inlineKeyboard([
      [
        Markup.button.callback('Label 1', 'callback_1'),
        Markup.button.callback('Label 2', 'callback_2')
      ]
    ]);
  }
}

module.exports = YourKeyboard;
```

## Layout Patterns

### Single Row
```javascript
Markup.inlineKeyboard([
  [button1, button2, button3]
]);
```

### Multiple Rows
```javascript
Markup.inlineKeyboard([
  [button1, button2],
  [button3, button4],
  [button5]
]);
```

### Dynamic Generation
```javascript
const buttons = [];
for (let i = 1; i <= count; i += rowSize) {
  const row = [];
  for (let j = 0; j < rowSize && (i + j) <= count; j++) {
    row.push(Markup.button.callback(`Item ${i+j}`, `callback_${i+j}`));
  }
  buttons.push(row);
}
return Markup.inlineKeyboard(buttons);
```

## Best Practices

1. **Static Methods** - Keyboards are stateless
2. **Consistent Callbacks** - Use predictable callback patterns
3. **Responsive Layout** - Consider button count per row (3-4 optimal)
4. **Clear Labels** - Use descriptive button text
5. **Reusable** - Create generic, reusable components
