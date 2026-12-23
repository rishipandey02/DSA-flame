// Array left Rotation by K element

nums = [1, 2, 3, 4, 5];
k = 2;

function rotateByK(nums, k) {
  for (let j = 1; j <= k; j++) {
    let temp = nums[0];
    for (let i = 1; nums.length > i; i++) {
      nums[i - 1] = nums[i];
    }
    nums[nums.length - 1] = temp;
  }
  return nums;
}

console.log(rotateByK(nums, k));
