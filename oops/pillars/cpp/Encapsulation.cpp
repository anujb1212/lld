#include <iostream>
#include <string>

using namespace std;

class SportsCar
{
private:
    // Characteristics
    string brand;
    string model;
    bool isEngineOn;
    int currentSpeed;
    int currentGear;
    string tyre;

public:
    // Declared in the constructor
    SportsCar(string b, string m)
    {
        this->brand = b;
        this->model = m;
        isEngineOn = false;
        currentSpeed = 0;
        currentGear = 0;
        tyre = "MRF";
    }

    // Getter for current speed
    int geyCurrentSpeed()
    {
        return this->currentSpeed;
    };

    // Getters and Setters for tyre (We can also change the tyre prop here)
    // Then why put it inside private ? Because we need control over the change. Like we can put validations etc.
    string getTyre()
    {
        return this->tyre;
    }

    string setTyre(string tyre)
    {
        // we can add validations here
        this->tyre = tyre;
    }

    // Behaviours => methods
    void startEngine()
    {
        isEngineOn = true;
        cout << brand << " " << model << " : Engine starts with a roar!" << endl;
    }

    void shiftGear(int gear)
    {
        if (!isEngineOn)
        {
            cout << brand << " " << model << " : Engine is off! Cannot shift gear" << endl;
            return;
        }
        currentGear = gear;
        cout << brand << " " << model << " : Shifted to gear" << currentGear << endl;
    }

    void accelerate()
    {
        if (!isEngineOn)
        {
            cout << brand << " " << model << " : Engine is off! Cannot accelerate" << endl;
            return;
        }
        currentSpeed += 20;
        cout << brand << " " << model << " : Accelerating to" << currentSpeed << " km/h" << endl;
    }

    void brake()
    {
        currentSpeed -= 20;
        if (currentSpeed < 0)
            currentSpeed = 0;

        cout << brand << " " << model << " : Applied brakes, speed is now" << currentSpeed << " km/h" << endl;
    }

    void stopEngine()
    {
        isEngineOn = false;
        currentGear = 0;
        currentSpeed = 0;
        cout << brand << " " << model << " : Engine turned off" << endl;
    }
};

int main()
{
    SportsCar *mySportsCar = new SportsCar("Ford", "Mustang");

    mySportsCar->startEngine();
    mySportsCar->shiftGear(1);
    mySportsCar->accelerate();
    mySportsCar->shiftGear(2);
    mySportsCar->accelerate();
    mySportsCar->brake();
    mySportsCar->stopEngine();

    // setting arbitrary value to speed
    // mySportsCar->currentSpeed = 1000; (Cannot do this)

    // We can read the props by getter function
    cout << "Current Speed of my sports car is set to " << mySportsCar->geyCurrentSpeed() << endl;

    delete mySportsCar;

    return 0;
};
