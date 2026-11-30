class Solution {
  static int[] bracketOrder(int n) {
    int[] order = {1, 2};
    while (order.length < n) {
      int size = order.length * 2;
      int[] next = new int[size];
      for (int i = 0; i < order.length; i++) {
        next[2 * i] = order[i];
        next[2 * i + 1] = size + 1 - order[i];
      }
      order = next;
    }
    return order;
  }
}
