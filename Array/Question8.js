// Reverse the Array

nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// with extra space array
function reverseArray(nums) {
  arr = new Array(nums.length);
  i = nums.length - 1;

  for (let j = 0; j < nums.length; j++) {
    arr[j] = nums[i];
    i--;
  }

  return arr;
}
console.log(reverseArray(nums));


function optimizrReverseArray(nums){
    i=0
    j=nums.length-1

    while(i<j){
        temp = nums[i]
        nums[i] = nums[j]
        nums[j]=temp
        i++
        j--
    }
    return nums
}

console.log(optimizrReverseArray(nums))