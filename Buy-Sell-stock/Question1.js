// Best time to Buy Sell stocks
// You are given an array prices where prices[i] is the price of given stocks
// on the ith day 
// you want to maximize your profit by choosing  a single day to buy one stock
// and choosing a different day in the future to sell that stock
// Return the maximum profit , if you can not achive any profit, return 0


// Input : prices:[7,1,5,3,6,4]  output--->>> 5
// Input: prices:[7,6,4,3,1]   output---->> 0

// function maxProfit(prices){
//     let globalProfit = 0;

//     for(let i=0; i<prices.length-1; i++){
//         for(let j=i+1; j<prices.length; j++){
//             let currentProfit = prices[j]-prices[i]

//             if(currentProfit>globalProfit) globalProfit=currentProfit
//         }
//     }
//     return globalProfit
// }

function maxProfit(prices){
    let minStockPurchasePrice = prices[0] || 0
    let currentProfit = 0

    for(let i=1; i<prices.length;i++){
        if(prices[i]<minStockPurchasePrice){
            minStockPurchasePrice = prices[i]
        }
        currentProfit = Math.max(currentProfit,prices[i]-minStockPurchasePrice)
    }

    return currentProfit
}

console.log(maxProfit([7,1,5,3,6,4]));