let numbers = [];


function insertNumber() {

    let input =
        document.getElementById("numberInput");

    let value =
        input.value;


    if (value === "") {
        alert("Please enter a number.");
        return;
    }


    let number = Number(value);


    numbers.push(number);


    input.value = "";


    displayNumbers();
    calculateResults();
}


function displayNumbers() {

    let list =
        document.getElementById("numberList");


    list.innerHTML = "";


    for (let i = 0; i < numbers.length; i++) {

        let numberElement =
            document.createElement("div");

        numberElement.textContent =
            numbers[i];

        list.appendChild(numberElement);
    }
}


function calculateResults() {

    if (numbers.length === 0) {

        document.getElementById("sum").textContent = "";
        document.getElementById("highest").textContent = "";
        document.getElementById("lowest").textContent = "";

        return;
    }


    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }


    let highest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {

        if (numbers[i] > highest) {
            highest = numbers[i];
        }
    }


    let lowest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {

        if (numbers[i] < lowest) {
            lowest = numbers[i];
        }
    }


    document.getElementById("sum").textContent =
        sum;

    document.getElementById("highest").textContent =
        highest;

    document.getElementById("lowest").textContent =
        lowest;
}


function deleteAll() {

    numbers = [];


    document.getElementById("numberList").innerHTML = "";


    document.getElementById("sum").textContent = "";
    document.getElementById("highest").textContent = "";
    document.getElementById("lowest").textContent = "";


    document.getElementById("numberInput").value = "";
}