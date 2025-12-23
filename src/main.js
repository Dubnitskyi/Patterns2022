// Імпорт всіх патернів
import { Logger } from './patterns/singleton/index.js';
import { ConcreteVehicleFactory } from './patterns/factory-method/index.js';
import { createUIFactory, renderUI } from './patterns/abstract-factory/index.js';
import WebPageBuilder from './patterns/builder/WebPageBuilder.js';
import { userPrototype, adminPrototype } from './patterns/prototype/UserPrototype.js';

let currentLogger = null;

function outputToHTML(message, className = '') {
    const outputDiv = document.getElementById('output');
    if (!outputDiv) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `log-entry ${className}`;
    messageDiv.textContent = message;
    outputDiv.appendChild(messageDiv);
    outputDiv.scrollTop = outputDiv.scrollHeight;
}

function demonstrateSingleton() {
    outputToHTML('=== ДЕМОНСТРАЦІЯ ПАТЕРНА "ОДИНАК" ===', 'success');

    currentLogger = Logger.getInstance();
    currentLogger.log("Ініціалізація логера");

    const logger2 = Logger.getInstance();
    logger2.log("Друге повідомлення через інший екземпляр");

    outputToHTML(`Перевірка: logger1 === logger2: ${currentLogger === logger2}`);
    outputToHTML(`Загальна кількість логів: ${currentLogger.getLogCount()}`);

    currentLogger.getAllLogs().forEach(log => {
        outputToHTML(`[${log.type}] ${log.message}`);
    });
}

function demonstrateFactoryMethod() {
    outputToHTML('\n=== ДЕМОНСТРАЦІЯ ПАТЕРНА "ФАБРИЧНИЙ МЕТОД" ===', 'success');

    const factory = new ConcreteVehicleFactory();

    const car = factory.createVehicle('car', {
        model: 'Tesla Model 3',
        price: 50000,
        doors: 4
    });

    outputToHTML(`Створено автомобіль: ${car.getInfo()}`);
    outputToHTML(`Автомобіль їде: ${car.drive()}`);

    const motorcycle = factory.createVehicle('motorcycle', {
        model: 'Harley Davidson',
        price: 15000,
        hasSidecar: false
    });

    outputToHTML(`Створено мотоцикл: ${motorcycle.getInfo()}`);
    outputToHTML(`Мотоцикл їде: ${motorcycle.drive()}`);
}

function demonstrateAbstractFactory() {
    outputToHTML('\n=== ДЕМОНСТРАЦІЯ ПАТЕРНА "АБСТРАКТНА ФАБРИКА" ===', 'success');

    const macFactory = createUIFactory('macos');
    const macUI = renderUI(macFactory);

    outputToHTML('--- macOS інтерфейс ---');
    outputToHTML(`Кнопка: ${macUI.button}`);
    outputToHTML(`Чекбокс: ${macUI.checkbox}`);
    outputToHTML(`Додатково: ${macUI.buttonExtra}`);
    outputToHTML(`Додатково: ${macUI.checkboxExtra}`);

    const winFactory = createUIFactory('windows');
    const winUI = renderUI(winFactory);

    outputToHTML('--- Windows інтерфейс ---');
    outputToHTML(`Кнопка: ${winUI.button}`);
    outputToHTML(`Чекбокс: ${winUI.checkbox}`);
    outputToHTML(`Додатково: ${winUI.buttonExtra}`);
    outputToHTML(`Додатково: ${winUI.checkboxExtra}`);
}

function demonstrateBuilder() {
    outputToHTML('\n=== ДЕМОНСТРАЦІЯ ПАТЕРНА "БУДІВЕЛЬНИК" ===', 'success');

    const builder = new WebPageBuilder();

    const simplePage = builder
        .setTitle("Мій перший сайт")
        .setHeader("<h1>Вітаємо на сайті!</h1>")
        .addBodyPart("<p>Це перший абзац</p>")
        .addBodyPart("<p>Це другий абзац</p>")
        .setFooter("<footer>© 2024</footer>")
        .addStyle("/css/style.css")
        .addScript("/js/app.js")
        .build();

    outputToHTML('Створена веб-сторінка:');
    outputToHTML(`Заголовок: ${simplePage.title}`);
    outputToHTML(`Кількість частин у тілі: ${simplePage.show().totalParts}`);
    outputToHTML(`Стилі: ${simplePage.styles.join(', ')}`);

    const blogPage = builder
        .buildBlogPage("Технологічний блог", [
            "Патерни проектування в JavaScript",
            "Робота з асинхронністю",
            "Оптимізація продуктивності"
        ]);

    outputToHTML('\nБлогова сторінка створена:');
    outputToHTML(`Назва: ${blogPage.title}`);
    outputToHTML(`Кількість записів: ${blogPage.body.length}`);
    outputToHTML(`Створено: ${blogPage.createdAt.toLocaleString()}`);
}

