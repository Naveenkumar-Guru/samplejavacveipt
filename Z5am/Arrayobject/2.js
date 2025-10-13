// arrayofObj
let employees = [
  { eid: 101, eName: "Naveen", eAddress: "Hyderabad", ePhNo: 9876543210 },
  { eid: 102, eName: "Manoj", eAddress: "Bangalore", ePhNo: 9123456789 },
  { eid: 103, eName: "jaya", eAddress: "Chennai", ePhNo: 9988776655 },
  { eid: 104, eName: "saravana", eAddress: "Mumbai", ePhNo: 9090909090 },
  { eid: 105, eName: "Bhavani", eAddress: "Pune", ePhNo: 9786543210 },
  { eid: 106, eName: "vamsi", eAddress: "Delhi", ePhNo: 9344556677 },
  { eid: 107, eName: "leela", eAddress: "Kolkata", ePhNo: 9011223344 },
];

//entire object
for (let Key in employees) {
  console.log(employees[Key]); //key means like eid
}
//only name
for (let key in employees) {
  console.log(employees[key].eName);
}

//For Each
employees.forEach((emp) => {
  console.log(emp.ePhNo, ":", emp.eName, "......>", emp);
});

//Map
employees.map((emps) => {
  console.log(emps.eAddress, ">>>>>", emps);
});

//filter
let filteEmpdata = employees.filter((emp) => emp.eid >= 106);
console.log(filteEmpdata);

//filter type 2 by using a function
let filterdata = employees.filter(function (emp) {
  return emp.eid <= 102;
});
console.log(filterdata);
