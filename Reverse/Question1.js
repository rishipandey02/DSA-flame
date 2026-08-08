// arr = [10, 20, 30, 40, 50];
// output = [50,40,30,20,10]

arr = [90, 80, 70, 60, 50, 40, 30, 20, 10];
function Reverse(arr) {
  let l = 0;
  let r = arr.length - 1;

  while (l < r) {
    [arr[r], arr[l]] = [arr[l], arr[r]];
    l++;
    r--;
  }
  return arr;
}

const result = Reverse(arr);
console.log(result);
