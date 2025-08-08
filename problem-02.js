// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

function myFunction(number){
    if(number % 2 == 0){
        const result = number / 2;
        console.log(number,"is a even number and divide with 2:");
        return result;
    }
    else{
        const result = number * 2;
        console.log(number, `is a odd number and multiply with 2:`);
        return result;
    }
};

const result = myFunction(6);
console.log("The result is:",result);