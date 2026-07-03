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
    Car(string b, string m)
    {
        this->brand = b;
        this->model = m;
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

    void accelerate()
    {
        if (!isEngineOn)
        {
            cout << brand << " " << model << " : Cannot accelerate since the engine is off." << endl;
            return;
        }
        currentSpeed += 20;
        cout << brand << " " << model << " : Accelerating to" << currentSpeed << "km/h" << endl;
    }

    void brake()
    {
        currentSpeed -= 20;
        if (currentSpeed < 0)
            currentSpeed = 0;
        cout << brand << " " << model << " : Brakes applied ! Speed is now" << currentSpeed << "km/h" << endl;
    }

    virtual ~Car() {}
};

class ManualCar : public Car
{
private:
    int currentGear; // Specific to ManualCar

public:
    ManualCar(string b, string m) : Car(b, m)
    {
        currentGear = 0;
    }

    // Specific method to ManualCar
    void shiftGear(int gear)
    {
        currentGear = gear;
        cout << brand << " " << model << " : Shifted to gear " << currentGear << endl;
    }
};

class ElectricCar : public Car
{
private:
    int batteryPercentage; // Specific to ElectricCar

public:
    ElectricCar(string b, string m) : Car(b, m)
    {
        batteryPercentage = 100;
    }

    // Specific method to ElectricCar
    void chargeBattery()
    {
        batteryPercentage = 100;
        cout << brand << " " << model << " : Battery percentage is " << batteryPercentage << endl;
    }
};

int main()
{
    ManualCar *myManualCar = new ManualCar("Tata", "Harrier");
    myManualCar->startEngine(); // Accessed through parent class Car
    myManualCar->shiftGear(1);  // Specific to ManualCar
    myManualCar->accelerate();
    myManualCar->brake();
    myManualCar->stopEngine();

    delete myManualCar;

    cout << "-------------------------" << endl;

    ElectricCar *myElectricCar = new ElectricCar("Tesla", "Cyber Truck");
    myElectricCar->startEngine();   // Accessed through parent class Car
    myElectricCar->chargeBattery(); // Specific to ElectricCar
    myElectricCar->accelerate();
    myElectricCar->brake();
    myElectricCar->stopEngine();

    delete myElectricCar;

    return 0;
};
