import Logger from './Logger.js';


const logger1 = Logger.getInstance();
logger1.log("Програма запущена");

const logger2 = Logger.getInstance();
logger2.log("Друге повідомлення");

console.log(logger1 === logger2);
console.log("Усі логи:", logger1.getAllLogs());

export { Logger };
