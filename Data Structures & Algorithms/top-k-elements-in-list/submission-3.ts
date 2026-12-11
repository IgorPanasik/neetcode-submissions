class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freq = new Map<number, number>();
        const buckets: number[][] = Array.from({length: nums.length + 1}, () => []);
        for(const n of nums) {
            freq.set(n, (freq.get(n) ?? 0) + 1);
        }

        for(const [num, count] of freq){
            buckets[count].push(num);
        }

        const res: number[] = [];

        for(let i = nums.length; i >= 1; i--){
            for(const n of buckets[i]) {
                res.push(n);
                if(res.length === k) {
                    return res;
                }
            }
        }
        return res;
    }
}
