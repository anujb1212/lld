abstract class Car {
    protected brand: string;
    protected model: string;
    protected isEngineOn: boolean;
    protected currentSpeed: number;

    constructor(brand: string, model: string) {
        this.brand = brand;
        this.model = model;
        this.isEngineOn = false;
        this.currentSpeed = 0;
    }

    // Common methods for all cars
    startEngine(): void {
        this.isEngineOn = true;
        console.log(`${this.brand} ${this.model} : Engine has started.`);
    }

    stopEngine(): void {
        this.isEngineOn = false;
        this.currentSpeed = 0;
        console.log(`${this.brand} ${this.model} : Engine has been turned off.`);
    }

    // Abstract methods - child classes MUST implement these
    abstract accelerate(): void;
    abstract brake(): void;
}

class ManualCar extends Car {
    private currentGear: number;

    constructor(brand: string, model: string) {
        super(brand, model);
        this.currentGear = 0;
    }

    shiftGear(gear: number): void {
        this.currentGear = gear;
        console.log(
            `${this.brand} ${this.model} : Shifted to gear ${this.currentGear}`
        );
    }

    // Method Overriding (Dynamic Polymorphism)
    accelerate(): void {
        if (!this.isEngineOn) {
            console.log(
                `${this.brand} ${this.model} : Cannot accelerate! Engine is off.`
            );
            return;
        }

        this.currentSpeed += 20;

        console.log(
            `${this.brand} ${this.model} : Accelerating to ${this.currentSpeed} km/h`
        );
    }

    // Method Overriding (Dynamic Polymorphism)
    brake(): void {
        this.currentSpeed -= 20;

        if (this.currentSpeed < 0) {
            this.currentSpeed = 0;
        }

        console.log(
            `${this.brand} ${this.model} : Braking! Speed is now ${this.currentSpeed} km/h`
        );
    }
}

class ElectricCar extends Car {
    private batteryPercentage: number;

    constructor(brand: string, model: string) {
        super(brand, model);
        this.batteryPercentage = 100;
    }

    chargeBattery(): void {
        this.batteryPercentage = 100;

        console.log(
            `${this.brand} ${this.model} : Battery percentage is ${this.batteryPercentage}%`
        );
    }

    // Method Overriding (Dynamic Polymorphism)
    accelerate(): void {
        if (!this.isEngineOn) {
            console.log(
                `${this.brand} ${this.model} : Cannot accelerate! Engine is off.`
            );
            return;
        }

        if (this.batteryPercentage <= 0) {
            console.log(
                `${this.brand} ${this.model} : Cannot accelerate! Battery dead.`
            );
            return;
        }

        this.batteryPercentage -= 10;
        this.currentSpeed += 15;

        console.log(
            `${this.brand} ${this.model} : Accelerating to ${this.currentSpeed} km/h. Battery at ${this.batteryPercentage}%`
        );
    }

    // Method Overriding (Dynamic Polymorphism)
    brake(): void {
        this.currentSpeed -= 15;

        if (this.currentSpeed < 0) {
            this.currentSpeed = 0;
        }

        console.log(
            `${this.brand} ${this.model} : Regenerative Braking! Speed is now ${this.currentSpeed} km/h`
        );
    }
}

// Parent reference -> Child object (Dynamic Polymorphism)
const myManualCar: Car = new ManualCar("Tata", "Harrier");

myManualCar.startEngine();
myManualCar.accelerate();
myManualCar.accelerate();
myManualCar.brake();
myManualCar.stopEngine();

console.log("-------------------------");

const myElectricCar: Car = new ElectricCar("Tesla", "Cyber Truck");

myElectricCar.startEngine();
myElectricCar.accelerate();
myElectricCar.accelerate();
myElectricCar.brake();
myElectricCar.stopEngine();

export { }