// Binary Search

arr = [23, 24, 55, 67, 68, 87, 98, 99];
target = 99;

function searchElem(arr, target) {
  let str = 0;
  let end = arr.length - 1;
  index = -1;

  while (str <= end) {
    let mid = Math.floor((str + end) / 2);
    if (arr[mid] == target) {
      index = mid;
      break;
    } else if (arr[mid] < target) {
      str = mid + 1;
    } else if (arr[mid] > target) {
      end = mid - 1;
    }
  }

  return index;
}

console.log(searchElem(arr,target))
