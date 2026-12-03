function calculateElectricityBills(customerName, unitsConsumed) {
    let finalBill = 0;

    if(unitsConsumed <= 50) {
        finalBill = unitsConsumed * 2;
    }

    else if(unitsConsumed <= 150) {
        finalBill = (50 * 2) + ((unitsConsumed - 50) * 3);
    }
    else{
        finalBill = (50 * 2) + (100 * 3) + ((unitsConsumed - 150) * 5);
    }
    console.log(`${customerName} your payable bill is $${finalBill}`);
}

calculateElectricityBills("Gad", 170);