class Solution {
  static int[] roundTotals(int[] points, int[][] queries) {
    long[] prefix = new long[points.length + 1];
    for (int i = 0; i < points.length; i++) {
      prefix[i + 1] = prefix[i] + points[i];
    }
    int[] out = new int[queries.length];
    for (int i = 0; i < queries.length; i++) {
      int from = queries[i][0];
      int to = queries[i][1];
      out[i] = (int) (prefix[to + 1] - prefix[from]);
    }
    return out;
  }
}
