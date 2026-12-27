class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const n = nums.length;
        const freqMap = new Map<number, number>();
        for (const num of nums) {
            if (!freqMap.has(num)) {
                freqMap.set(num, 0);
            }
            freqMap.set(num, freqMap.get(num) + 1);
        }

        const buckets = Array.from({ length: n + 1 }, () => []);
        for (const [key, freq] of freqMap) {
            buckets[freq].push(key);
        }

        let res = [];
        for (let i = buckets.length - 1; i > 0 && res.length < k; i--) {
            res.push(...buckets[i]);
        }

        return res;
    }
}
