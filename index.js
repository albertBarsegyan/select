import Bot from './src/bot.js';

// Create bot instance
const bot = new Bot();

// Launch bot
bot.launch().catch((err) => {
  console.error('Failed to start bot:', err);
  process.exit(1);
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
