// Max Element From the Array 

nums = [12,3,4,5,643,2,65,76,234,76,54,444,444,635]

function maxElement(nums){
    let max = nums[0]

    for(let i=1;i<nums.length;i++){
        if(max<nums[i]){
            max = nums[i]
        }
    }
    return max
}

function max(nums){
    uinque = [...new Set(nums)]

   answer = uinque.sort((a,b)=>b-a)
    return answer[0]
}

console.log(maxElement(nums))
console.log(max(nums))



// second max element 

function secondMax(nums){
    uinque = [...new Set(nums)]
    answer= uinque.sort((a,b)=>b-a)
    return answer[1]
}

function secondMaxCore(nums){
    let max = nums[0]
    let secondMax = nums[1]

    for(let i=1; nums.length>i;i++
    ){
        if(nums[i]>max){
            secondMax = max
            max=nums[i]
        }
        else if(nums[i]>secondMax && nuns[i]!=max ){
            secondMax=nums[i]
        }
    }
    return secondMax;
}

console.log(secondMax(nums))
console.log(secondMaxCore(nums))