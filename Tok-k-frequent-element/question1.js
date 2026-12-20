// given an integer Array nums and an integer k return the k most frequent Elements 
// you may return the answer in any order 

// Ex. input nums=[1,1,1,2,2,3]  k=2 
//           output = [1,2]

//           nums = [1]   k=1
//           output = [1]



function topKfrequentElement (nums,k){
    const map = new Map()

    for(let element of nums ){
        if(!map.has(element)){
            map.set(element, 1)
        }else{
            map.set(element, map.get(element)+1)
        }
    }

    // bucket array

    const bucket = new Array(nums.length+1).fill().map(()=>[])

    for(let [num,freq] of map){
bucket[freq].push(num)
    }
}