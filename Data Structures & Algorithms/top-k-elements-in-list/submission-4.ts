class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freqMap=new Map<number,number>();
        for(const num of nums){
            freqMap.set(num,(freqMap.get(num)||0)+1);
        }

        const bucket=Array.from({length:nums.length+1},()=>[]);
        for(const [num,freq] of freqMap){
            bucket[freq].push(num);
        }
        
        let res=[];
        for(let i=bucket.length-1;i>0 && res.length<k;i--){
            res.push(...bucket[i]);
        }

        return res.slice(0,k);
    }
}
