// Capitalizefirst and last character of each word in the sentence and print the new sentence

// EX INPUT: hello bhai kaiseho ji
// OUTPUT:  HellO BhaI KaisE HO JI

let prompt = require("prompt-sync")();

let string = prompt("Enter a Sentense of string : ");

function convertString(string) {
  let stringArray = string.split(" ");
  let ans = "";

  for (let i = 0; i < stringArray.length; i++) {
    let word = stringArray[i];
    let firstChar = word.charAt(0).toUpperCase();
    let midChar = word.substring(1, word.length - 1);
    let lastChar = word.charAt(word.length -1).toUpperCase();

    ans = ans + (firstChar + midChar + lastChar) + " ";
  }

  return ans
}


console.log(convertString(string))
