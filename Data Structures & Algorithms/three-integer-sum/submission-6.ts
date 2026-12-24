class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const n=nums.length;
        let i=0;
        let res=[];
        nums.sort((a,b)=>a-b);
        while(i<n-2){
            while(i>0 && i<n-2 && nums[i-1]==nums[i]){
                i++;
            }
            let l=i+1;
            let r=n-1;
            while(l<r){
                // while(l<r && l>i && nums[l]===nums[l-1]){
                //     l++;
                // }
                // console.log(nums,nums[i],nums[l]+nums[r]);
                if(nums[l]+nums[r]+nums[i]===0){
                    res.push([nums[i],nums[l],nums[r]]);
                    l++;
                    r--;
                    while(l<r && nums[l]==nums[l-1]){
                        l++;
                    }
                    while(l<r && nums[r]==nums[r+1]){
                        r--;
                    }
                }
                else if(Math.abs(nums[l]+nums[r])>Math.abs(nums[i])){
                    r--;
                }
                else{
                    l++;
                }
                // l++;
                // r--;
            }
            i++;
        }

        return res;
    }
}
