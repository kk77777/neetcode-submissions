class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const n = nums.length;
        let res = new Array(n).fill(1);

        for (let i = 1; i < n; i++) {
            res[i] = nums[i - 1] * res[i - 1];
        }

        let rightProd = nums[n - 1];
        for (let i = n - 2; i >= 0; i--) {
            res[i] = res[i] * rightProd;
            rightProd *= nums[i];
        }

        return res;
    }
}
