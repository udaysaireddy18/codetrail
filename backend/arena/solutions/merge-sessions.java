import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
  static int[][] mergeSessions(int[][] sessions) {
    if (sessions.length == 0) return new int[0][];
    int[][] sorted = sessions.clone();
    Arrays.sort(sorted, (x, y) -> {
      if (x[0] != y[0]) return Integer.compare(x[0], y[0]);
      return Integer.compare(x[1], y[1]);
    });

    List<int[]> merged = new ArrayList<>();
    int start = sorted[0][0];
    int end = sorted[0][1];
    for (int i = 1; i < sorted.length; i++) {
      int s = sorted[i][0];
      int e = sorted[i][1];
      if (s > end) {
        merged.add(new int[] { start, end });
        start = s;
        end = e;
      } else if (e > end) {
        end = e;
      }
    }
    merged.add(new int[] { start, end });
    return merged.toArray(new int[0][]);
  }
}
