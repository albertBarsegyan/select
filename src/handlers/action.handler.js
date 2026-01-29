import sessionService from '../services/session.service.js';
import messageService from '../services/message.service.js';
import DeviceKeyboard from '../keyboards/device.keyboard.js';

/**
 * Action Handler
 * Handles callback queries from inline buttons
 */
class ActionHandler {
  /**
   * Handle device type selection
   * @param {Object} ctx - Telegraf context
   * @param {string} deviceType - Selected device type (32 or 16)
   */
  static async handleDeviceType(ctx, deviceType) {
    const userId = ctx.from.id;
    
    // Save user info and device type
    sessionService.updateSession(userId, { 
      deviceType,
      userInfo: {
        id: ctx.from.id,
        username: ctx.from.username || null,
        firstName: ctx.from.first_name || 'Пользователь',
        lastName: ctx.from.last_name || null
      }
    });
    
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      messageService.getDeviceTypeMessage(deviceType),
      DeviceKeyboard.createSlotButtons(deviceType)
    );
  }

  /**
   * Handle slot selection (toggle on/off)
   * @param {Object} ctx - Telegraf context
   * @param {string} slot - Selected slot number
   */
  static async handleSlot(ctx, slot) {
    const userId = ctx.from.id;
    const session = sessionService.getSession(userId);
    
    // Toggle slot selection
    sessionService.toggleSlot(userId, slot);
    
    const wasSelected = sessionService.isSlotSelected(userId, slot);
    const selectedSlots = session.slots || [];
    
    // Update the button state
    await ctx.answerCbQuery(wasSelected ? `✅ Слот ${slot} выбран` : `❌ Слот ${slot} отменён`);
    
    const updatedSession = sessionService.getSession(userId);
    await ctx.editMessageText(
      messageService.getSlotsSelectionMessage(session.deviceType, updatedSession.slots || []),
      DeviceKeyboard.createSlotButtons(session.deviceType, updatedSession.slots || [])
    );
  }

  /**
   * Handle slots selection complete (Next button)
   * @param {Object} ctx - Telegraf context
   */
  static async handleSlotsNext(ctx) {
    const userId = ctx.from.id;
    const session = sessionService.getSession(userId);
    
    if (!session.slots || session.slots.length === 0) {
      await ctx.answerCbQuery('❌ Пожалуйста, выберите хотя бы один слот');
      return;
    }
    
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      messageService.getSlotSelectedMessage(session.slots),
      DeviceKeyboard.createDeviceNumberButtons()
    );
  }

  /**
   * Handle device number selection
   * @param {Object} ctx - Telegraf context
   * @param {string} deviceNumber - Selected device number
   */
  static async handleDeviceNumber(ctx, deviceNumber) {
    const userId = ctx.from.id;
    
    sessionService.updateSession(userId, { deviceNumber });
    
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      messageService.getDeferQuestionMessage(),
      DeviceKeyboard.createDeferButtons()
    );
  }

  /**
   * Handle defer answer (Yes)
   * @param {Object} ctx - Telegraf context
   */
  static async handleDeferYes(ctx) {
    const userId = ctx.from.id;
    
    sessionService.updateSession(userId, { deferred: true });
    const session = sessionService.getSession(userId);
    
    const finalMessage = messageService.getFinalMessage(session);
    
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      finalMessage + '\n\n👇 Нажмите ниже, чтобы отправить сообщение в канал:',
      DeviceKeyboard.createSendToChannelButtons()
    );
  }

  /**
   * Handle defer answer (No)
   * @param {Object} ctx - Telegraf context
   */
  static async handleDeferNo(ctx) {
    const userId = ctx.from.id;
    
    sessionService.updateSession(userId, { deferred: false });
    const session = sessionService.getSession(userId);
    
    const finalMessage = messageService.getFinalMessage(session);
    
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      finalMessage + '\n\n👇 Нажмите ниже, чтобы отправить сообщение в канал:',
      DeviceKeyboard.createSendToChannelButtons()
    );
  }

  /**
   * Handle send to channel action
   * @param {Object} ctx - Telegraf context
   */
  static async handleSendToChannel(ctx) {
    const userId = ctx.from.id;
    const session = sessionService.getSession(userId);
    
    if (!session.deviceType || !session.slots || !session.deviceNumber) {
      await ctx.answerCbQuery('❌ Сессия истекла. Пожалуйста, начните заново.');
      return;
    }
    
    const shareableMessage = messageService.getShareableMessage(session);
    const chatId = ctx.chat.id;
    
    // Send the formatted message to the channel/chat
    await ctx.telegram.sendMessage(chatId, shareableMessage);
    
    await ctx.answerCbQuery('✅ Сообщение отправлено в канал!');
    
    // Edit the original message to show completion
    await ctx.editMessageText(
      '✅ Сообщение отправлено в канал!\n\nСпасибо за использование бота выбора устройств.',
      DeviceKeyboard.createStartOverButton()
    );
    
    // Clear session after sending
    sessionService.clearSession(userId);
  }

  /**
   * Handle start over action
   * @param {Object} ctx - Telegraf context
   */
  static async handleStartOver(ctx) {
    const userId = ctx.from.id;
    
    // Reset session with user info
    sessionService.setSession(userId, {
      userInfo: {
        id: ctx.from.id,
        username: ctx.from.username || null,
        firstName: ctx.from.first_name || 'Пользователь',
        lastName: ctx.from.last_name || null
      }
    });
    
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      messageService.getWelcomeMessage(),
      DeviceKeyboard.createDeviceTypeButtons()
    );
  }

  /**
   * Handle quick start button from welcome message
   * @param {Object} ctx - Telegraf context
   */
  static async handleQuickStart(ctx) {
    const userId = ctx.from.id;
    
    // Initialize session with user info
    sessionService.setSession(userId, {
      userInfo: {
        id: ctx.from.id,
        username: ctx.from.username || null,
        firstName: ctx.from.first_name || 'Пользователь',
        lastName: ctx.from.last_name || null
      }
    });
    
    await ctx.answerCbQuery();
    
    // In groups, mention the user
    const username = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
    const isGroup = ctx.chat.type === 'group' || ctx.chat.type === 'supergroup';
    const message = isGroup 
      ? `${username}, ${messageService.getWelcomeMessage()}`
      : messageService.getWelcomeMessage();
    
    await ctx.editMessageText(
      message,
      DeviceKeyboard.createDeviceTypeButtons()
    );
  }
}

export default ActionHandler;
