/**
 * Message Service
 * Handles message generation and formatting
 */
class MessageService {
  /**
   * Generate welcome message
   * @returns {string}
   */
  getWelcomeMessage() {
    return 'Добро пожаловать! Пожалуйста, выберите тип устройства:';
  }

  /**
   * Generate device type selected message
   * @param {string} deviceType - Selected device type (32 or 16)
   * @returns {string}
   */
  getDeviceTypeMessage(deviceType) {
    return `Тип устройства выбран: ${deviceType} слотов\n\nТеперь выберите один или несколько слотов (1-${deviceType}):\n\n💡 Нажмите на слот, чтобы выбрать/отменить выбор\n➡️ Нажмите "Далее" когда закончите выбор`;
  }

  /**
   * Generate slots selection in progress message
   * @param {string} deviceType - Device type (32 or 16)
   * @param {Array} selectedSlots - Array of selected slot numbers
   * @returns {string}
   */
  getSlotsSelectionMessage(deviceType, selectedSlots) {
    const slotsText = selectedSlots.length > 0 
      ? `Выбрано слотов: ${selectedSlots.join(', ')}`
      : 'Слоты не выбраны';
    
    return `Тип устройства: ${deviceType} слотов\n\n${slotsText}\n\n💡 Нажмите на слот, чтобы выбрать/отменить выбор\n➡️ Нажмите "Далее" когда закончите выбор`;
  }

  /**
   * Generate slot selected message
   * @param {Array} slots - Selected slot numbers
   * @returns {string}
   */
  getSlotSelectedMessage(slots) {
    const slotsText = Array.isArray(slots) ? slots.join(', ') : slots;
    return `Слоты выбраны: ${slotsText}\n\nТеперь выберите номер устройства:`;
  }

  /**
   * Generate final completion message
   * @param {Object} session - User session data
   * @param {string} session.deviceType - Device type (32 or 16)
   * @param {Array|string} session.slots - Slot numbers
   * @param {boolean} session.deferred - Whether it's deferred
   * @returns {string}
   */
  getFinalMessage(session) {
    const slotsText = Array.isArray(session.slots) ? session.slots.join(', ') : session.slots;
    const deferredStatus = session.deferred ? '⏳ Отложить' : '⚡️ Не Отложить';
    return `✅ Выбор завершён!\n\nПожалуйста, измените устройство ${session.deviceType} слоты ${slotsText}\n\n${deferredStatus}`;
  }

  /**
   * Generate shareable text message for channel
   * @param {Object} session - User session data
   * @param {string} session.deviceType - Device type (32 or 16)
   * @param {Array|string} session.slots - Slot numbers
   * @param {number} session.deviceNumber - Device number
   * @param {boolean} session.deferred - Whether it's deferred
   * @param {Object} session.userInfo - User information
   * @returns {string}
   */
  getShareableMessage(session) {
    const slotsText = Array.isArray(session.slots) ? session.slots.join(', ') : session.slots;
    const deferredStatus = session.deferred ? '⏳ Отложить: Да' : '⚡️ Отложить: Нет';
    
    // Format user info
    let userText = '👤 Запрос от: ';
    if (session.userInfo) {
      const { firstName, lastName, username } = session.userInfo;
      const fullName = lastName ? `${firstName} ${lastName}` : firstName;
      userText += username ? `${fullName} (@${username})` : fullName;
    } else {
      userText += 'Неизвестный пользователь';
    }
    
    return `🔧 Запрос на замену\n\n${userText}\n\n📱 Тип устройства: ${session.deviceType} слотов\n🎰 Номера слотов: ${slotsText}\n🔢 Номер устройства: ${session.deviceNumber}\n${deferredStatus}`;
  }

  /**
   * Generate defer question message
   * @returns {string}
   */
  getDeferQuestionMessage() {
    return 'Отложить?';
  }

  /**
   * Generate error message
   * @returns {string}
   */
  getErrorMessage() {
    return 'Произошла ошибка. Пожалуйста, попробуйте снова с /start или /device';
  }

  /**
   * Generate help message with available commands
   * @returns {string}
   */
  getHelpMessage() {
    return `🤖 Бот для выбора устройства и слота\n\n📋 Быстрый доступ:\n👇 Нажмите кнопку "Начать выбор" ниже\nили\n📋 Нажмите на кнопку "Меню" рядом с полем ввода\n\n⌨️ Доступные команды:\n/new - 🆕 Новая заявка\n/device - Начать выбор устройства\n/select - Начать выбор устройства\n/help - Показать эту справку\n/start - Запустить бота\n\n💡 Как использовать:\n1. Используйте /new или /device для начала\n2. Выберите тип устройства (32 или 16 слотов)\n3. Выберите один или несколько слотов\n4. Нажмите "Далее" когда закончите выбор\n5. Выберите номер устройства\n6. Ответьте на вопрос "Отложить?" (Да/Нет)\n7. Отправьте сообщение в канал\n\n✨ Вы можете выбрать несколько слотов одновременно!`;
  }

  /**
   * Generate welcome message when bot joins a group
   * @param {string} chatTitle - Name of the chat/group
   * @returns {string}
   */
  getGroupWelcomeMessage(chatTitle) {
    return `👋 Привет! Спасибо, что добавили меня в "${chatTitle}"!\n\n🤖 Я помогу вам быстро выбрать устройство и слот, а затем отправлю заявку в канал.\n\n🚀 Быстрый старт:\n👇 Нажмите кнопку "Начать выбор" ниже\n\n⌨️ Или используйте команды:\n📋 Нажмите кнопку "Меню" рядом с полем ввода\n/new - 🆕 Новая заявка\n/device или /select - Начать выбор\n/help - Показать справку\n\n✨ Поддерживается выбор нескольких слотов одновременно!`;
  }
}

export default new MessageService();
