
for (let i = 1; i <= 10; i++) {

    let units = Math.floor(Math.random() * 100) + 1;

    let bill = 0;

    if (units <= 30) {
        bill = units * 10;
    }
    else if (units <= 60) {
        bill = units * 15;
    }
    else {
        bill = units * 20;
    }

    console.log("Customer: " + i);
    console.log("Units: " + units);
    console.log("Electricity Bill: Rs. " + bill);

}
