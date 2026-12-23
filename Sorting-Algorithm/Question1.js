// bubble sort 

arr = [12,3,43,5,43,73,6,7]

function bubbleSort(arr){
 let n =arr.length
 for(let i=0;i<n;i++){
    for(let j=0;j<n-1-i;j++){
        if(arr[j]>arr[j+1]){
            let temp = arr[j]
            arr[j]=arr[j+1]
            arr[j+1]=temp
        }
    }
 }

 return arr
}

console.log(bubbleSort(arr))