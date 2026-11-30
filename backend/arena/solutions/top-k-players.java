import java.util.Arrays;
import java.util.List;

class Solution {
  static String[] topPlayers(Object[][] entries, int k) {
    Integer[] order = new Integer[entries.length];
    for (int i = 0; i < entries.length; i++) {
      order[i] = i;
    }
    Arrays.sort(order, (x, y) -> {
      Object left = field(entries[x], 0);
      Object right = field(entries[y], 0);
      long leftScore = ((Number) field(entries[x], 1)).longValue();
      long rightScore = ((Number) field(entries[y], 1)).longValue();
      int byScore = Long.compare(rightScore, leftScore);
      return byScore != 0 ? byScore : String.valueOf(left).compareTo(String.valueOf(right));
    });
    int count = Math.max(0, Math.min(k, entries.length));
    String[] out = new String[count];
    for (int i = 0; i < count; i++) {
      out[i] = String.valueOf(field(entries[order[i]], 0));
    }
    return out;
  }

  private static Object field(Object entry, int index) {
    if (entry instanceof List<?>) {
      return ((List<?>) entry).get(index);
    }
    return ((Object[]) entry)[index];
  }
}
