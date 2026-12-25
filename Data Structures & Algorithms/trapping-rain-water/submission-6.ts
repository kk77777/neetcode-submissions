class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const n = height.length;
        let lmax = height[0];
        let rmax = height[n - 1];
        // for(let i=1;i<n;i++){
        //     lmax=Math.max(lmax,height[i]);
        // }

        // for(let i=n-2;i>=0;i--){
        //     rmax=Math.max(rmax,height[i]);
        // }
        let l = 1,
            r = n - 2;
        let totalWater = 0;
        while (l <= r) {
            if (lmax < rmax) {
                if (lmax > height[l]) {
                    totalWater += lmax - height[l];
                }
                lmax = Math.max(lmax, height[l]);
                l++;
            } else {
                if (rmax > height[r]) {
                    totalWater += rmax - height[r];
                }
                rmax = Math.max(rmax, height[r]);
                r--;
            }
        }

        return totalWater;
    }
}
