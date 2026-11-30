import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
  static Object[][] standings(String[][] matches) {
    Map<String, Integer> wins = new HashMap<>();
    for (String[] match : matches) {
      String first = match[0];
      String second = match[1];
      String winner = match[2];
      wins.put(first, wins.getOrDefault(first, 0));
      wins.put(second, wins.getOrDefault(second, 0));
      wins.put(winner, wins.getOrDefault(winner, 0) + 1);
    }
    List<Map.Entry<String, Integer>> rows = new ArrayList<>(wins.entrySet());
    rows.sort((x, y) -> {
      int byWins = Integer.compare(y.getValue(), x.getValue());
      return byWins != 0 ? byWins : x.getKey().compareTo(y.getKey());
    });
    Object[][] out = new Object[rows.size()][2];
    for (int i = 0; i < rows.size(); i++) {
      out[i][0] = rows.get(i).getKey();
      out[i][1] = rows.get(i).getValue();
    }
    return out;
  }
}
