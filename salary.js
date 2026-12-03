function calculateSalary(employeeName, basicSalary){
    let bonus = 0.1;
    let tax = 0.05;
    let allowance = 100

    let finalSalary = (basicSalary * (1 + bonus) * (1 - tax) + allowance);
    console.log(`Employee ${employeeName} basicSalary is $${finalSalary}`);
}

calculateSalary("Gad", 3000);