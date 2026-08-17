console.log("JavaScript is Connected!");
const temperature = document.getElementById("temperature");
console.log(temperature.value);

const fromUnit = document.getElementById("fromunit");
const toUnit = document.getElementById("tounit");

console.log(fromUnit.value);
console.log(toUnit.value);

const convertBtn= document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
console.log(convertBtn);

convertBtn.addEventListener("click", function() {
    console.log("Convert button clicked!");
    console.log(temperature.value);
    console.log(fromUnit.value);
    console.log(toUnit.value);

    error.textContent = "";

    if (temperature.value === "") {
        error.textContent = "Please enter a temperature";
        return;
    }
    const value = Number(temperature.value);
    if (isNaN(value)) {
        error.textContent = "Please enter a valid number";
        return;
    }
    const fahrenheit = (value * 9 / 5) + 32;
    console.log(fahrenheit);
    console.log(typeof value);

    let unitSymbol;

    if (toUnit.value === "Celsius") {
        unitSymbol = "°C";
    }
    
    if (toUnit.value === "Fahrenheit") {
        unitSymbol = "°F";
    }
    
    if (toUnit.value === "Kelvin") {
        unitSymbol = "K";
    }

   
    if (fromUnit.value === "Celsius" && toUnit.value === "Fahrenheit") {
        const fahrenheit = (value * 9 / 5) + 32;
        result.textContent = "Result: " + parseFloat(fahrenheit.toFixed(2)) + " " + unitSymbol ;
    }

    else if (fromUnit.value === "Celsius" && toUnit.value === "Celsius") {
        result.textContent = "Result: " + parseFloat(value.toFixed(2)) + " " + unitSymbol;
    }

    else if (fromUnit.value === "Fahrenheit" && toUnit.value === "Fahrenheit") {
        result.textContent = "Result: " + parseFloat(value.toFixed(2)) + " " + unitSymbol;
    }

    else if (fromUnit.value === "Kelvin" && toUnit.value === "Kelvin") {
        result.textContent = "Result: " + parseFloat(value.toFixed(2)) + " " + unitSymbol;
    }

    else if (fromUnit.value === "Celsius" && toUnit.value === "Kelvin") {
        const kelvin = value + 273.15;
        result.textContent = "Result: " + parseFloat(kelvin.toFixed(2)) + " " + unitSymbol ;;
    }

    else if (fromUnit.value === "Fahrenheit" && toUnit.value === "Celsius") {
        const celsius = (value - 32) * 5 / 9;
        result.textContent = "Result: " + parseFloat(celsius.toFixed(2)) + " " + unitSymbol ;;
    }

    else if (fromUnit.value === "Fahrenheit" && toUnit.value === "Kelvin") {
        const kelvin = (value - 32) * 5 / 9 + 273.15;
        result.textContent = "Result: " + parseFloat(kelvin.toFixed(2)) + " " + unitSymbol ;;
    }

    else if (fromUnit.value === "Kelvin" && toUnit.value === "Celsius") {
        const celsius = value - 273.15;
        result.textContent = "Result: " + parseFloat(celsius.toFixed(2)) + " " + unitSymbol ;;
    }

    else if (fromUnit.value === "Kelvin" && toUnit.value === "Fahrenheit") {
        const fahrenheit = (value - 273.15) * 9 / 5 + 32;
        result.textContent = "Result: " + parseFloat(fahrenheit.toFixed(2)) + " " + unitSymbol ;;
    }

});

resetBtn.addEventListener("click", function() {
    console.log("Reset button clicked!");
    temperature.value = "";
    fromUnit.selectedIndex = 0;
    toUnit.selectedIndex = 0;
    result.textContent = "";
    error.textContent = "";
});

const result = document.getElementById("result");
const error = document.getElementById("error");