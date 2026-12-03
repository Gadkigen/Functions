function calculateShoppingBill(customerName,PurchaseAmount,isMember) {
    let taxRate = 0.16;
    let deliveryFee = 0;
    let discountRate = 0;
    let memberdiscountRate = 0.05;
    let finalbill = 0;
    

    if(PurchaseAmount <= 500) {
        discountRate = 0;
        deliveryFee = 50;
    }
    else if(PurchaseAmount <= 1000) {
        discountRate = 0.05;
        deliveryFee = 0;
    }
    else{
        discountRate = 0.15;
        deliveryFee = 0;
    }

    //calculate discountRate
    let discountAmount = PurchaseAmount * discountRate;

    //purchaseAfter discount
    let PurchaseAfterDiscount = PurchaseAmount - discountAmount;

    let memberdiscount = 0;
    if(isMember == true){
        memberdiscount = PurchaseAfterDiscount * memberdiscountRate;
    }


    //calculate member discountAmount
    let amountAfterAllDiscount = PurchaseAfterDiscount - memberdiscount;
    
    //taxAmount
    let taxAmount = amountAfterAllDiscount * taxRate;

    //calculate Finalbill
    finalbill = amountAfterAllDiscount + taxAmount + deliveryFee;


    console.log(`
        Customer: ${customerName},
        Purchase Amount: $${PurchaseAmount},
        Discount: $${discountAmount},
        Amount After Discount: $${PurchaseAfterDiscount},
        Tax: $${taxAmount},
        Delivery Fee: $${deliveryFee},
        Final Bill: $${finalbill.toFixed(2)}
        `);
}

calculateShoppingBill("Kigen Rutoo", 3000, false);