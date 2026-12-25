class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        const n=heights.length;
        let maxArea=0;

        let l=0,r=n-1;
        while(l<r){
            const currArea=(r-l)*Math.min(heights[l],heights[r]);
            if(currArea>maxArea){
                maxArea=currArea;
            }
            if(heights[l]>heights[r]){
                r--;
            }
            else{
                l++;
            }
        }

        return maxArea;
    }
}
