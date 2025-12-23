class Logger {
    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }

        this.logs = [];
        Logger.instance = this;

        Object.freeze(this);
    }

    log(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = {
            message: `${timestamp}: ${message}`,
            type: type
        };
        this.logs.push(logEntry);
        console.log(logEntry.message);
        return logEntry;
    }

    getAllLogs() {
        return [...this.logs];
    }

    clearLogs() {
        this.logs = [];
    }

    getLogCount() {
        return this.logs.length;
    }

    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }
}

export default Logger;