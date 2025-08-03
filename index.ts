//Basic Types
let age: number = 25 
let hobby: string ="soccer"
let isAdult: boolean = true
let fruit: any = "apple"

//Arrays
let fruits: string[] = ["Apple", "Orange"]
let arr: any[] = [22, "a", true]
let numArr: number[][] = [[1], [2]] 

//Tuples
let employee: [number, string] = [1, "Jack"]
let employees: [number, string][] = [
    [2, "Sarah"], 
    [3, "Jack"]
]

// Custom types
type Car = {
     brand: string, 
       year: number
}

//Interface 
interface Car1 {
      brand: string,
      year: number
}
 
let newCar: Car1 = {
    brand: "Lexus",
    year: "2020"
}

//Union
let x: string | number = 22
type occupation = "employed" | "student"
let jackOccupation: occupation = "student"

//Type Assertion
let y: any = "a"
y = <number> 22

//Functions
function add(x:number, y:number): number {
    return x + y 
}

function sayHi():void {
    console.log("Hi")
}

//Generics
function copyArr<T>(arr: T[]): T[] {
    return [...arr]
}   // the "T" is a placeholder

let numCopy = copyArr<number>([1, 2, 3])
let strCopy = copyArr<string>(["1, 2, 3"])

//Enums
enum Eyecolor {
    brown = "Common eye color", 
    blue = "Rare eye color",
    green = "Very rare eye color"
}

interface Student{
    name: string, 
    age: number,
    eyeColor: Eyecolor
} 

function displayStudent(student: Student): void {
     const info: string = student.name + "\n" + student.age + "\n" + student.eyeColor
     document.body.innerText = info 
}

displayStudent({
    name: "Jack",
    age: 20,
    eyeColor: Eyecolor.blue

})
