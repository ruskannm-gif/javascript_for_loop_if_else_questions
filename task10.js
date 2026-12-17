
for (let i = 1; i <= 10; i++) {

    let amount = Math.floor(Math.random() * 100001);

    if (amount === 0) {
        console.log("Transaction " + i + ": Invalid Amount");
    }
    else if (amount <= 50000) {
        console.log("Transaction " + i + ": Withdrawal Allowed");
    }
    else {
        console.log("Transaction " + i + ": Limit Exceeded");
    }

}
