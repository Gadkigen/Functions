function calculateEmployeeSalary(employeeName,basicSalary) {
    let bonusRate = 0;
    let taxRate = 0;
    let allowance = 150

    if(basicSalary <= 1000) {
        bonusRate = 0.05;
        taxRate = 0.02;
    }
    else if(basicSalary <= 3000) {
        bonusRate = 0.1;
        taxRate = 0.05;
    }
    else{
        bonusRate = 0.15;
        taxRate = 0.1;
    }

    //calculate bonusRate
    let bonusAmount = basicSalary * bonusRate;

    //salary after bonus
    let salaryAfterBonus = basicSalary + bonusAmount;

    //calculate taxamount
    let taxAmount = salaryAfterBonus * taxRate;

    //calculate finalSalary
    let finalSalary = salaryAfterBonus - taxAmount + allowance;


    console.log(`
        Employee: ${employeeName},
        Basic Salary: $${basicSalary.toFixed(2)},
        Tax: $${taxAmount.toFixed(2)},
        Allowance: $${allowance.toFixed(2)},
        Final Salary: $${finalSalary.toFixed(2)}
        `);
}

calculateEmployeeSalary("Kigen Gad", 3500);