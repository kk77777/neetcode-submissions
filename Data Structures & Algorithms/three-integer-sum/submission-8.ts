class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const n = nums.length;
        let i = 0;
        let res = [];
        nums.sort((a, b) => a - b);
        while (i < n - 2) {
            if(nums[i]>0) return res;
            while (i > 0 && i < n - 2 && nums[i - 1] == nums[i]) {
                i++;
            }
            let l = i + 1;
            let r = n - 1;
            while (l < r) {
                if (nums[l] + nums[r] + nums[i] === 0) {
                    res.push([nums[i], nums[l], nums[r]]);
                    l++;
                    r--;
                    while (l < r && nums[l] == nums[l - 1]) {
                        l++;
                    }

                } else if (Math.abs(nums[l] + nums[r]) > Math.abs(nums[i])) {
                    r--;
                } else {
                    l++;
                }
            }
            i++;
        }

        return res;
    }
}
