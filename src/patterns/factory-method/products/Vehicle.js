class Vehicle {
    constructor(model, price) {
        if (this.constructor === Vehicle) {
            throw new Error("Абстрактний клас Vehicle не може бути створений безпосередньо");
        }
        this.model = model;
        this.price = price;
    }

    getInfo() {
        return `Модель: ${this.model}, Ціна: ${this.price}`;
    }

    drive() {
        throw new Error("Метод drive() має бути реалізований у підкласах");
    }
}

export default Vehicle;