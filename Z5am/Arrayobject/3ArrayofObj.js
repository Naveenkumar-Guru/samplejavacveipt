let employees = [
  {
    eid: 101,
    name: "Naveen Kumar",
    department: "IT",
    designation: "Frontend Developer",
    salary: 50000,
    location: "Hyd",
    email: "naveen.kumar@company.com",
    phone: 9876543210,
    joinDate: "2023-05-10",
  },
  {
    eid: 102,
    name: "Manoj",
    department: "HR",
    designation: "HR Executive",
    salary: 60000,
    location: "Bng",
    email: "manoj@company.com",
    phone: 9123456789,
    joinDate: "2022-08-15",
  },
  {
    eid: 103,
    name: "Bhavani",
    department: "Finance",
    designation: "Accountant",
    salary: 70000,
    location: "puna",
    email: "bhavani@company.com",
    phone: 9988776655,
    joinDate: "2021-11-20",
  },
  {
    eid: 104,
    name: "Saravana",
    department: "IT",
    designation: "Backend Developer",
    salary: 80000,
    location: "Bng",
    email: "saravana@company.com",
    phone: 9090909090,
    joinDate: "2023-02-01",
  },

  {
    eid: 105,
    name: "Jaya ",
    department: "IT",
    designation: "UI/UX Designer",
    salary: 90000,
    location: "Hyd",
    email: "jaya.lakshmi@company.com",
    phone: 9786543210,
    joinDate: "2023-01-05",
  },
];

// top 5 most used are usually:
// map(), filter(), find(), reduce(), sort()

//1.map
let empMaping = employees.map((emp) => {
  console.log(emp);
});

//2.filter department, location, salary
let filteEmpdata = employees.filter(
  (emp) => emp.location === "Hyd" || emp.salary >= 65000
);
console.log(filteEmpdata);

//3.find
let empdata = employees.find((emp) => emp.eid === 102);
console.log(empdata);

//4.for Each

employees.forEach((emp) => {
  console.log(emp.location);
});

//5.reduce()

let totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
console.log(totalSalary);
