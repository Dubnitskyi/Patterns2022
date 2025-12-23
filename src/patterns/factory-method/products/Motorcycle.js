import Vehicle from './Vehicle.js';

class Motorcycle extends Vehicle {
    constructor(model, price, hasSidecar) {
        super(model, price);
        this.hasSidecar = hasSidecar;
    }

    drive() {
        console.log(`Мотоцикл ${this.model} їде по трасі`);
    }

    getInfo() {
        return `${super.getInfo()}, Бокова люлька: ${this.hasSidecar ? 'так' : 'ні'}`;
    }
}

export default Motorcycle;
