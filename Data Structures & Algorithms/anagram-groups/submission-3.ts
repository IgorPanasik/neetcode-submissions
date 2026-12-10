class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
       const map: Map<string, string[]> = new Map();

       for(const word of strs) {
        const count: number[] = new Array(26).fill(0);
        word.toLowerCase();
        for(const ch of word) {
            count[ch.charCodeAt(0) - 97]++;
        }
        const hashKey = count.join(",");
        const group: string[] = (map.get(hashKey) ?? []);
        group.push(word);
        map.set(hashKey, group)
       }
       return [...map.values()]
    }
}
