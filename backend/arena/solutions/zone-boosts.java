class Solution {
  static int[] bestZone(int n, int[][] boosts) {
    long[] diff = new long[n + 1];
    for (int[] boost : boosts) {
      int from = boost[0];
      int to = boost[1];
      long value = boost[2];
      diff[from] += value;
      diff[to + 1] -= value;
    }
    long run = 0;
    long best = Long.MIN_VALUE;
    int at = 0;
    for (int i = 0; i < n; i++) {
      run += diff[i];
      if (run > best) {
        best = run;
        at = i;
      }
    }
    return new int[]{(int) best, at};
  }
}
