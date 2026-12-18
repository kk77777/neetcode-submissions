class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encodedString = "";
        for (let s of strs) {
            let n = s.length;
            encodedString += `${n.toString()}$${s}`;
        }

        return encodedString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let decodedString = [];
        let i = 0;
        while (i < str.length) {
            let temp = "";
            while (str[i] != "$") {
                temp += str[i];
                i++;
            }
            i++;
            // console.log("temp = ", temp);
            let len = Number(temp);
            // console.log("len = ", len);
            let s = str.slice(i, i + len);
            decodedString.push(s);
            i = i + len;
        }
        return decodedString;
    }
}
