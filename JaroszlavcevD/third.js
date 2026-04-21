// 1 
function minNumber(array) {
   let min = array[0];
    for(let num of array) {
        if(num < min) {
            min = num;
        }
    } return min;
}

console.log(minNumber([3, 7, 2, 9, 5]) ); // 2
console.log(minNumber([-10, -3, -5, -2]) ); // -10

// 2 
function power(numOne, numTwo) {
    return Math.pow(numOne, numTwo)
}

console.log(power(2, 3)); // 8
console.log(power(5, 0) ); // 1

// 3
function digitCount(number) {
    return String(number).length;
}

console.log(digitCount(12345)); // 5
console.log(digitCount(100)); // 3

// 4
function absolute (num) {
    return Math.abs(num);
}

console.log(absolute(-5)); // 5
console.log(absolute(-3)); // 3

// 5
function divisors(num) {
    let array = [];
    for (let i = 1; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            array.push(i);
            if (i !== num / i) {
                array.push(num / i);
            }
        }
    }
    return array.sort((a, b) => a - b);
}

console.log(divisors(12)); //  [1, 2, 3, 4, 6, 12]
console.log(divisors(7)); // [1, 7]

