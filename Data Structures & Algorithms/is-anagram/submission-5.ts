class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length!==t.length) return false;
        let freqMap=new Map<string,number>();
        for(let ch of s){
            if(freqMap.has(ch)){
                let freq=freqMap.get(ch);
                freq=freq+1;
                freqMap.set(ch,freq);
            }
            else{
                freqMap.set(ch,1);
            }
        }

        for(let ch of t){
            if(!freqMap.has(ch)) return false;
            let currFreq=freqMap.get(ch);
            if(currFreq===0) return false;
            currFreq-=1;
            freqMap.set(ch,currFreq);
        }


        return true;
    }
}
