import Checkbox from '../interfaces/Checkbox.js';

class WinCheckbox extends Checkbox {
    paint() {
        return "Чекбокс у стилі Windows";
    }

    toggle() {
        return "Чекбокс Windows перемкнуто";
    }
}

export default WinCheckbox;
