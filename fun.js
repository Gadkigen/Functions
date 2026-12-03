function calculateFinalPrice(ItemName, Price) {
    let discount = 0.2;
    let taxRate = 0.1;
    let deliveryFee = 5;

    let total = (Price * (1-discount) * (1+taxRate) + deliveryFee);
    console.log(`The final price for ${ItemName} is $${Price}`);
}

calculateFinalPrice("laptop", 208);