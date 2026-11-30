import java.util.HashMap;
import java.util.Map;

class Solution {
  static class Node {
    int count;
    Map<Character, Node> next = new HashMap<Character, Node>();
  }

  static int[] countByPrefix(String[] handles, String[] prefixes) {
    Node root = new Node();
    for (String raw : handles) {
      String handle = raw;
      Node node = root;
      node.count++;
      for (int i = 0; i < handle.length(); i++) {
        char ch = handle.charAt(i);
        if (!node.next.containsKey(ch)) node.next.put(ch, new Node());
        node = node.next.get(ch);
        node.count++;
      }
    }
    int[] out = new int[prefixes.length];
    for (int i = 0; i < prefixes.length; i++) {
      String prefix = prefixes[i];
      Node node = root;
      boolean found = true;
      for (int j = 0; j < prefix.length(); j++) {
        node = node.next.get(prefix.charAt(j));
        if (node == null) {
          found = false;
          break;
        }
      }
      out[i] = found ? node.count : 0;
    }
    return out;
  }
}
