let io;

const setIO = (socketio) => {
  io = socketio;
};

const getIO = () => {
  return io;
};

module.exports = { setIO, getIO };
