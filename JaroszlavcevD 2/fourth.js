// 1 
function removeSpaces(string) {
    var array = string.split(/\s+/);
    var newString = array.join('');
    return newString;
}
console.log(removeSpaces("Hello World!")); // HelloWorld!
// 2 
function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}
console.log(capitalize("typescript")); // Typescript
// 3 
function minElement(array) {
    var min = array[0];
    for (var _i = 0, array_1 = array; _i < array_1.length; _i++) {
        var num = array_1[_i];
        if (num < min) {
            min = num;
        }
    }
    return min;
}
console.log(minElement([3, 1, 7, 4])); // 1 
