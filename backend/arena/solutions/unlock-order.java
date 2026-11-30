import java.util.ArrayList;
import java.util.PriorityQueue;

class Solution {
  static int[] unlockOrder(int n, int[][] requires) {
    ArrayList<Integer>[] next = new ArrayList[n];
    for (int i = 0; i < n; i++) {
      next[i] = new ArrayList<>();
    }
    int[] indegree = new int[n];
    for (int[] pair : requires) {
      int from = pair[0];
      int to = pair[1];
      next[from].add(to);
      indegree[to]++;
    }
    PriorityQueue<Integer> ready = new PriorityQueue<>();
    for (int v = 0; v < n; v++) {
      if (indegree[v] == 0) {
        ready.add(v);
      }
    }
    int[] order = new int[n];
    int count = 0;
    while (!ready.isEmpty()) {
      int v = ready.poll();
      order[count++] = v;
      for (int w : next[v]) {
        if (--indegree[w] == 0) {
          ready.add(w);
        }
      }
    }
    return count == n ? order : new int[0];
  }
}
