class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map: Map<number, number> = new Map();
        for (let i = 0; i < nums.length; i++) {
            const v = target - nums[i];
            const j = map.get(v);

            if (j !== undefined) return [j, i];
            map.set(nums[i], i);
        }
    }
}
