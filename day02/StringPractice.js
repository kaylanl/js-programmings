let school = "CYDEO School";

for (let i = 0; i < school.length; i++) {
  console.log(school[i]);
}

console.log("-----------------");

let str = "python python";
//str = str.replace("python", "javascript");
str = str.replace(/python/g, "javascript"); //g: global flag
console.log(str);

let email = "cydeoschool@gmail.com";
console.log(email);
let domain = email.substring(email.indexOf("@") + 1, email.lastIndexOf("."));
console.log(domain);

console.log("-----------------");

let employeeName = "James";
console.log(`My name is ${employeeName}`);

let dropdownOptions = ["Option 1", "Option 2", "Option 3"];

for(let each of dropdownOptions){
    console.log(`Dropdown option: ${each}`);
}
console.log(dropdownOptions.length ===3);