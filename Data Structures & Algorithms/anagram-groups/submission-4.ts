class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map: Map<string, string[]> = new Map();

        for(const w of strs){
            const count: number[] = new Array(26).fill(0);
            for(const ch of w) {
                count[ch.charCodeAt(0) - 97]++;
            }
            const hashKey = count.join(',');
            const group: string[] = map.get(hashKey);
            group ? group.push(w) : map.set(hashKey, [w]);
        }
        return [...map.values()];
    }
}
