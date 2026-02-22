//hw7.1
function removeFromArray(str, arrayToDelete) {
    let result = str;

    for (let i = 0; i < arrayToDelete.length; i++) {
        result = result.replaceAll(arrayToDelete[i], '');
    }

    return result;
}

console.log(removeFromArray("hello world", ['l', 'd']));
