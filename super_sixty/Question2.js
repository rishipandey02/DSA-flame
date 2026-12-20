// Return the Second Largest Distinct Number
// input = [1,2,3]
// output = 2

const nums = [2,9,12];

function secondMax(nums) {
  unique = [...new Set(nums)];

  unique.sort((a, b) => b - a);

  return unique.length >= 2 ? unique[1] : unique[0];
}

// console.log(secondMax(nums));

function optimizeSecondMax(nums) {
  let first = null;
  let second = null;

  for (const num of nums) {
    // ignore duplicate
    if (first === num || second === num) {
      continue;
    }
    if (first === null || num > first) {
      second = first;
      first = num;
    } else if (second === null || num > second) {
      second = num;
    }
  }
  return second !== null ? second : first;
}

console.log(optimizeSecondMax(nums))
