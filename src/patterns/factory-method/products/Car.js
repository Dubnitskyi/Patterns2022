import Vehicle from './Vehicle.js';

class Car extends Vehicle {
    constructor(model, price, doors) {
        super(model, price);
        this.doors = doors;
    }

    drive() {
        console.log(`Автомобіль ${this.model} їде по дорозі`);
    }

    getInfo() {
        return `${super.getInfo()}, Кількість дверей: ${this.doors}`;
    }
}

export default Car;
