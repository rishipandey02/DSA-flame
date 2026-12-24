// Accept the String from User and print its each character on the new line 

const prompt = require("prompt-sync")()

function print(){
    let str = prompt('Enter your string: ')

    for(let i=0; i<str.length;i++){
       console.log(str[i])
    }
    return
}

print()