class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        // improved solution

        if(prices.length === 0) return 0;
        let minPrice = prices[0];
        let maxPr = 0;

        for(let i = 0; i < prices.length; i++) {
            if(prices[i] < minPrice) {
                minPrice = prices[i];
            } else if(prices[i] - minPrice > maxPr) {
                maxPr = prices[i] - minPrice;
            }
        }
        return maxPr;
    }
}
