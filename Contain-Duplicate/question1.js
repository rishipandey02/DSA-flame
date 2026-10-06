// Given an Integer array nums , return ttrue if any value appears at least twice in the array 
// and return false if every element is distinct

// eg. input -->> nums = [1,2,3,1]
//     output = true 

//     input --> nums = [1,2,3]
//     output = false

// let nums = [1,2,3,1]
let nums = [1,2,3]

function containDuplicate(nums){
    const set = new Set();
    for(let i =0 ; i<nums.length; i++){
        if(set.has(nums[i])){
            return true;
        }
        set.add(nums[i])
    }
    return false
}

console.log(containDuplicate(nums))