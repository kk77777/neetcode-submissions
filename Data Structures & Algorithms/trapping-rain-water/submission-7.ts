class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const n = height.length;
        let lmax = height[0];
        let rmax = height[n - 1];
        let l = 1,
            r = n - 2;
        let totalWater = 0;
        while (l <= r) {
            if (lmax < rmax) {
                lmax = Math.max(lmax, height[l]);
                totalWater += lmax - height[l];
                l++;
            } else {
                rmax = Math.max(rmax, height[r]);
                totalWater += rmax - height[r];
                r--;
            }
        }

        return totalWater;
    }
}
