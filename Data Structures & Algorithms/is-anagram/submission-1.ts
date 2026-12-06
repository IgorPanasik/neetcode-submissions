class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        const seen: Map<string, number> = new Map();

        for (let char of s) {
            seen.set(char, (seen.get(char) || 0) + 1);
        }

        for (let char of t) {
            if (!seen.has(char)){
                return false;
            } else {
                seen.set(char, seen.get(char) - 1);
            }
            
            if (seen.get(char) < 0) {
                return false;
            }
        }
        return true;
    }
}
