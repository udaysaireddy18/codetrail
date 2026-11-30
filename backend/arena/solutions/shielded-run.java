import java.util.Arrays;

class Solution {
  static int shieldedRun(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    long neg = Long.MIN_VALUE / 4;
    long[] noShield = new long[cols];
    long[] usedShield = new long[cols];
    Arrays.fill(noShield, neg);
    Arrays.fill(usedShield, neg);
    for (int r = 0; r < rows; r++) {
      long[] nextNo = new long[cols];
      long[] nextUsed = new long[cols];
      Arrays.fill(nextNo, neg);
      Arrays.fill(nextUsed, neg);
      for (int c = 0; c < cols; c++) {
        long value = grid[r][c];
        long prevNo;
        long prevUsed;
        if (r == 0 && c == 0) {
          prevNo = 0;
          prevUsed = neg;
        } else {
          prevNo = Math.max(r > 0 ? noShield[c] : neg, c > 0 ? nextNo[c - 1] : neg);
          prevUsed = Math.max(r > 0 ? usedShield[c] : neg, c > 0 ? nextUsed[c - 1] : neg);
        }
        nextNo[c] = prevNo + value;
        nextUsed[c] = Math.max(prevUsed + value, value < 0 ? prevNo : neg);
      }
      noShield = nextNo;
      usedShield = nextUsed;
    }
    return (int) Math.max(noShield[cols - 1], usedShield[cols - 1]);
  }
}
