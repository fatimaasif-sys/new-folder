
const numbers = [10, 20, 30, 40];
const multiplied = numbers.map(num => num * 2);
console.log(multiplied); // [20, 40, 60, 80]

let studentsnames = ["Ali", "Zeeshan"];
studentsnames.forEach((name) => {
  console.log(name);
});

// DOM manipulation
const resultRef = document.getElementById("result");
resultRef.innerText = "Today Lhr weathwr is 40 degree";

const chasisRef = document.getElementById("Chasis");
console.log(chasisRef.innerText); // 23234454

// Button functions
function sayGreet() {
  alert("I am working");
}

function changeName() {
  const nameRef = document.getElementById("name");
  nameRef.innerText = "Ali";
}
