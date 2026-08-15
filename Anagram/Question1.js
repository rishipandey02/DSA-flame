// Valid Anagram

// An Anagram is a word or phrase formed by rearranging the letter of a different word or phrase , using all the original letters exactly once 

// input : (s = "anagram") , (t = "nagaram")  -->>> output: true
// input : (s = "rat") , (t = "car")   --->>> output : false

let s = "cat"
let t = "rat"


const isAnagram = function (s,t){
    s = s.split("").sort().join("")
    t = t.split("").sort().join("")

    return s === t
}

// anagram -->> ["a","n","a","g","r","a","m"] --> ["a","a","a","g","m","n","r"] --->aaagmnr
// nagaram -->> ["n","a","g","a","r","a","m"] --> ["a","a","a","g","m","n","r"] --->aaagmnr


const result = isAnagram(s,t)
console.log(result)