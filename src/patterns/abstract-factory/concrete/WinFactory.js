import GUIFactory from '../interfaces/GUIFactory.js';
import WinButton from './WinButton.js';
import WinCheckbox from './WinCheckbox.js';

class WinFactory extends GUIFactory {
    createButton() {
        return new WinButton();
    }

    createCheckbox() {
        return new WinCheckbox();
    }
}

export default WinFactory;
