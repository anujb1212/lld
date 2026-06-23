// This is an abstract class, cannot be instantiated directly
abstract class Car {
    // Abstract methods that must be implemented by child classes
    abstract startEngine(): void;
    abstract shiftGear(gear: number): void;
    abstract accelerate(): void;
    abstract brake(): void;
    abstract stopEngine(): void;
}

// This is a child class inherited from the abstract class
class SportsCar extends Car {
    // Characteristics
    brand: string;
    model: string;
    isEngineOn: boolean;
    currentSpeed: number;
    currentGear: number;

    // Constructor
    constructor(b: string, m: string) {
        super(); // to call parent constructor (Car), earlier we would have used call() and pass context 'this' for the parent class => call(this, ...)
        this.brand = b;
        this.model = m;
        this.isEngineOn = false;
        this.currentSpeed = 0;
        this.currentGear = 0;
    }

    startEngine(): void {
        this.isEngineOn = true;
        console.log(`${this.brand} ${this.model} : Engine starts with a roar!`);
    }

    shiftGear(gear: number): void {
        if (!this.isEngineOn) {
            console.log(
                `${this.brand} ${this.model} : Engine is off! Cannot shift gear`
            );
            return;
        }

        this.currentGear = gear;
        console.log(
            `${this.brand} ${this.model} : Shifted to gear ${this.currentGear}`
        );
    }

    accelerate(): void {
        if (!this.isEngineOn) {
            console.log(
                `${this.brand} ${this.model} : Engine is off! Cannot accelerate`
            );
            return;
        }

        this.currentSpeed += 20;
        console.log(
            `${this.brand} ${this.model} : Accelerating to ${this.currentSpeed} km/h`
        );
    }

    brake(): void {
        this.currentSpeed -= 20;

        if (this.currentSpeed < 0) {
            this.currentSpeed = 0;
        }

        console.log(
            `${this.brand} ${this.model} : Applied brakes, speed is now ${this.currentSpeed} km/h`
        );
    }

    stopEngine(): void {
        this.isEngineOn = false;
        this.currentGear = 0;
        this.currentSpeed = 0;

        console.log(`${this.brand} ${this.model} : Engine turned off`);
    }
}

function main(): void {
    const myCar: Car = new SportsCar("Tata", "Harrier");

    myCar.startEngine();
    myCar.shiftGear(1);
    myCar.accelerate();
    myCar.shiftGear(2);
    myCar.accelerate();
    myCar.brake();
    myCar.stopEngine();
}

main();