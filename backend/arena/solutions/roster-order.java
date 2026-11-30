import java.util.Arrays;
import java.util.Locale;

class Solution {
  static String[] rosterOrder(String[] names) {
    String[] values = names;
    Integer[] order = new Integer[values.length];
    String[] keys = new String[values.length];
    for (int i = 0; i < values.length; i++) {
      order[i] = i;
      keys[i] = values[i].toLowerCase(Locale.ROOT);
    }

    Arrays.sort(order, (x, y) -> {
      int byLength = Integer.compare(values[x].length(), values[y].length());
      if (byLength != 0) return byLength;
      int byKey = keys[x].compareTo(keys[y]);
      if (byKey != 0) return byKey;
      return Integer.compare(x, y);
    });

    String[] out = new String[values.length];
    for (int i = 0; i < order.length; i++) out[i] = values[order[i]];
    return out;
  }
}
