import GUIFactory from '../interfaces/GUIFactory.js';
import MacOSButton from './MacOSButton.js';
import MacOSCheckbox from './MacOSCheckbox.js';

class MacOSFactory extends GUIFactory {
    createButton() {
        return new MacOSButton();
    }

    createCheckbox() {
        return new MacOSCheckbox();
    }
}

export default MacOSFactory;