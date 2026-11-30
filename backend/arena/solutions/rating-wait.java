class Solution {
  static int[] daysUntilHigher(int[] ratings) {
    int n = ratings.length;
    int[] wait = new int[n];
    int[] stack = new int[n];
    int top = -1;

    for (int i = 0; i < n; i++) {
      while (top >= 0 && ratings[stack[top]] < ratings[i]) {
        int j = stack[top--];
        wait[j] = i - j;
      }
      stack[++top] = i;
    }
    return wait;
  }
}
