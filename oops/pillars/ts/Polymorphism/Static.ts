// Compile time polymorphism

class Car {
    private brand: string;
    private model: string;
    private currentSpeed: number;

    constructor(brand: string, model: string) {
        this.brand = brand;
        this.model = model;
        this.currentSpeed = 0;
    }

    /*
      TypeScript doesn't support multiple implementations
      like C++.

      We declare overload signatures first,
      then write ONE implementation.
    */

    accelerate(): void;
    accelerate(increment: number): void;
    accelerate(increment: number, times: number): void;

    accelerate(increment?: number, times?: number): void {
        // accelerate()
        if (increment === undefined) {
            this.currentSpeed += 20;

            console.log(
                `${this.brand} ${this.model} : Accelerating to ${this.currentSpeed} km/h`
            );

            return;
        }

        // accelerate(40)
        if (times === undefined) {
            this.currentSpeed += increment;

            console.log(
                `${this.brand} ${this.model} : Accelerating by ${increment} km/h. Current speed = ${this.currentSpeed} km/h`
            );

            return;
        }

        // accelerate(15, 3)
        this.currentSpeed += increment * times;

        console.log(
            `${this.brand} ${this.model} : Accelerated ${times} times. Current speed = ${this.currentSpeed} km/h`
        );
    }
}

const myCar = new Car("Tata", "Harrier");

// TypeScript chooses the correct overload
myCar.accelerate();

myCar.accelerate(40);

myCar.accelerate(15, 3);