class Solution {
  static int longestAffordableRun(int[] costs, int budget) {
    int best = 0;
    int left = 0;
    long sum = 0;
    for (int right = 0; right < costs.length; right++) {
      sum += costs[right];
      while (sum > budget) sum -= costs[left++];
      best = Math.max(best, right - left + 1);
    }
    return best;
  }
}
