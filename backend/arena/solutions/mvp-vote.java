import java.util.HashMap;
import java.util.Map;

class Solution {
  static String mvpVote(String[] votes) {
    Map<String, Integer> counts = new HashMap<>();
    for (String rawVote : votes) {
      String vote = rawVote;
      counts.put(vote, counts.getOrDefault(vote, 0) + 1);
    }

    String best = null;
    int bestCount = 0;
    for (Map.Entry<String, Integer> entry : counts.entrySet()) {
      String name = entry.getKey();
      int count = entry.getValue().intValue();
      if (best == null || count > bestCount || (count == bestCount && name.compareTo(best) < 0)) {
        best = name;
        bestCount = count;
      }
    }
    return best;
  }
}
