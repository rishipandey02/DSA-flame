// Accept the String and Print it in Reverse Order

const prompt = require("prompt-sync")()

function reversePrint(){
    let str = prompt("Enter Your String: ")
    let n = str.length-1
    let rev = ''

    for(let i=n ;i>=0;i--){
        console.log(str[i])
        rev+=str[i]
    }
    return console.log(rev)
}

reversePrint()