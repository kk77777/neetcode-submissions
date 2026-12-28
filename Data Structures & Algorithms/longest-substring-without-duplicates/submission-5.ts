class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let res = 0;
        const n = s.length;
        let l = 0,
            r = 0;
        const tracker = new Set<string>();
        while (r < n) {
            while (tracker.has(s[r])) {
                tracker.delete(s[l]);
                l++;
            }
            tracker.add(s[r]);
            res = Math.max(res, r - l + 1);
            r++;
        }

        return res;
    }
}
