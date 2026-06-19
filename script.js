// Task 1: Employee Registration
let employeeName = "Chandu reddy";
const employeeId = "EMP101";
let department = "Development";
let salary = 50000;
let isPermanent = true;

console.log("Employee Details");
console.log("----------------");
console.log(`Name       : ${employeeName}`);
console.log(`ID         : ${employeeId}`);
console.log(`Department : ${department}`);
console.log(`Salary     : ${salary}`);
console.log(`Permanent  : ${isPermanent}`);

// Task 2: Employee Skills
const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];
console.log("\nEmployee Skills");
console.log(`First Skill  : ${skills[0]}`);
console.log(`Third Skill  : ${skills[2]}`);
console.log(`Last Skill   : ${skills[skills.length - 1]}`);
console.log(`Total Skills : ${skills.length}`);

// Task 3: Company Object
const company = {
  companyName: "Tech Solutions",
  location: "Hyderabad",
  employees: 120,
  technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js"]
};
console.log("\nCompany Details");
console.log(`Company Name       : ${company.companyName}`);
console.log(`Location           : ${company.location}`);
console.log(`Second Technology  : ${company.technologies[1]}`);
console.log(`Total Technologies : ${company.technologies.length}`);

// Task 4: Salary Calculator
let basicSalary = 30000;
let bonus = 5000;
let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.10;
let finalSalary = totalSalary - tax;
console.log("\nSalary Calculator");
console.log(`Basic Salary : ${basicSalary}`);
console.log(`Bonus        : ${bonus}`);
console.log(`Total Salary : ${totalSalary}`);
console.log(`Tax (10%)    : ${tax}`);
console.log(`Final Salary : ${finalSalary}`);

// Task 5: Attendance Checker
let attendance = 92;
let examEligibility = attendance >= 75 ? "Eligible for Exam" : "Not Eligible";
console.log("\nAttendance Checker");
console.log(`Attendance : ${attendance}%`);
console.log(examEligibility);

// Task 6: Login Verification
let username = "admin";
let password = "12345";
console.log("\nLogin Verification");
if (username === "admin" && password === "12345") {
  console.log("Login Successful");
} else {
  console.log("Invalid Credentials");
}

// Task 7: Product Billing
const productName = "Laptop";
const productPrice = 45000;
const quantity = 2;
const totalBill = productPrice * quantity;
console.log("\nProduct Billing");
console.log(`Product  : ${productName}`);
console.log(`Price    : ${productPrice}`);
console.log(`Quantity : ${quantity}`);
console.log(`Total    : ${totalBill}`);

// Task 8: Increment & Decrement
let visitors = 100;
console.log("\nIncrement & Decrement");
console.log(`Original visitors      : ${visitors}`);
console.log(`Pre Increment (++visitors): ${++visitors}`); // increments first, then prints 101
console.log(`Post Increment (visitors++): ${visitors++}`); // prints 101, then increments to 102
console.log(`After Post Increment    : ${visitors}`);
console.log(`Pre Decrement (--visitors): ${--visitors}`); // decrements first, then prints 101
console.log(`Post Decrement (visitors--): ${visitors--}`); // prints 101, then decrements to 100
console.log(`After Post Decrement    : ${visitors}`);

// Task 9: Comparison Checker
console.log("\nComparison Checker");
console.log(10 == "10");    // true
console.log(10 === "10");   // false
console.log(20 != "20");    // false
console.log(20 !== "20");   // true
console.log(5 < 10);         // true
console.log(15 >= 20);       // false
console.log(100 <= 100);     // true

// Task 10: User Interaction
const employeeNameInput = prompt("Enter Employee Name:");
const employeeAgeInput = prompt("Enter Employee Age:");
const joinCompany = confirm("Do you want to join our company?");
if (joinCompany) {
  alert(`Welcome ${employeeNameInput}`);
} else {
  alert("Thank You");
}