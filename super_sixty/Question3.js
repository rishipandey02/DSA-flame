// Given a binary array nums, return the maximum number of consecutive 1's in the array.

//  Example 1:

// Input: nums = [1,1,0,1,1,1]
// Output: 3
// Explanation: The first two digits or the last three digits are consecutive 1s. The maximum number of consecutive 1s is 3.
// Example 2:

// Input: nums = [1,0,1,1,0,1]
// Output: 2

// nums = [1, 0, 1, 1, 0, 1];
nums = [1,1,0,1,1,1]

function maxConsecutive(nums){
    let count = 0
    let maxCount = 0

    for(let i=0;i<nums.length;i++){
        if(nums[i]===1){
            count++
        }else{
            count=0
        }
        maxCount=Math.max(maxCount,count)
    }
}

console.log(maxConsecutive(nums));

// here we have a binary array means array which only have  0,1 
// here we count 2 things 1 conscutive count and 2nd maxConscutive count 
// we start a loop and put a condition that if we got 1 then increase the count by 1 per itrate and compare the count and max count and save it to maxcount
// if we got 0 then reset the count again 0 then again compare the value with the previous maxcount 



