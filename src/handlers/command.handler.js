import sessionService from '../services/session.service.js';
import messageService from '../services/message.service.js';
import DeviceKeyboard from '../keyboards/device.keyboard.js';

/**
 * Command Handler
 * Handles bot commands
 */
class CommandHandler {
  /**
   * Handle /start command
   * @param {Object} ctx - Telegraf context
   */
  static async handleStart(ctx) {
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
    
    await ctx.reply(
      messageService.getWelcomeMessage(),
      DeviceKeyboard.createDeviceTypeButtons()
    );
  }

  /**
   * Handle /device and /select commands
   * Same as /start but designed for group chats
   * @param {Object} ctx - Telegraf context
   */
  static async handleDevice(ctx) {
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
    
    // In groups, reply to the user specifically
    const username = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;
    const message = `${username}, пожалуйста, выберите тип устройства:`;
    
    await ctx.reply(
      message,
      DeviceKeyboard.createDeviceTypeButtons()
    );
  }

  /**
   * Handle /help command
   * Shows available commands and usage instructions
   * @param {Object} ctx - Telegraf context
   */
  static async handleHelp(ctx) {
    const helpMessage = messageService.getHelpMessage();
    await ctx.reply(helpMessage, DeviceKeyboard.createQuickStartButton());
  }

  /**
   * Handle bot being added to a group
   * @param {Object} ctx - Telegraf context
   */
  static async handleGroupJoin(ctx) {
    const chatTitle = ctx.chat.title || 'группу';
    const welcomeMessage = messageService.getGroupWelcomeMessage(chatTitle);
    
    await ctx.reply(welcomeMessage, DeviceKeyboard.createQuickStartButton());
  }
}

export default CommandHandler;
