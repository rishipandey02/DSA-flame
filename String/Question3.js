// Palindromic String using Two Pointer Algorithm
// check given string is palindrome or not

// EX input-->> ISI       output-->> ISI
//    NAMAN                NAMAN

const prompt = require("prompt-sync")();

function ispalindrome() {
  let str = prompt("Enter String To Check Palindrome: ");
  let i=0
  let j=str.length-1
  while(j>i){
    if(str[i]!== str[j]){
        return false
    }
    i++
    j--
  }

 return true
}

console.log(ispalindrome())
