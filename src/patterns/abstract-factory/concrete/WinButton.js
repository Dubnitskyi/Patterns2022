import Button from '../interfaces/Button.js';

class WinButton extends Button {
    paint() {
        return "Кнопка у стилі Windows";
    }

    click() {
        return "Кнопка Windows натиснута";
    }
}

export default WinButton;
