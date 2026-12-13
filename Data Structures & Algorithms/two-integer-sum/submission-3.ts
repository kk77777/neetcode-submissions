class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let mp=new Map<number,number>();
        for(let i=0;i<nums.length;i++){
            let partner=target-nums[i];
            if(mp.has(partner)){
                return [i,mp.get(partner)];
            }
            mp.set(nums[i],i);
        }

        return [];
    }
}
