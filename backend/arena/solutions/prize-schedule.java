import java.util.Arrays;

class Solution {
  static int maxPrize(int[][] events) {
    int n = events.length;
    int[][] sorted = events.clone();
    Arrays.sort(sorted, (x, y) -> {
      if (x[0] != y[0]) return Integer.compare(x[0], y[0]);
      if (x[1] != y[1]) return Integer.compare(x[1], y[1]);
      return Integer.compare(x[2], y[2]);
    });

    int[] starts = new int[n];
    for (int i = 0; i < n; i++) starts[i] = sorted[i][0];

    long[] best = new long[n + 1];
    for (int i = n - 1; i >= 0; i--) {
      int next = firstStartAtLeast(starts, sorted[i][1]);
      best[i] = Math.max(best[i + 1], (long) sorted[i][2] + best[next]);
    }
    return (int) best[0];
  }

  private static int firstStartAtLeast(int[] starts, int target) {
    int lo = 0;
    int hi = starts.length;
    while (lo < hi) {
      int mid = (lo + hi) >>> 1;
      if (starts[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
}
