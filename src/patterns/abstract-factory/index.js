import MacOSFactory from './concrete/MacOSFactory.js';
import WinFactory from './concrete/WinFactory.js';

// Функція для створення UI
function renderUI(factory) {
    const button = factory.createButton();
    const checkbox = factory.createCheckbox();

    return {
        button: button.paint(),
        checkbox: checkbox.paint(),
        buttonExtra: button.hover ? button.hover() : button.click ? button.click() : 'Немає додаткової функції',
        checkboxExtra: checkbox.check ? checkbox.check() : checkbox.toggle ? checkbox.toggle() : 'Немає додаткової функції'
    };
}

// Фабрика залежно від операційної системи
function createUIFactory(osType) {
    switch(osType.toLowerCase()) {
        case 'macos':
            return new MacOSFactory();
        case 'windows':
            return new WinFactory();
        default:
            throw new Error(`Невідома ОС: ${osType}`);
    }
}

export { MacOSFactory, WinFactory, createUIFactory, renderUI };
