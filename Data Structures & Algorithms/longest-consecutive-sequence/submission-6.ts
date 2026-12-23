class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const n=nums.length;
        let tracker=new Set<number>();
        let res=0;
        for(let num of nums){
            tracker.add(num);
        }

        for(const num of tracker){
            if(tracker.has(num-1)){
                continue;
            }
            let start=num;
            let l=0;
            while(tracker.has(start)){
                l++;
                start++;
            }
            res=Math.max(res,l);
        }

        return res;
    }
}
