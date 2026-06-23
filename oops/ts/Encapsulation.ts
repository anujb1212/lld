class SportsCar {
    // Characteristics
    private brand: string;
    private model: string;
    private isEngineOn: boolean;
    private currentSpeed: number;
    private currentGear: number;
    private tyre: string;

    // Constructor
    constructor(b: string, m: string) {
        this.brand = b;
        this.model = m;
        this.isEngineOn = false;
        this.currentSpeed = 0;
        this.currentGear = 0;
        this.tyre = "MRF";
    }

    // Getter for current speed
    public getCurrentSpeed(): number {
        return this.currentSpeed;
    }

    // Getter for tyre
    public getTyre(): string {
        return this.tyre;
    }

    // Setter for tyre
    public setTyre(tyre: string): void {
        // We can add validations here
        this.tyre = tyre;
    }

    // Behaviours => methods
    public startEngine(): void {
        this.isEngineOn = true;
        console.log(
            `${this.brand} ${this.model} : Engine starts with a roar!`
        );
    }

    public shiftGear(gear: number): void {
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

    public accelerate(): void {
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

    public brake(): void {
        this.currentSpeed -= 20;

        if (this.currentSpeed < 0) {
            this.currentSpeed = 0;
        }

        console.log(
            `${this.brand} ${this.model} : Applied brakes, speed is now ${this.currentSpeed} km/h`
        );
    }

    public stopEngine(): void {
        this.isEngineOn = false;
        this.currentGear = 0;
        this.currentSpeed = 0;

        console.log(`${this.brand} ${this.model} : Engine turned off`);
    }
}

const mySportsCar = new SportsCar("Ford", "Mustang");

mySportsCar.startEngine();
mySportsCar.shiftGear(1);
mySportsCar.accelerate();
mySportsCar.shiftGear(2);
mySportsCar.accelerate();
mySportsCar.brake();
mySportsCar.stopEngine();

// Error:
// mySportsCar.currentSpeed = 1000;
// Property 'currentSpeed' is private

console.log(
    `Current Speed of my sports car is set to ${mySportsCar.getCurrentSpeed()}`
);