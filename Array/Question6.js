// Sum of Array's Element

nums = [12,32,13,4,34,2,32,4]

function sumOfArray(nums){
    let sum = 0

    for(let i=0;i<nums.length;i++){
        sum = sum + nums[i]
    }
    return sum;
}

console.log(sumOfArray(nums))