function demonstratePrototype() {
    outputToHTML('\n=== ДЕМОНСТРАЦІЯ ПАТЕРНА "ПРОТОТИП" ===', 'success');

    const user1 = Object.create(userPrototype).init('Олена', 30);
    const user2 = Object.create(userPrototype).init('Іван', 25);

    outputToHTML('Базові користувачі:');
    outputToHTML(`user1: ${user1.greet()}`);
    outputToHTML(`user2: ${user2.greet()}`);
    outputToHTML(`user1 роль: ${user1.getRole()}`);
    outputToHTML(`Чи однаковий прототип: ${Object.getPrototypeOf(user1) === Object.getPrototypeOf(user2)}`);

    const admin = Object.create(adminPrototype).init('Андрій', 35);
    outputToHTML('\nАдміністратор:');
    outputToHTML(`${admin.greet()}`);
    outputToHTML(`${admin.showPermissions()}`);

    const user1Clone = user1.clone();
    user1Clone.name = 'Олена (клон)';
    outputToHTML('\nКлонування:');
    outputToHTML(`Оригінал: ${user1.greet()}`);
    outputToHTML(`Клон: ${user1Clone.greet()}`);
    outputToHTML(`Чи це різні об'єкти: ${user1 !== user1Clone}`);
}

function demonstratePatterns() {
    const outputDiv = document.getElementById('output');
    if (outputDiv) {
        outputDiv.innerHTML = '<div class="log-entry">Початок демонстрації патернів...</div>';
    }

    currentLogger = Logger.getInstance();
    currentLogger.log("Запуск демонстрації патернів");

    try {
        demonstrateSingleton();
        demonstrateFactoryMethod();
        demonstrateAbstractFactory();
        demonstrateBuilder();
        demonstratePrototype();

        outputToHTML('\n=== ДЕМОНСТРАЦІЯ ЗАВЕРШЕНА ===', 'success');
        outputToHTML(`Загальна кількість логів: ${currentLogger.getLogCount()}`);

    } catch (error) {
        outputToHTML(`ПОМИЛКА: ${error.message}`, 'error');
        console.error(error);
    }
}

function clearOutput() {
    const outputDiv = document.getElementById('output');
    if (outputDiv) {
        outputDiv.innerHTML = '<div class="log-entry">Вивід очищено. Натисніть "Запустити демонстрацію".</div>';
    }

    if (currentLogger) {
        currentLogger.clearLogs();
        currentLogger.log("Вивід очищено");
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Налаштування обробників кнопок
    const runDemoBtn = document.getElementById('runDemo');
    const clearOutputBtn = document.getElementById('clearOutput');

    if (runDemoBtn) {
        runDemoBtn.addEventListener('click', demonstratePatterns);
    }

    if (clearOutputBtn) {
        clearOutputBtn.addEventListener('click', clearOutput);
    }

    currentLogger = Logger.getInstance();
    currentLogger.log("Сторінка завантажена");

    const outputDiv = document.getElementById('output');
    if (outputDiv && outputDiv.innerHTML.includes('Натисніть')) {
        outputDiv.innerHTML = `
            <div class="log-entry success">Сторінка завантажена успішно!</div>
            <div class="log-entry">Доступні патерни:</div>
            <div class="log-entry">• Одинак (Singleton)</div>
            <div class="log-entry">• Фабричний метод (Factory Method)</div>
            <div class="log-entry">• Абстрактна фабрика (Abstract Factory)</div>
            <div class="log-entry">• Будівельник (Builder)</div>
            <div class="log-entry">• Прототип (Prototype)</div>
            <div class="log-entry">Натисніть "Запустити демонстрацію" для перегляду роботи патернів.</div>
        `;
    }
});

export {
    demonstratePatterns,
    clearOutput,
    demonstrateSingleton,
    demonstrateFactoryMethod,
    demonstrateAbstractFactory,
    demonstrateBuilder,
    demonstratePrototype
};