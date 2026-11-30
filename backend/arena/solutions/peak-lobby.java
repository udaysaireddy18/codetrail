import java.util.Arrays;

class Solution {
  static int peakLobby(int[][] sessions) {
    int n = sessions.length;
    int[][] events = new int[n * 2][2];
    for (int i = 0; i < n; i++) {
      events[i * 2][0] = sessions[i][0];
      events[i * 2][1] = 1;
      events[i * 2 + 1][0] = sessions[i][1];
      events[i * 2 + 1][1] = -1;
    }

    Arrays.sort(events, (x, y) -> {
      if (x[0] != y[0]) return Integer.compare(x[0], y[0]);
      return Integer.compare(x[1], y[1]);
    });

    int now = 0;
    int best = 0;
    for (int[] event : events) {
      now += event[1];
      if (now > best) best = now;
    }
    return best;
  }
}
