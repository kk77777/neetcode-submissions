class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    groupAnagrams(strs: string[]): string[][] {
        const mp = new Map<string, string[]>();
        for (const s of strs) {
            const key = s
                .split("")
                .sort((a, b) => a.localeCompare(b))
                .join("");
            if (!mp.has(key)) {
                mp.set(key, []);
            }
            mp.get(key)!.push(s);
        }

        return Array.from(mp.values());
    }
}
