// Array left/right Rotate by 1
// input --> arr=[1,2,3,4,5]
// output--> arr=[2,3,4,5,1]

nums = [4,5,6,7,8,9]

function leftRotate(nums){
    let temp = nums[0]

    for(let i=1; i<nums.length;i++){
        nums[i-1] = nums[i]
    }
    nums[nums.length-1]=temp

    return nums
}

// console.log(leftRotate(nums))

function rightRotation(nums){
   let temp = nums[nums.length-1]

   for(let i=nums.length-2;i>=0;i--){
    nums[i+1]=nums[i]
   }
   nums[0]=temp
   return nums
}

console.log(rightRotation(nums))