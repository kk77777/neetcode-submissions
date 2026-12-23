class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const n = s.length;
        let l = 0,
            r = n - 1;

        const hasOnlyLetters = (code: number): boolean =>
            (code >= 48 && code <= 57) || (code >= 65 && code <= 90) || (code >= 97 && code <= 122);

        while (l < r) {
            const lCharCode = s.charCodeAt(l);
            while (l < r && !hasOnlyLetters(s.charCodeAt(l))) {
                l++;
            }
            while (l < r && !hasOnlyLetters(s.charCodeAt(r))) {
                r--;
            }

            if (s[l].toLowerCase() != s[r].toLowerCase()) {
                return false;
            }
            l++;
            r--;
        }

        return true;
    }
}
