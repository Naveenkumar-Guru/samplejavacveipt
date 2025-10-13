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
//6 forEach
employees.forEach((e) => {
  console.log(`Carid:-${e.eid}`);
});
//7 sort
let empAsc = employees.sort((a, b) => b.salary - a.salary);
console.log(empAsc);

//8 findIndex()
employees.findIndex((emp) => emp.eid === 103);

// 9 some
let hasHighSalary = employees.some((emp) => emp.salary >= 90000);
console.log("Any employee with salary > 90000?", hasHighSalary);

// 10every
let allInIT = employees.every((emp) => emp.department === "IT");
console.log("All employees in IT?", allInIT);

//8 adding new emp
let newEmployee = {
  eid: 110,
  name: "Vinod",
  department: "HR",
  designation: "Recruiter",
  salary: 42000,
  location: "Bangalore",
  email: "vinod@company.com",
  phone: 9123456789,
  joinDate: "2024-02-15",
};

// Updated employees array
let updatedEmployees = [...employees, newEmployee];
console.log("Updated Employees:", updatedEmployees);

// Extract all employee IDs
let allEmployeeIds = updatedEmployees.map((emp) => emp.eid);
console.log("All Employee IDs:", allEmployeeIds);

//11 split
let allEmails = employees.flatMap((emp) => emp.email.split(","));
console.log("All Emails:", allEmails);
