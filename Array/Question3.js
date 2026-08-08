// Print the count of subarray whose sum is equal to target
// EX arrray = [1,2,3,7,5] Target = 12 OUTPUT= 2
// beacuse [2,3,7] [7,5] both subarray have sum target

array = [1, 2, 3, 7, 5];
target = 12;

function SubArrayCount(array, target) {
  let count = 0;
  for (let i = 0; i < array.length; i++) {
    let sum = 0;
    for (let j = i; j < array.length; j++) {
      sum += array[j];

      if (sum == target) {
        count++;
      }
    }
  }

  return count;
}

const result = SubArrayCount(array, target);

console.log(result);
