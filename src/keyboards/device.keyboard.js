import { Markup } from 'telegraf';
import config from '../config/bot.config.js';

/**
 * Device Type Keyboard
 * Creates inline keyboard for device type selection
 */
class DeviceKeyboard {
  /**
   * Create device type selection buttons
   * @returns {Object} Telegraf inline keyboard markup
   */
  static createDeviceTypeButtons() {
    return Markup.inlineKeyboard([
      [
        Markup.button.callback('32 слота', 'device_32'),
        Markup.button.callback('16 слотов', 'device_16')
      ]
    ]);
  }

  /**
   * Create slot selection buttons (supports multiple selection)
   * @param {string} deviceType - Device type (32 or 16)
   * @param {Array} selectedSlots - Array of selected slot numbers
   * @returns {Object} Telegraf inline keyboard markup
   */
  static createSlotButtons(deviceType, selectedSlots = []) {
    const maxSlots = parseInt(deviceType);
    const buttons = [];
    const buttonsPerRow = 4;
    
    // Create rows of buttons
    for (let i = 1; i <= maxSlots; i += buttonsPerRow) {
      const row = [];
      for (let j = 0; j < buttonsPerRow && (i + j) <= maxSlots; j++) {
        const slotNum = i + j;
        const isSelected = selectedSlots.includes(String(slotNum));
        const label = isSelected ? `✅ ${slotNum}` : `Слот ${slotNum}`;
        row.push(Markup.button.callback(label, `slot_${slotNum}`));
      }
      buttons.push(row);
    }
    
    // Add "Next" button if at least one slot is selected
    if (selectedSlots.length > 0) {
      buttons.push([Markup.button.callback(`➡️ Далее (выбрано: ${selectedSlots.length})`, 'slots_next')]);
    }
    
    return Markup.inlineKeyboard(buttons);
  }

  /**
   * Create device number selection buttons
   * @returns {Object} Telegraf inline keyboard markup
   */
  static createDeviceNumberButtons() {
    const buttons = [];
    for (let i = 1; i <= config.maxDevices; i++) {
      buttons.push(Markup.button.callback(`Устройство ${i}`, `devnum_${i}`));
    }
    
    return Markup.inlineKeyboard([buttons]);
  }

  /**
   * Create start over button
   * @returns {Object} Telegraf inline keyboard markup
   */
  static createStartOverButton() {
    return Markup.inlineKeyboard([
      [Markup.button.callback('🔄 Начать заново', 'start_over')]
    ]);
  }

  /**
   * Create send to channel and start over buttons
   * @returns {Object} Telegraf inline keyboard markup
   */
  static createSendToChannelButtons() {
    return Markup.inlineKeyboard([
      [Markup.button.callback('📤 Отправить в канал', 'send_to_channel')],
      [Markup.button.callback('🔄 Начать заново', 'start_over')]
    ]);
  }

  /**
   * Create quick start button for welcome messages
   * @returns {Object} Telegraf inline keyboard markup
   */
  static createQuickStartButton() {
    return Markup.inlineKeyboard([
      [Markup.button.callback('🚀 Начать выбор устройства', 'quick_start')]
    ]);
  }

  /**
   * Create defer question buttons (Yes/No)
   * @returns {Object} Telegraf inline keyboard markup
   */
  static createDeferButtons() {
    return Markup.inlineKeyboard([
      [
        Markup.button.callback('✅ Да', 'defer_yes'),
        Markup.button.callback('❌ Нет', 'defer_no')
      ]
    ]);
  }
}

export default DeviceKeyboard;
