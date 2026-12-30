// Toggle each Alphabet of the string
// EX- Input --->>> aBcdefGHIJkl
//    Output---->>> AbCDEFghijKL

// Ascai value A=65  a=97

let prompt = require("prompt-sync")();
let s = prompt("Enter a String : ");

let ans = "";

for (let i = 0; i < s.length; i++) {
  let ascii = s.charCodeAt(i);

  if (ascii >= 65 && ascii <= 90) {
    ans = ans + String.fromCharCode(ascii + 32);
  }else{
     ans = ans + String.fromCharCode(ascii - 32);
  }
}

console.log(ans)
