class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encodedString = "";
        for (const s of strs) {
            const n = s.length;
            encodedString += `${n}$${s}`;
        }
        // console.log("encodedString", encodedString);
        return encodedString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let i = 0,
            n = str.length;
        const decodeStr = [];
        while (i < str.length) {
            let len = "";
            while (str[i] !== "$") {
                len += str[i];
                i++;
            }
            decodeStr.push(str.slice(i + 1, i + 1 + Number(len)));
            i = i + Number(len) + 1;
        }

        return decodeStr;
    }
}
