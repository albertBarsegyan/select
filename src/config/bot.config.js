import { config as dotenvConfig } from 'dotenv';

dotenvConfig();

export default {
  botToken: process.env.BOT_TOKEN,
  deviceTypes: {
    SLOTS_32: '32',
    SLOTS_16: '16'
  },
  maxDevices: 2,
  validateConfig() {
    if (!this.botToken) {
      throw new Error('BOT_TOKEN is not defined in environment variables');
    }
  }
};
