// All Zeroes to left and all one to right
// EX- nums=[1,0,1,0,1,1,0,0,0,1,1,1]--->>input
// output -[1,1,1,1,1,1,1,0,0,0,0,0]

nums = [1, 0, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1];

function reArrange(nums) {
  let i = 0;
  let j = 0;

  while (i < nums.length) {
    if (nums[i] === 0) {
      temp = nums[i];
      nums[i] = nums[j];
      nums[j] = temp;
      j++;
    }
    i++;
  }
  return nums;
}

console.log(reArrange(nums));
