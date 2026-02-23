//  let a=5;
//     let b=6;
//     let c=3;

//     if(a>=b){
//         if(a>=c){
//             console.log("Grested is a");
//         }
//         else{
//             console.log("Greatest is c");
//         }    
//     }else{
//         if(b>=c){
//             console.log("Greatest is b");
//         }
//         else{
//             console.log("Greatest is c");
//         }
//     }
// let lang='marathi';
// switch(lang){

//     case 'english':
//         console.log(" English is selected");
//         break;

//     case 'marathi':
//         console.log("Marathi is selected");
//         break;
//     case 'hindi':
//         console.log("hindi is selected");
//         break;
//      default:
//         console.log("not a valid language");
// }


// let arr=[ 34,56,4,33,2,24];
// let key=33;
// let pos=0;

// for(let i=1;i<arr.length+1; i++){
//     if( arr[i]==key){
//         console.log(`Found at ${i+1}`);
        
//         break;
//  }

// }
// let first="swayam";
// let second="wagh";
// function name(first,last){
//     console.log(`the  name is ${first} ${last}`);

// }
// name("swayam","wagh");

// let a = "welcome to devlaunchpad "



// console.log(a.slice(-21,-10));
// array input
let numbers = [1, 2, 3, 4, 5, 6, 7, 8];


function prime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}


function primeToString(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {   
        if (prime(arr[i])) {
            result.push(arr[i].toString());
        }
    }

    return result;   
}


let primeStrings = primeToString(numbers);


console.log(primeStrings);