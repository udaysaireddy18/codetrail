import java.util.HashSet;
import java.util.Set;

class Solution {
  static int denseRank(int[] scores, int score) {
    Set<Integer> higher = new HashSet<>();
    for (int s : scores) {
      if (s > score) higher.add(s);
    }
    return higher.size() + 1;
  }
}
