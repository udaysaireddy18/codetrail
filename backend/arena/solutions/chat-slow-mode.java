import java.util.ArrayList;
import java.util.List;

class Solution {
  static int[] rejectedMessages(int[] times, int limit, int window) {
    int[] accepted = new int[times.length];
    int head = 0;
    int count = 0;
    List<Integer> rejected = new ArrayList<Integer>();
    for (int i = 0; i < times.length; i++) {
      int t = times[i];
      while (head < count && accepted[head] <= t - window) head++;
      if (count - head < limit) accepted[count++] = t;
      else rejected.add(i);
    }
    int[] out = new int[rejected.size()];
    for (int i = 0; i < out.length; i++) out[i] = rejected.get(i).intValue();
    return out;
  }
}
