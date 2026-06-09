module.exports = (io, botManager) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('start-bot', async (data) => {
      try {
        const { botId, token } = data;
        if (!botId || !token) {
          return socket.emit('error', 'botId and token are required');
        }

        await botManager.startBot(botId, token);
        io.emit('bot-status', { botId, status: 'online' });
        socket.emit('success', `Bot ${botId} started successfully`);
      } catch (err) {
        socket.emit('error', err.message);
      }
    });

    socket.on('stop-bot', (data) => {
      try {
        botManager.stopBot(data.botId);
        io.emit('bot-status', { botId: data.botId, status: 'offline' });
        socket.emit('success', `Bot ${data.botId} stopped`);
      } catch (err) {
        socket.emit('error', err.message);
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};
