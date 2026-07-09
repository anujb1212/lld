// Compile time polymorphism

#include <iostream>
#include <string>

using namespace std;

class Car
{
private:
    string brand;
    string model;
    int currentSpeed;

public:
    Car(string brand, string model)
    {
        this->brand = brand;
        this->model = model;
        currentSpeed = 0;
    }

    // Function Overloading (Static Polymorphism)

    // Accelerate by default amount
    void accelerate()
    {
        currentSpeed += 20;
        cout << brand << " " << model
             << " : Accelerating to "
             << currentSpeed << " km/h" << endl;
    }

    // Accelerate by custom amount
    void accelerate(int increment)
    {
        currentSpeed += increment;
        cout << brand << " " << model
             << " : Accelerating by "
             << increment
             << " km/h. Current speed = "
             << currentSpeed << " km/h" << endl;
    }

    // Accelerate multiple times
    void accelerate(int increment, int times)
    {
        currentSpeed += increment * times;

        cout << brand << " " << model
             << " : Accelerated "
             << times
             << " times. Current speed = "
             << currentSpeed
             << " km/h" << endl;
    }
};

int main()
{
    Car myCar("Tata", "Harrier");

    // Compiler decides which function to call
    myCar.accelerate();

    myCar.accelerate(40);

    myCar.accelerate(15, 3);

    return 0;
}