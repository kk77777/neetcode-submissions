class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        const sl = s.length;
        const tl = t.length;
        if (tl > sl) return "";
        const freq = new Map<string, number>();
        for (const c of t) {
            freq.set(c, (freq.get(c) || 0) - 1);
        }

        let l = 0,
            r = 0;
        let allValuesFound = true;
        let resLen = Infinity;
        let fl, fr;
        while (r < sl) {
            allValuesFound = true;
            if (freq.has(s[r])) {
                freq.set(s[r], freq.get(s[r]) + 1);
            }
            r++;

            for (const value of freq.values()) {
                if (value < 0) {
                    allValuesFound = false;
                    break;
                }
            }

            if (allValuesFound) {
                while (!freq.has(s[l]) || freq.get(s[l]) > 0) {
                    if (freq.has(s[l])) freq.set(s[l], freq.get(s[l]) - 1);
                    l++;
                }
                if (resLen > r - l) {
                    resLen = r - l;
                    fl = l;
                    fr = r;
                }
            }
        }
        if (!allValuesFound) return "";
        let res = s.slice(fl, fr);

        return res;
    }
}
