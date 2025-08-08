// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function make_avg(numbers){
    let sum = 0;
    for(const number of numbers){
        sum = sum + number;
    };
    console.log("The array of sum is:",sum)
    const result = sum / numbers.length;
    return result;
};

const numbers =[10,20,30];
const result = make_avg(numbers);
console.log("Avager of the Sum:",result);
