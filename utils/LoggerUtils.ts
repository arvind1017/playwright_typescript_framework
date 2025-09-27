import winston from 'winston';

const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.json(),
  winston.format.printf(({ timestamp, level, message }) => {
    const formattedMessage = typeof message === 'object' 
    ? JSON.stringify(message, null, 2)
    : message;
    return `[${timestamp}] ${level.toUpperCase()}: ${formattedMessage}`;
  })
);

export const logger = winston.createLogger({
  level: 'info', // default log level
  format: logFormat,
  transports: [
    new winston.transports.Console({
      forceConsole: true, // Add this line
      format: winston.format.simple()
    }),
    new winston.transports.File({ filename: 'logs/test.log' }),
  ],
});

// redirect console.log to winston logger
const originalConsole = {
  log: console.log,
  info: console.info,
  warn: console.warn,
  error: console.error,
  debug: console.debug
};

console.log = (...args) => logger.info(...args);
console.info = (...args) => logger.info(...args);
console.warn = (...args) => logger.warn(...args);
console.error = (...args) => logger.error(...args);
console.debug = (...args) => logger.debug(...args);

// Optional: expose level control
export const setLogLevel = (level: string) => {
  logger.level = level;
};
