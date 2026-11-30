class Solution {
  static int countFriendGroups(int n, int[][] friendships) {
    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    int groups = n;
    for (int[] pair : friendships) {
      int ra = find(parent, pair[0]);
      int rb = find(parent, pair[1]);
      if (ra != rb) {
        parent[ra] = rb;
        groups--;
      }
    }
    return groups;
  }

  private static int find(int[] parent, int x) {
    while (parent[x] != x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  }
}
