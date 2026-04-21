// 1 
function removeSpaces(string: string): string {
     let array = string.split(/\s+/);
     let newString = array.join('')
     return newString;
}

console.log(removeSpaces("Hello World!")); // HelloWorld!

// 2 
function capitalize(string: string): string {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

console.log(capitalize("typescript") ); // Typescript

// 3 
function minElement(array: number[]): number {
    let min = array[0];
    for(let num of array) {
        if(num < min) {
            min = num;
        }
    } return min;
}

console.log(minElement([3, 1, 7, 4]));// 1 