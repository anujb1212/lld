#include <iostream>
#include <string>

using namespace std;

class Car
{
protected:
    string brand;
    string model;
    bool isEngineOn;
    int currentSpeed;

public:
    Car(string brand, string model)
    {
        this->brand = brand;
        this->model = model;
        isEngineOn = false;
        currentSpeed = 0;
    }

    // Common methods for all cars
    void startEngine()
    {
        isEngineOn = true;
        cout << brand << " " << model << " : Engine has started." << endl;
    }

    void stopEngine()
    {
        isEngineOn = false;
        currentSpeed = 0;
        cout << brand << " " << model << " : Engine has been turned off." << endl;
    }

    virtual void accelerate() = 0; // Abstract method for Dynamic Polymorphism

    virtual void brake() = 0; // Abstract method for Dynamic Polymorphism

    virtual ~Car() {} // Virtual Destructor
};

class ManualCar : public Car
{
private:
    int currentGear; // Specific to ManualCar

public:
    ManualCar(string brand, string model) : Car(brand, model)
    {
        currentGear = 0;
    }

    // Specific method to ManualCar
    void shiftGear(int gear)
    {
        currentGear = gear;
        cout << brand << " " << model << " : Shifted to gear " << currentGear << endl;
    }

    // Method Overriding (accelerate) - Dynamic Polymorphism
    void accelerate()
    {
        if (!isEngineOn)
        {
            cout << brand << " " << model << " : Cannot acclelerate! Engine is off." << endl;
            return;
        }
        currentSpeed += 20;
        cout << brand << " " << " : Acclelrating to" << currentSpeed << " km/h" << endl;
    }

    // Method Overriding (brake) - Dynamic Polymorphism
    void brake()
    {
        currentSpeed -= 20;
        if (currentSpeed < 0)
            currentSpeed = 0;
        cout << brand << " " << model << " : Braking! Speed is now " << currentSpeed << " km/h" << endl;
    }
};

class ElectricCar : public Car
{
private:
    int batteryPercentage; // Specific to ElectricCar

public:
    ElectricCar(string brand, string model) : Car(brand, model)
    {
        this->batteryPercentage = 100;
    }

    // Specific method to ElectricCar
    void chargeBattery()
    {
        batteryPercentage = 100;
        cout << brand << " " << model << " : Battery percentage is " << batteryPercentage << endl;
    }

    // Method Overriding (accelerate) - Dynamic Polymorphism
    void accelerate()
    {
        if (!isEngineOn)
        {
            cout << brand << " " << model << " : Cannot acclelerate! Engine is off." << endl;
            return;
        }
        if (batteryPercentage <= 0)
        {
            cout << brand << " " << model << " : Cannot Accelerate! Battery dead " << endl;
        }
        batteryPercentage -= 10;
        currentSpeed += 15;
        cout << brand << " " << model << " : Accelerating to " << currentSpeed << " km/h. Battery at " << batteryPercentage << "%" << endl;
    }

    // Method Overriding (brake) - Dynamic Polymorphism
    void brake()
    {
        currentSpeed -= 15;
        if (currentSpeed < 0)
            currentSpeed = 0;
        cout << brand << " " << model << " : Regenerating Braking! Speed is now " << currentSpeed << " km/h" << endl;
    }
};

int main()
{
    Car *myManualCar = new ManualCar("Tata", "Harrier");
    myManualCar->startEngine(); // Accessed through parent class Car
    myManualCar->accelerate();  // Diff behaviour
    myManualCar->accelerate();  // Diff behaviour
    myManualCar->brake();
    myManualCar->stopEngine();

    delete myManualCar;

    cout << "-------------------------" << endl;

    Car *myElectricCar = new ElectricCar("Tesla", "Cyber Truck");
    myElectricCar->startEngine(); // Accessed through parent class Car
    myElectricCar->accelerate();  // Diff behaviour
    myElectricCar->accelerate();  // Diff behaviour
    myElectricCar->brake();
    myElectricCar->stopEngine();

    delete myElectricCar;

    return 0;
};
