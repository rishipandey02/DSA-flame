// leanear search is a algorithm where we search target element one by one in every index an check whether it is target or not

array = [12,56,32,89,15,98,34]
target = 98

function LeanerSearch(array,target){
    let index = -1

    for(let i=0; i<array.length; i++){
        if(array[i] === target){
            index=i
            break
        }
    }

    return index
}

const result = LeanerSearch(array,target)
console.log("Found at " + result + " index")