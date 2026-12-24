// Selection sort

// nums = [1,9,2,6,3,4,6,5,3,35,6,4,574,37]
nums =[9,6,5,4,3,7,8]

function short(nums){
    for(let i=0;i<nums.length-1;i++){
        let min =nums[i]
        for(let j=i+1;j<nums.length;j++){
            if(nums[j]<min){
                min=nums[j]
                temp = nums[i]
                nums[i]=nums[j]
                nums[j]=temp
            }
        }
    }
    return nums
}

console.log(short(nums))