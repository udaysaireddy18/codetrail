import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

class Solution {
  static Object[][] settleLoot(Object[][] changes) {
    TreeMap<String, Long> totals = new TreeMap<>();
    for (Object[] change : changes) {
      String item = (String) change[0];
      long amount = ((Number) change[1]).longValue();
      Long current = totals.get(item);
      totals.put(item, (current == null ? 0L : current.longValue()) + amount);
    }

    List<Object[]> result = new ArrayList<>();
    for (Map.Entry<String, Long> entry : totals.entrySet()) {
      if (entry.getValue().longValue() > 0) {
        result.add(new Object[] { entry.getKey(), entry.getValue() });
      }
    }
    return result.toArray(new Object[0][]);
  }
}
