class Car {
    protected brand: string;
    protected model: string;
    protected isEngineOn: boolean;
    protected currentSpeed: number;

    constructor(b: string, m: string) {
        this.brand = b;
        this.model = m;
        this.isEngineOn = false;
        this.currentSpeed = 0;
    }

    // Common methods for all cars
    public startEngine(): void {
        this.isEngineOn = true;
        console.log(
            `${this.brand} ${this.model} : Engine has started.`
        );
    }

    public stopEngine(): void {
        this.isEngineOn = false;
        this.currentSpeed = 0;

        console.log(
            `${this.brand} ${this.model} : Engine has been turned off.`
        );
    }

    public accelerate(): void {
        if (!this.isEngineOn) {
            console.log(
                `${this.brand} ${this.model} : Cannot accelerate since the engine is off.`
            );
            return;
        }

        this.currentSpeed += 20;

        console.log(
            `${this.brand} ${this.model} : Accelerating to ${this.currentSpeed} km/h`
        );
    }

    public brake(): void {
        this.currentSpeed -= 20;

        if (this.currentSpeed < 0) {
            this.currentSpeed = 0;
        }

        console.log(
            `${this.brand} ${this.model} : Brakes applied! Speed is now ${this.currentSpeed} km/h`
        );
    }
}

class ManualCar extends Car {
    private currentGear: number;

    constructor(b: string, m: string) {
        super(b, m);
        this.currentGear = 0;
    }

    // Specific method to ManualCar
    public shiftGear(gear: number): void {
        this.currentGear = gear;

        console.log(
            `${this.brand} ${this.model} : Shifted to gear ${this.currentGear}`
        );
    }
}

class ElectricCar extends Car {
    private batteryPercentage: number;

    constructor(b: string, m: string) {
        super(b, m);
        this.batteryPercentage = 100;
    }

    // Specific method to ElectricCar
    public chargeBattery(): void {
        this.batteryPercentage = 100;

        console.log(
            `${this.brand} ${this.model} : Battery percentage is ${this.batteryPercentage}`
        );
    }
}

// Main
const myManualCar = new ManualCar("Tata", "Harrier");

myManualCar.startEngine(); // Inherited from Car
myManualCar.shiftGear(1);  // Specific to ManualCar
myManualCar.accelerate();
myManualCar.brake();
myManualCar.stopEngine();

console.log("-------------------------");

const myElectricCar = new ElectricCar("Tesla", "Cyber Truck");

myElectricCar.startEngine();   // Inherited from Car
myElectricCar.chargeBattery(); // Specific to ElectricCar
myElectricCar.accelerate();
myElectricCar.brake();
myElectricCar.stopEngine();