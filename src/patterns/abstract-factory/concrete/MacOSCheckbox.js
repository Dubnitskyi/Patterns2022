import Checkbox from '../interfaces/Checkbox.js';

class MacOSCheckbox extends Checkbox {
    paint() {
        return "Чекбокс у стилі macOS";
    }

    check() {
        return "Чекбокс macOS позначено";
    }
}

export default MacOSCheckbox;
