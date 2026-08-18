    // Ex1 - Using for
    function powerArray(arr){
        let result=[];

        for (let i = 0; i < arr.length; i++) {
            result[i]= 2**(arr[i])
            


    }
    return result
        
    }

    let Arr=[1,2,3];
    console.log(powerArray(Arr));


// Ex1 - Using forEach

function powerArrayForEach(arr) {

    let result = [];

    arr.forEach(function(element) {
        
        result.push(2**element)


    });

    return result
}


console.log(powerArrayForEach(Arr))


// Ex1 - Using map

function powerArrayMap(arr) {

    let result = arr.map(function(element) {

        return 2**element

    });

    return result;
}

console.log(Arr);



// Ex2

function checkNumbers(arr) {

    let result = arr.map(function(element) {

        if(typeof element!="number"){
            return "N/A"
        }
        else if(element%2==0){
            return "Even"
        }

        else{
            return "Odd"
        }

    });

    return result;
}

let arr2 = [1, 2, 3, "Rawan"];

console.log(checkNumbers(arr2)) 



// Ex3

function displayElements(arr) {

    arr.forEach(function(element) {

        console.log(element)

    });

}

let names = ["Rawan", "Wesam", "Hind", "Muhammad", "Esraa", "Dareen"];

displayElements(names)


// Ex4

function fizzbuzz(arr) {

    let result = arr.map(function(element) {
        if(element%3==0 && element%5==0){
            return " Fizz Buzz"
        }
        else if(element%3==0){
            return " Fizz"
        }
        else if(element%5==0){
            return " Buzz"

        }

        else return element



    });

    return result;
}
let arr3=[3,4,5,15,9]
console.log(fizzbuzz(arr3))
