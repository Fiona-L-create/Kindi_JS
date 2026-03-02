let salary =5999;
if (salary <= 5999) {
    console.log("Monthly Contribution: 150.00");
} else if (salary >= 6000 && salary <= 7999) {
    console.log("Monthly Contribution: 300.00");
} else if (salary >= 8000 && salary <= 11999) {
    console.log("Monthly Contribution: 400.00");
} else if (salary >= 12000 && salary <= 14999) {
    console.log("Monthly Contribution: 500.00");
} else if (salary >= 15000 && salary <= 19999) {
    console.log("Monthly Contribution: 600.00");
} else if (salary >= 20000 && salary <= 24999) {
    console.log("Monthly Contribution: 750.00");
} else if (salary >= 25000 && salary <= 29999) {
    console.log("Monthly Contribution: 850.00");
} else if (salary >= 30000 && salary <= 49999) {
    console.log("Monthly Contribution: 1000.00");
} else if (salary >= 50000 && salary <= 99999) {
    console.log("Monthly Contribution: 1500.00");
} else {
    console.log("Monthly Contribution: 2000.00");
}