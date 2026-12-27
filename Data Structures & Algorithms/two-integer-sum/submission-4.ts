class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const n=nums.length;
        const freqMap=new Map<number,number>();
        for(let i=0;i<n;i++){
            if(freqMap.has(target-nums[i])){
                return [freqMap.get(target-nums[i]),i];
            }else{
                freqMap.set(nums[i],i);
            }
        }

        return [-1,-1];
    }
}
