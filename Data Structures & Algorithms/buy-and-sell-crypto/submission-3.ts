class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
         const n=prices.length;
         if(n===1) return 0;

         let maxProfit=0;
         const buy=new Array(n).fill(0);
         const sell=new Array(n).fill(0);
        buy[0]=prices[0];
        
        for(let i=1;i<n;i++){
            let currProfit=prices[i]-buy[i-1];
            if(currProfit>maxProfit){
                maxProfit=currProfit;
            }
            buy[i]=Math.min(prices[i],buy[i-1]);
        }

        return maxProfit;
    }
}
