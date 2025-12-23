import ConcreteVehicleFactory from './factories/ConcreteVehicleFactory.js';

const factory = new ConcreteVehicleFactory();

const car = factory.createVehicle('car', {
    model: 'Toyota Camry',
    price: 30000,
    doors: 4
});

const motorcycle = factory.createVehicle('motorcycle', {
    model: 'Harley Davidson',
    price: 15000,
    hasSidecar: true
});

console.log(car.getInfo());
car.drive();

console.log(motorcycle.getInfo());
motorcycle.drive();

export { ConcreteVehicleFactory };
