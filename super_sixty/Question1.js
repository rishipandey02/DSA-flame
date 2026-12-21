// 414. Third Maximum Number
// You are given an integer array nums.

// Return the third distinct maximum number in this array. If the third maximum does not exist, return the maximum number.

//  Example 1:

// Input: nums = [3,2,1]
// Output: 1
// Explanation:
// The first distinct maximum is 3.
// The second distinct maximum is 2.
// The third distinct maximum is 1.
// Example 2:

// Input: nums = [1,2]
// Output: 2
// Explanation:
// The first distinct maximum is 2.
// The second distinct maximum is 1.
// The third distinct maximum does not exist, so the maximum (2) is returned instead.
// Example 3:

// Input: nums = [2,2,3,1]
// Output: 1
// Explanation:
// The first distinct maximum is 3.
// The second distinct maximum is 2 (both 2's are counted together since they have the same value).
// The third distinct maximum is 1.
// const nums = [2,3, 4, 2];
const nums = [-1, -2, -3, -4]

function thirdMax(nums) {
  unique = [...new Set(nums)];

  unique.sort((a, b) => b - a);

  return unique.length >= 3 ? unique[2] : unique[0];
}

// console.log(thirdMax(nums));

// first remove duplicte element ->>
// then short this unique array into desccending order -->>
//  if length more than 3 hai to us array ki 2 index hi third maximum hoga aur agr length 3  se km hai tb maximum return krna hai jo always 0 index pe hoga

// optimize algorithm

function optimizeThirdMax(nums) {
  let first = null;
  let second = null;
  let third = null;

  // loop
  for (const num of nums) {
    // ignore duplicate
    if (num === first || num === second || num === third) {
      continue;
    }

    // first maximum
    if (first === null || num > first) {
      third = second;
      second = first;
      first = num;
    } else if (second === null || num > second) {
      third = second;
      second = num;
    } else if (third === null || num > third) {
      third = num;
    }
  }

  return third !== null ? third : first;
}

console.log(optimizeThirdMax(nums))

/**
 * take three variable first,second,third
 * start a loop on array and traverse it into following conditions
 * first ignore duplicate first,second,third me same aate hi conntinue kr jana hai 
 * find first maximum -->> agr element first se bada hai to - jo third me hai use second - jo second me hai use first - aur first me us element ko rkh dege 
 * find second maximum --> agr element second se dada hai to as earlier hum - jo third me hai use second - aur second me us new eleemnt ko rkh dege 
 * find third maximum --> agr elemnt third se bada hai to use simply third ko de dege 
 * loop se bahar aake conditional rendering kr ke return kr lege third ko agr hai nhi hai to simply first ko return kr lege 
 */
