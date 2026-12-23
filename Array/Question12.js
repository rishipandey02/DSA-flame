// Print the count of subarrays whose Sum is equal to the target
// EX- arr=[1,2,3,7,5]  T=12
// output - 2   -->[[2,3,7] [7,5]]

arr = [1, 2, 3, 7, 5];
T = 12;

function countOfSubArray(arr, T) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    for (let j = i; j < arr.length; j++) {
      sum += arr[j];
      if (sum === T) {
        count++;
      }
    }
    sum = 0;
  }
  return count;
}

console.log(countOfSubArray(arr, T));
