class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        const freq = new Map<string, number>();
        for (const c of s1) {
            freq.set(c, (freq.get(c) || 0) + 1);
        }

        const l1 = s1.length;
        let l = 0,
            r = l1 - 1;
        while (l <= r) {
            if (freq.has(s2[l])) freq.set(s2[l], freq.get(s2[l]) - 1);
            l++;
        }

        let isPermutation = true;

        // for (const value of freq.values()) {
        //     if (value !== 0) {
        //         isPermutation = false;
        //     }
        // }
        // if (isPermutation) return true;

        l = 0;
        while (r <= s2.length) {
            isPermutation=true;
            for (const value of freq.values()) {
                if (value !== 0) {
                    isPermutation = false;
                }
            }
            if (isPermutation) {
                return true;
            }

            if (freq.has(s2[l])) {
                freq.set(s2[l], freq.get(s2[l]) + 1);
            }

            l++;
            r++;

            if (freq.has(s2[r])) {
                freq.set(s2[r], freq.get(s2[r]) - 1);
            }

        }

        return false;
    }
}
