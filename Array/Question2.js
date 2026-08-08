// Array right Rotate by 1

// input = [1,2,3,4,5,6]
// output = [6,1,2,3,4,5]

array =[1,2,3,4,5,6]

function Rotate(array){
    let temp = array[array.length-1]

    for(let i=array.length-2; i>=0; i--){
        array[i+1] = array[i]
    }

    array[0]=temp
    return array
}

const result = Rotate(array)
console.log(result)