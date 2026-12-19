class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {

        if(prices.length === 0) return 0;
        let minPrice = prices[0];
        let maxPr = 0;

        for(let i = 0; i < prices.length; i++) {
            for(let j = 1; j < prices.length; j++) {
                if(prices[i] < minPrice) {
                    minPrice = prices[i];
                } else if (prices[j] - prices[i] > maxPr && j > i) {
                    maxPr = prices[j] - prices[i];
                }       
            }
        }
        return maxPr;
    }
}
