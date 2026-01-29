import { Telegraf } from 'telegraf';
import config from './config/bot.config.js';
import CommandHandler from './handlers/command.handler.js';
import ActionHandler from './handlers/action.handler.js';
import messageService from './services/message.service.js';

/**
 * Bot Class
 * Main bot instance and setup
 */
class Bot {
  constructor() {
    config.validateConfig();
    this.bot = new Telegraf(config.botToken);
    this.setupHandlers();
    this.setupErrorHandling();
  }

  /**
   * Setup command and action handlers
   */
  setupHandlers() {
    // Command handlers
    this.bot.command('start', CommandHandler.handleStart);
    this.bot.command('device', CommandHandler.handleDevice);
    this.bot.command('select', CommandHandler.handleDevice);
    this.bot.command('new', CommandHandler.handleDevice);
    this.bot.command('help', CommandHandler.handleHelp);

    // Handle bot being added to a group
    this.bot.on('my_chat_member', async (ctx) => {
      const { new_chat_member } = ctx.update.my_chat_member;
      
      // Check if bot was added to the group
      if (new_chat_member.status === 'member' || new_chat_member.status === 'administrator') {
        await CommandHandler.handleGroupJoin(ctx);
      }
    });

    // Action handlers
    this.bot.action(/^device_(32|16)$/, (ctx) => {
      const deviceType = ctx.match[1];
      return ActionHandler.handleDeviceType(ctx, deviceType);
    });

    this.bot.action(/^slot_(\d+)$/, (ctx) => {
      const slot = ctx.match[1];
      return ActionHandler.handleSlot(ctx, slot);
    });

    this.bot.action('slots_next', ActionHandler.handleSlotsNext);

    this.bot.action(/^devnum_(\d+)$/, (ctx) => {
      const deviceNumber = ctx.match[1];
      return ActionHandler.handleDeviceNumber(ctx, deviceNumber);
    });

    this.bot.action('defer_yes', ActionHandler.handleDeferYes);
    this.bot.action('defer_no', ActionHandler.handleDeferNo);

    this.bot.action('start_over', ActionHandler.handleStartOver);
    this.bot.action('send_to_channel', ActionHandler.handleSendToChannel);
    this.bot.action('quick_start', ActionHandler.handleQuickStart);
  }

  /**
   * Setup error handling
   */
  setupErrorHandling() {
    this.bot.catch((err, ctx) => {
      console.error(`Error for ${ctx.updateType}:`, err);
      ctx.reply(messageService.getErrorMessage());
    });
  }

  /**
   * Setup bot commands visible in Telegram menu
   */
  async setupCommands() {
    try {
      // Set commands for private chats
      await this.bot.telegram.setMyCommands([
        { command: 'new', description: '🆕 Новая заявка' },
        { command: 'device', description: '🔧 Выбрать устройство и слот' },
        { command: 'select', description: '📱 Начать выбор устройства' },
        { command: 'help', description: '❓ Показать справку' },
        { command: 'start', description: '🚀 Запустить бот' }
      ]);

      // Set commands specifically for groups
      await this.bot.telegram.setMyCommands(
        [
          { command: 'new', description: '🆕 Новая заявка' },
          { command: 'device', description: '🔧 Выбрать устройство и слот' },
          { command: 'select', description: '📱 Начать выбор устройства' },
          { command: 'help', description: '❓ Показать справку' }
        ],
        { scope: { type: 'all_group_chats' } }
      );

      // Set menu button for easy access
      await this.bot.telegram.setChatMenuButton({
        menu_button: {
          type: 'commands',
          text: '📋 Меню'
        }
      });

      console.log('✅ Bot commands registered successfully');
      console.log('✅ Menu button configured');
    } catch (err) {
      console.error('⚠️ Failed to register bot commands:', err.message);
    }
  }

  /**
   * Launch the bot
   */
  async launch() {
    try {
      await this.bot.launch();
      await this.setupCommands();
      console.log('✅ Bot started successfully!');
      console.log('📋 Available commands: /device, /select, /start');
      console.log('Press Ctrl+C to stop the bot');
    } catch (err) {
      console.error('❌ Failed to start bot:', err);
      throw err;
    }
  }

  /**
   * Stop the bot gracefully
   * @param {string} signal - Signal name (SIGINT, SIGTERM)
   */
  stop(signal) {
    console.log(`\n⏹️  Stopping bot (${signal})...`);
    this.bot.stop(signal);
  }
}

export default Bot;
