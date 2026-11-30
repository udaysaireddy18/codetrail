import java.util.ArrayList;
import java.util.Arrays;
import java.util.PriorityQueue;

class Solution {
  static int safestRoute(int n, int[][] roads) {
    ArrayList<int[]>[] adj = new ArrayList[n];
    for (int i = 0; i < n; i++) {
      adj[i] = new ArrayList<>();
    }
    for (int[] road : roads) {
      int a = road[0];
      int b = road[1];
      int risk = road[2];
      adj[a].add(new int[]{b, risk});
      adj[b].add(new int[]{a, risk});
    }
    long inf = Long.MAX_VALUE / 4;
    long[] dist = new long[n];
    Arrays.fill(dist, inf);
    dist[0] = 0;
    PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
    heap.add(new long[]{0, 0});
    while (!heap.isEmpty()) {
      long[] item = heap.poll();
      long d = item[0];
      int town = (int) item[1];
      if (d > dist[town]) continue;
      for (int[] edge : adj[town]) {
        int nextTown = edge[0];
        long nextD = d + edge[1];
        if (nextD < dist[nextTown]) {
          dist[nextTown] = nextD;
          heap.add(new long[]{nextD, nextTown});
        }
      }
    }
    return dist[n - 1] == inf ? -1 : (int) dist[n - 1];
  }
}
