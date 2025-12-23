import VehicleFactory from './VehicleFactory.js';
import Car from '../products/Car.js';
import Motorcycle from '../products/Motorcycle.js';

class ConcreteVehicleFactory extends VehicleFactory {
    createVehicle(type, options) {
        switch(type.toLowerCase()) {
            case 'car':
                return new Car(options.model, options.price, options.doors || 4);
            case 'motorcycle':
                return new Motorcycle(options.model, options.price, options.hasSidecar || false);
            default:
                throw new Error(`Невідомий тип транспорту: ${type}`);
        }
    }
}

export default ConcreteVehicleFactory;
