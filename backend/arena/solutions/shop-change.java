import java.util.Arrays;

class Solution {
  static int fewestTokens(int[] tokens, int amount) {
    int inf = 1_000_000_000;
    int[] best = new int[amount + 1];
    Arrays.fill(best, inf);
    best[0] = 0;
    for (int a = 1; a <= amount; a++) {
      for (int token : tokens) {
        if (token <= a && best[a - token] + 1 < best[a]) {
          best[a] = best[a - token] + 1;
        }
      }
    }
    return best[amount] == inf ? -1 : best[amount];
  }
}
