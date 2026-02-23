//hw7.1
// function removeFromArray(str, arrayToDelete) {
//     let result = str;

//     for (let i = 0; i < arrayToDelete.length; i++) {
//         result = result.replaceAll(arrayToDelete[i], '');
//     }

//     return result;
// }

// console.log(removeFromArray("hello world", ['l', 'd']));

//hw7.2
// const mixedData = [1, 8, 56, true, NaN, 'string', null, undefined, 0, -5];

// function average(mixedData) {
//     let sum = 0;
//     let count = 0;

//     mixedData.forEach(element => {
//         if (typeof element === 'number' && !isNaN(element)) {
//             sum += element;
//             count++;
//         }
//     });

//     return count === 0 ? 0 : sum / count;
// }

// console.log(average(mixedData));


//hw7.3
function removeElement(array, item) {
    let index;

    while ((index = array.indexOf(item)) !== -1) {
        array.splice(index, 1);
    }
}

const array = [1, 3, 4, 6, 2, 5, 7];

removeElement(array, 4);

console.log(array); 