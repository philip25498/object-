/**
 * Employee Constructor Function
 * Creates an employee object with basic information and methods
 * @param {string} name - The employee's name
 * @param {number} age - The employee's age
 * @param {number} salary - The employee's salary in dollars
 */
var employee = function(name, age, salary ){ 
    this.name = name;
    this.age = age;
    this.salary = salary;
    
    /**
     * Displays employee information to the console
     * Prints name, age, and salary using template literals
     */
    this.getEmployeeInfo = function(){
        console.log(`Employee name is ${this.name}`);
         console.log(`Employee age is ${this.age}`);
         console.log(`Employee salary is ${this.salary}`);
    }
}

// Create first employee object for John
var emp1 = new employee("John", 30, 50000);

// Create second employee object for Jane
var emp2 = new employee("Jane", 25, 60000);     

// Display Jane's employee information
emp2.getEmployeeInfo();

// Display John's employee information
emp1.getEmployeeInfo();
