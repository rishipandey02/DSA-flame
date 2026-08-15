// question - fibonacci number 
// Fibonacci Series -->>>> 0,1,1,2,3,5,8,13,21,34,55,89,144,233,..

// F(0) = 0   F(1) = 1
// F(n) = F(n-1) + F(n-2) + F(n-3) , F>1

// Input : n=3  --->>> output:2

let n = 7

// const fib = function (n){
//     const arr = [0,1]

//     for(let i=2; i<= n; i++ ){
//         arr.push(arr[i-1] + arr[i-2])
//     }

//     return arr
// }

// const result = fib(n)
// console.log(result)

const fib = function (n){
    if(n<=1) return n;
    return fib(n-1) + fib(n-2);
}

const result = fib(n)
console.log(result)