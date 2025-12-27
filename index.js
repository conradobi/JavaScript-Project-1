// // Return the Sum of Two Numbers

// const { use } = require("react");

// // function sumofTwoNumbers(a, b) {
// //   return a + b;
// // }

// // console.log(sumofTwoNumbers(3, 2));
// // // Return the Remainder from Two Numbers

// // function remainder(a, b) {
// //   return a % b;
// // }

// // 60sec = 1min
// // 60min = 1hr

// /*

// 2hrs = 2 * 60 = 120 min

// 120 min = 120 * 60 = 7200 sec

// */

// // function addUp(num) {
// //   let sum = 0;
// //   for (let i = 0; i < num + 1; i++) {
// //     sum = sum + i;
// //   }
// //   return sum;
// // }

// // console.log(addUp(600));

// // function timeForMilkAndCookies(date) {

// // }

// // console.log(timeForMilkAndCookies());

// // Find the Smallest and Biggest Numbers

// // function minMax(arr) {
// //   //   let min = arr[0];
// //   //   let max = arr[0];

// //   //   arr.forEach((element) => {
// //   //     if (element < min) {
// //   //       min = element;
// //   //     }
// //   //     if (element > max) {
// //   //       max = element;
// //   //     }
// //   //     return [min, max];
// //   //   });

// // }

// // function minMax(arr) {
// //   let min = arr[0];
// //   let max = arr[0];
// //   for (let i = 0; i < arr.length; i++) {
// //     if (min > arr[i]) {
// //       min = arr[i];
// //     }
// //     if (max < arr[i]) {
// //       max = arr[i];
// //     }
// //   }
// //   return [min, max];
// // }
// let arr1 = [3, 4];

// let arr2 = [5, 6];

// let combine = [...arr1, ...arr2];

// console.log(combine);

// let users = { names: "conrad", country: "nigeria" };

// let combineObj = { ...users, country: "USA" };

// console.log(combineObj);

let numbers = [1, 2, 3, 4, 5];

// map method

// let multiplied = numbers.map((number) => number * 2);

// console.log(multiplied);

// filter method

// let filerEd = numbers.filter((number) => numbers % 2 === 0);

// console.log(filerEd);

// some method

// let someDefined = numbers.some((number) => number > 4);
// console.log(someDefined);

// let x = [6, 8, 9, 19];

// let mapped = x.map((num) => num / 2);

// console.log(mapped);

// Given two numbers, return true if the sum of both numbers is less than 100. Otherwise return false.

// function lessThan100(num1, num2) {
//   let sum = num1 + num2;

//   if (sum < 100) {
//     return false;
//   }
// }

// console.log(lessThan100(20, 30));

// Create a function that takes two numbers as arguments and returns their sum.

// function addition(a, b) {
//   return a + b;
// }

// console.log(addition(3, 2));

//Create a function that takes a number as an argument, increments the number by +1 and returns the result.

// function addition(a) {
//   return a + 1;
// }

// console.log(addition(0));

// Write a function that converts hours into seconds.
// 60 sec = 1 min
// 60 min = 1 hr

// function convertToSeconds(hours) {
//   return hours * 60 * 60;
// }

// console.log(convertToSeconds(2));

// Create a function that takes voltage and current and returns the calculated power.

// let power = (voltage, current) => {
//   return voltage * current;
// };

// console.log(power(10, 4));

// Create a function that takes an array containing only numbers and return the first element.

function firstElement(array) {
  return array[0];
}
console.log(firstElement([80, 5, 100]));
