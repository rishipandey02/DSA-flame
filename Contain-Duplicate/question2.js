// Given an interger array nums sorted in non-decereasing order remove the duplicates
// in place such that each unique element appear only once 

// the relative order of the element should be kept the Same. then return the number of unique elements in nums

let nums = [0,0,0,1,1,1,3,3,3,3,4,4,5,6,8,8,8,9,9]

function containDuplicate(nums){
    let n=nums.length
    let count = 1;
    if(n === 1){
        return count;
    }

    for(let i=1; i<n; i++){
        if(nums[i] !== nums[i-1]){
            nums[count] = nums[i-1]
            count++
        }
    }

    return count
}

console.log(containDuplicate(nums))