// Binary Search is a algorithm of searching target element efficently in less time complexity but binary search is only applicable on sorted array either accending or dicending order 

array = [3,5,8,12,16,21,26,45,89]
target = 26


function BinarySearch (array,target){
    let start = 0
    let end = array.length -1 
    let index = -1

    while(start <= end){
        let mid = Math.floor((start + end )/ 2)

        if(array[mid] == target){
            index = mid
            break
        }
        else if (array[mid]<target){
            start = mid + 1 
        }else{
            end = mid -1
        }

    }

    if(index == -1 ){
        return console.log("Target Not found")
    }else{
        return console.log("Target Found at " + index + " index")
    }

    
}

 BinarySearch(array ,target)
