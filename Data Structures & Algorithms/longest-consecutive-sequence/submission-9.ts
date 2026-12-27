class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const n=nums.length;
        const tracker=new Set<number>();
        for(const num of nums){
            tracker.add(num);
        }

        let res=0;

        for(const num of tracker){
            if(tracker.has(num-1)) continue;
            let start=num;
            let len=0;
            while(tracker.has(start)){
                len++;
                start++;
            };

            res=Math.max(res,len);
        }

        return res;
    }
}
