class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        const n=numbers.length;
        let l=0,r=n-1;
        while(l<r){
            const curr=numbers[l]+numbers[r];
            if(curr===target){
                return [l+1,r+1];
            }
            else if(curr<target){
                l++;
            }
            else{
                r--;
            }
        }
        return [0,0];
    }
}
