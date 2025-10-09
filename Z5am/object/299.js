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

//for...in
person.email = "naveen@123gmail";
for (let key in person) {
  console.log(key, ":---->", person[key]);
}

Object.keys(person).forEach((key) => {
  console.log(key + ":" + person[key]);
});
