import Button from '../interfaces/Button.js';

class MacOSButton extends Button {
    paint() {
        return "Кнопка у стилі macOS";
    }

    hover() {
        return "Кнопка macOS при наведенні";
    }
}

export default MacOSButton;
