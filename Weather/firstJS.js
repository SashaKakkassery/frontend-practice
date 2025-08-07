/*let cityName = prompt("Pick a major city: "); //city_name = input("Pick a major city: ")


let majorCities = ["chicago", "austin", "boston", "atlanta"]

console.log(majorCities)


*/

let numberSeven = Number(prompt("Enter number 7"));
let month = Number(prompt("enter birth month"));
let calculation = numberSeven * month;
calculation = calculation - 1;
calculation = calculation * 13;
document.write("Your bday is" + calculation)
