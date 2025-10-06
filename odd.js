//Q1 --->Sum of array
const inputQ1 = [1, 2, 3, 4, 5];
let totalQ1 = 0;
for (let i = 0; i < inputQ1.length; i++) {
  totalQ1 += inputQ1[i];
}
console.log("Q1 Total:", totalQ1);

// Q2--->>count odd or even numbers


let integers = [1, 2, 3, 4, 5, 6];

let evenCount = 0;
let oddCount = 0;

for (let i = 0; i < integers.length; i++) {
  if (integers[i] % 2 === 0) {
    console.log(integers[i] + " is even");
    evenCount++;
  } else {
    console.log(integers[i] + " is odd");
    oddCount++;
  }
}

console.log("Total even numbers: " + evenCount);
console.log("Total odd numbers:" + oddCount);
//Q3 capitalizeword
function capitalizeWords(str) {
    return str
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}
let str = "hello world from javascript";
console.log(capitalizeWords(str)); 

