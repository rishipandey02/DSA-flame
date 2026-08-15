// Palindrome Number
// An integer is a palindrome when it reads the same forward and backward

// input x = 121 --->>> output : true  121=121
// input y = 10 ---.. output: false  10 != 01

// let x = 121
let x =10

const isPalindrome = function (x){
if(x<0) return false;

    return x === +x.toString().split("").reverse().join("");
}

const result = isPalindrome(x)
console.log(result)