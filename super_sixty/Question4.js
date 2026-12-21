// Sum of Same Consecutive Number occuring k times
// EX- nums=[2,2,3,3,3,2,2] and k=2
    //  [2,2]  [3,3,3] [2,2]  just because k=2 
    //  so the goroup of 3 Element is ignored and rest is added 
    //  so the answer is [2+2] [2+2] -->> 4 + 4 -->>> 8
nums =[3, 3, 2, 2, 2, 5, 5, 7]
k=3

function sumOfK(nums,k){
    if(nums.length === 0) return;

    let count =1;
    let sum = 0;

    for(let i =1 ; nums.length>i;i++){
        if(nums[i] === nums[i-1]){
            count++
        }else{
            if(count === k){
                sum+=nums[i-1]*count
            }
            count = 1;
        }
    }

    // Handle the Last group
    if(count===k){
        sum+=nums[nums.length-1]*count
    }

    return sum;
}

console.log(sumOfK(nums,k));