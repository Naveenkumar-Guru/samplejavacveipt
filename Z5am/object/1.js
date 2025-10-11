//create objects
let person = {
  Name: "Naveen kumar",
  email: "naveennani123@gmail.com",
  profession: "Developer",
};
// Display the whole object
console.log(person);

//Accessing a property
console.log(person.profession);

// Modifying a property
person.Name = "YANAMANDALA NAVEEN KUMAR";
console.log(person.Name);

//Add new keys (properties)
person.age = "25";
person.city = "Hyd";
console.log(person);
//delete keys
delete person.city;
console.log(person);

// 2 for...in
person.email = "naveen@123gmail";
for (let key in person) {
  console.log(key, ":---->", person[key]);
}

//3 object.keys
Object.keys(person).forEach((key) => {
  console.log(key, ":", person[key]);
});

//4 Nested objects
let student = {
  sName: "jaya",
  sAddress: "tpt",
  sEmail: "jaya@123gmail.com",
  sPhNo: 9876543210,
  sMarks: {
    java: 50,
    python: 60,
  },
};
console.log(student.sEmail);
console.log(student.sMarks.java);

// 5 object destructuring
let employee = {
  eName: "Kiran Reddy",
  eAddress: "Tirupati",
  ePhNo: "123456789",
};
let = { eName, eAddress, ePhNo } = employee;
let = { eName: eName, eAddress: eAddress, ePhNo: ePhNo } = employee;
console.log(employee.ePhNo);

//6 Destructuring a Nested Object
userdata = {
  userID: "101",
  userName: "jaya",
  userMobileNo: "9876543210",
  PersonalInfo: {
    Email: "Jaya123@gmail.com",
    Password: "123abc",
  },
};
let = {
  userID,
  userName,
  userMobileNo,
  PersonalInfo: { Email, Password },
} = userdata;

console.log(userdata.PersonalInfo.Password);
