const fs = require('fs');
const path = require('path');

const logFolder = path.join(process.cwd(), 'logs');
const logFile = path.join(logFolder, 'test.log');

function writeLog(message) {
  if (!fs.existsSync(logFolder)) {
    fs.mkdirSync(logFolder, { recursive: true });
  }

  const time = new Date().toLocaleString();
  const logMessage = `[${time}] ${message}\n`;

  console.log(logMessage.trim());
  fs.appendFileSync(logFile, logMessage);
}

module.exports = { writeLog };