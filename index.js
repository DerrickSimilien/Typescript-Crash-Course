"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Basic Types
let age = 25;
let hobby = "soccer";
let isAdult = true;
let fruit = "apple";
//Arrays
let fruits = ["Apple", "Orange"];
let arr = [22, "a", true];
let numArr = [[1], [2]];
//Tuples
let employee = [1, "Jack"];
let employees = [
    [2, "Sarah"],
    [3, "Jack"]
];
let newCar = {
    brand: "Lexus",
    year: "2020"
};
//Union
let x = 22;
let jackOccupation = "student";
//Type Assertion
let y = "a";
y = 22;
//Functions
function add(x, y) {
    return x + y;
}
function sayHi() {
    console.log("Hi");
}
//Generics
function copyArr(arr) {
    return [...arr];
} // the "T" is a placeholder
let numCopy = copyArr([1, 2, 3]);
let strCopy = copyArr(["1, 2, 3"]);
//Enums
var Eyecolor;
(function (Eyecolor) {
    Eyecolor["brown"] = "Common eye color";
    Eyecolor["blue"] = "Rare eye color";
    Eyecolor["green"] = "Very rare eye color";
})(Eyecolor || (Eyecolor = {}));
function displayStudent(student) {
    const info = student.name + "\n" + student.age + "\n" + student.eyeColor;
    document.body.innerText = info;
}
displayStudent({
    name: "Jack",
    age: 20,
    eyeColor: Eyecolor.blue
});
//# sourceMappingURL=index.js.map