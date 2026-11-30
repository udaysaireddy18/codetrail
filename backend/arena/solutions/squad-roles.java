import java.util.Arrays;

class Solution {
  static int bestSquad(int[][] skill) {
    int n = skill.length;
    int full = 1 << n;
    int[] best = new int[full];
    Arrays.fill(best, -1);
    best[0] = 0;
    for (int mask = 0; mask < full; mask++) {
      if (best[mask] < 0) continue;
      int nextRole = Integer.bitCount(mask);
      if (nextRole == n) continue;
      for (int player = 0; player < n; player++) {
        if ((mask & (1 << player)) != 0) continue;
        int next = mask | (1 << player);
        int value = best[mask] + skill[nextRole][player];
        if (value > best[next]) {
          best[next] = value;
        }
      }
    }
    return best[full - 1];
  }
}
