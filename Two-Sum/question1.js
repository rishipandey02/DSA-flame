// Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

// You may assume that each input would have exactly one solution, and you may not use the same element twice.

// You can return the answer in any order.

// nums = [2, 7, 11, 15];
// target = 9;

// ((nums = [3, 3]), (target = 6));

nums = [3,2,4], target = 6

// function twoSum(nums,target){
//     for(let i=0; i<nums.length; i++){
//         let needed = target-nums[i];
//         for(let j =i+1; j<nums.length; j++){
//             if(nums[j]===needed){
//                 return [i,j]
//             }
//         }
//     }
// }

// const result = twoSum(nums,target)
// console.log(result)

// function twoSum(nums, target) {
//   const map = new Map();
//   for (let i = 0; i < nums.length; i++) {
//     let nedded = target - nums[i];
//     if (map.has(nedded)) {
//       return [map.get(nedded), i];
//     }
//     map.set(nums[i], i);
//   }
// }


// const result = twoSum(nums, target);
// console.log(result);

// const map = new Map();

// map.set(2, 0);
// map.set(7, 1);
// map.set(11, 2);

// console.log(map);

// console.log(map.has(7));
// console.log(map.has(100));

// console.log(map.get(7));
// console.log(map.get(11));

// function twoSum(nums, target){
//     for(let i = 0; i<nums.length; i++){
//         for(let j=i+1; j<nums.length; j++){
//             if(nums[i] + nums[j] === target){
//                 return [i+1,j+1]
//             }
//         }
//     }
// return []
// }


function twoSum(nums,target){
    const map = new Map();
    for(let i=0; i<nums.length; i++){
        const need = target - nums[i]
        if(map.has(need)){
            return [map.get(need),i]
        }
     map.set(nums[i],i)
    }
}


console.log(twoSum(nums,target))