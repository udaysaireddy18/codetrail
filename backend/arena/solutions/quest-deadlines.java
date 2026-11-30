import java.util.Arrays;
import java.util.Comparator;
import java.util.PriorityQueue;

class Solution {
  static int maxQuests(int[][] quests) {
    int[][] sorted = quests.clone();
    Arrays.sort(sorted, (x, y) -> Integer.compare(x[1], y[1]));

    // The largest duration is dropped when the current set misses a deadline.
    PriorityQueue<Integer> chosen = new PriorityQueue<>(Comparator.reverseOrder());
    long time = 0;
    for (int[] quest : sorted) {
      int duration = quest[0];
      chosen.add(duration);
      time += duration;
      if (time > quest[1]) {
        time -= chosen.poll();
      }
    }
    return chosen.size();
  }
}
