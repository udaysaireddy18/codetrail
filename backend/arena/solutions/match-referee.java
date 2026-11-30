class Solution {
  static Object[] refereeMatch(String[] events) {
    String state = "waiting";
    int a = 0;
    int b = 0;

    for (String rawEvent : events) {
      String event = rawEvent;
      if (state.equals("over")) break;
      if (event.equals("start") && state.equals("waiting")) {
        state = "running";
      } else if (event.equals("pause") && state.equals("running")) {
        state = "paused";
      } else if (event.equals("resume") && state.equals("paused")) {
        state = "running";
      } else if (event.equals("end") && (state.equals("running") || state.equals("paused"))) {
        state = "over";
      } else if (event.equals("goal A") && state.equals("running")) {
        a++;
      } else if (event.equals("goal B") && state.equals("running")) {
        b++;
      }
    }
    return new Object[] { a, b, state };
  }
}
