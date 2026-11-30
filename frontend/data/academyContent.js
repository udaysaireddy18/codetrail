// Static learning content for the Code Academy surface.
// Every lesson is independent of the runner: the practice link points at a
// problem that already exists in the open problem set.

export const ACADEMY_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export const ACADEMY_LANGUAGES = [
  { id: 'java', name: 'Java', blurb: 'Build clear, typed programs with strong habits.' },
  { id: 'javascript', name: 'JavaScript', blurb: 'Shape data with the language of the web.' },
  { id: 'python', name: 'Python', blurb: 'Solve problems with short, readable code.' },
  { id: 'typescript', name: 'TypeScript', blurb: 'Make data contracts explicit as systems grow.' },
];

export const ACADEMY_LESSONS = [
  {
    id: 'java-what-is-java',
    language: 'java',
    level: 'Beginner',
    title: 'What is Java?',
    minutes: 6,
    concept: 'Java is a programming language. You write source in a .java file, javac turns it into .class bytecode, and the Java Virtual Machine runs that bytecode.',
    scenario: 'A team wants one app that runs on Windows, macOS and Linux. They pick Java because the JVM gives the same runtime behavior everywhere instead of building a separate app for each machine.',
    exampleTitle: 'From source to output',
    example: `// HelloJava.java
// javac HelloJava.java   makes HelloJava.class
// java HelloJava         runs it on the JVM

public class HelloJava {
    public static void main(String[] args) {
        System.out.println("Hello from Java");
    }
}`,
    takeaway: 'You write Java once as source code. The JVM runs the compiled bytecode on any machine that has Java installed.',
    checklist: ['Java source files end in .java', 'javac compiles source into bytecode', 'The JVM runs the compiled class'],
    practice: { problemId: 'win-streak', title: 'Win Streak', difficulty: 'Easy', focus: 'See a small Java task after you understand the basic shape of a program.' },
  },
  {
    id: 'java-first-program',
    language: 'java',
    level: 'Beginner',
    title: 'Your first Java program',
    minutes: 8,
    concept: 'A runnable Java program needs a class and a main method. The file name must match the public class name.',
    scenario: 'You want to print a welcome message when a game lobby opens. Java needs one clear entry point so it knows where to start.',
    exampleTitle: 'A lobby welcome message',
    example: `public class LobbyWelcome {
    public static void main(String[] args) {
        System.out.println("Welcome to the arena");
        System.out.println("Find a match to begin");
    }
}`,
    takeaway: 'public static void main(String[] args) is the entry point. System.out.println prints a line.',
    checklist: ['Name the file LobbyWelcome.java', 'Keep the class name the same as the file', 'End each statement with a semicolon'],
    practice: { problemId: 'win-streak', title: 'Win Streak', difficulty: 'Easy', focus: 'Change the starter Java code and run it against real tests.' },
  },
  {
    id: 'java-variables',
    language: 'java',
    level: 'Beginner',
    title: 'Variables and data types',
    minutes: 10,
    concept: 'A variable is a named place for a value. Java requires you to state the type of that value when you declare it.',
    scenario: 'A player card needs a name, a win count, a win rate and an online flag. Each piece of information has a different type.',
    exampleTitle: 'A player card',
    example: `public class PlayerCard {
    public static void main(String[] args) {
        String name = "Nova";
        int wins = 7;
        double winRate = 0.83;
        boolean online = true;

        System.out.println(name + " has " + wins + " wins");
        System.out.println("Online: " + online);
    }
}`,
    takeaway: 'Use int for whole numbers, double for decimals, boolean for true or false, and String for text.',
    checklist: ['Declare the type before the name', 'Use quotes around text', 'Match the value to the right type'],
    practice: { problemId: 'rating-tier', title: 'Rating Tier', difficulty: 'Easy', focus: 'Read an integer input and make a decision from it.' },
  },
  {
    id: 'java-flow',
    language: 'java',
    level: 'Beginner',
    title: 'Decisions and loops',
    minutes: 12,
    concept: 'if statements choose a path. for loops repeat work a known number of times. Together they turn a list of steps into a program.',
    scenario: 'A warm-up screen runs three rounds. It prints each round number and skips the second round while the player takes a breath.',
    exampleTitle: 'A three round warm-up',
    example: `public class Warmup {
    public static void main(String[] args) {
        for (int round = 1; round <= 3; round++) {
            if (round == 2) {
                System.out.println("Take a breath");
                continue;
            }
            System.out.println("Round " + round);
        }
    }
}`,
    takeaway: 'A loop repeats the block. continue jumps to the next loop turn without running the rest of the block.',
    checklist: ['Use if for a condition', 'Use for when you know the repeat count', 'Use braces around each block'],
    practice: { problemId: 'round-totals', title: 'Round Totals', difficulty: 'Easy', focus: 'Loop through rounds and keep a running total.' },
  },
  {
    id: 'java-beginner',
    language: 'java',
    level: 'Beginner',
    title: 'Turn a rulebook into code',
    minutes: 8,
    concept: 'Variables, comparisons and small methods turn a written rule into a decision your program can repeat.',
    scenario: 'A lobby needs to show a badge after each ranked match. The rule changes as players climb, so the logic belongs in one method rather than scattered through the screen code.',
    exampleTitle: 'Rating badges',
    example: `public class RatingBadge {
    static String badgeFor(int rating) {
        if (rating >= 2400) return "Legend";
        if (rating >= 1800) return "Gold";
        if (rating >= 1200) return "Silver";
        return "Bronze";
    }

    public static void main(String[] args) {
        System.out.println(badgeFor(1850)); // Gold
    }
}`,
    takeaway: 'Put a rule in one named method, then test the edges of each condition.',
    checklist: ['Name the value you are classifying', 'Check the largest threshold first', 'Return a default for everything else'],
    practice: { problemId: 'rating-tier', title: 'Rating Tier', difficulty: 'Easy', focus: 'Classify ratings with the same kind of threshold logic.' },
  },
  {
    id: 'java-intermediate',
    language: 'java',
    level: 'Intermediate',
    title: 'Keep the first of each kind',
    minutes: 12,
    concept: 'A HashSet answers "have I seen this before?" in constant time, which keeps a pass over messages linear.',
    scenario: 'A moderation queue receives thousands of chat lines. The panel only wants the first message from each sender, in the order they arrived.',
    exampleTitle: 'Unique senders in a chat queue',
    example: `import java.util.*;

public class ChatQueue {
    static List<String> firstSenders(List<String> messages) {
        Set<String> seen = new HashSet<>();
        List<String> result = new ArrayList<>();
        for (String message : messages) {
            String sender = message.split(":", 2)[0];
            if (seen.add(sender)) result.add(sender);
        }
        return result;
    }
}`,
    takeaway: 'Combine a Set for membership with a List for order. Neither structure alone gives you both.',
    checklist: ['Parse the field you care about', 'Use add to test and insert at once', 'Keep insertion order in a separate list'],
    practice: { problemId: 'loot-ledger', title: 'Loot Ledger', difficulty: 'Medium', focus: 'Use hash-based counting to reconcile many items.' },
  },
  {
    id: 'java-advanced',
    language: 'java',
    level: 'Advanced',
    title: 'Group players without repeated passes',
    minutes: 18,
    concept: 'Union-find tracks connected components with almost constant-time union and find operations.',
    scenario: 'A community tool groups players who have played together. Once two players are linked, their whole groups should merge without rescanning the roster.',
    exampleTitle: 'Friend groups',
    example: `class UnionFind {
    private final int[] parent;

    UnionFind(int size) {
        parent = new int[size];
        for (int i = 0; i < size; i++) parent[i] = i;
    }

    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    void union(int a, int b) {
        parent[find(a)] = find(b);
    }

    int groups(int size) {
        int count = 0;
        for (int i = 0; i < size; i++) if (find(i) == i) count++;
        return count;
    }
}`,
    takeaway: 'Path compression keeps repeated lookups cheap, which matters when the relationship list is long.',
    checklist: ['Give every item its own parent', 'Union roots, not raw indexes', 'Count roots to count groups'],
    practice: { problemId: 'friend-groups', title: 'Friend Groups', difficulty: 'Medium', focus: 'Apply union-find to a real graph of relationships.' },
  },
  {
    id: 'java-expert',
    language: 'java',
    level: 'Expert',
    title: 'Find the shortest safe route',
    minutes: 22,
    concept: 'Breadth-first search explores by distance, so the first time it reaches a cell is the shortest path in an unweighted grid.',
    scenario: 'A matchmaking map marks blocked tiles. The service needs to know how many steps a player needs to reach the exit before it shows an estimated travel time.',
    exampleTitle: 'Steps to the exit',
    example: `import java.util.*;

public class SafeRoute {
    static int stepsToExit(int[][] grid) {
        int rows = grid.length, cols = grid[0].length;
        boolean[][] seen = new boolean[rows][cols];
        Queue<int[]> queue = new ArrayDeque<>();
        queue.offer(new int[]{0, 0, 0});
        seen[0][0] = true;
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

        while (!queue.isEmpty()) {
            int[] cur = queue.poll();
            if (cur[0] == rows - 1 && cur[1] == cols - 1) return cur[2];
            for (int[] d : dirs) {
                int r = cur[0] + d[0], c = cur[1] + d[1];
                if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
                if (grid[r][c] == 1 || seen[r][c]) continue;
                seen[r][c] = true;
                queue.offer(new int[]{r, c, cur[2] + 1});
            }
        }
        return -1;
    }
}`,
    takeaway: 'Mark a cell as seen when you enqueue it, not when you dequeue it, or the queue can grow with duplicates.',
    checklist: ['Store distance with each position', 'Skip out-of-bounds and blocked cells', 'Return -1 when the exit is unreachable'],
    practice: { problemId: 'breach-run', title: 'Breach Run', difficulty: 'Hard', focus: 'Use BFS on a grid to reason about reachability and distance.' },
  },

  {
    id: 'javascript-beginner',
    language: 'javascript',
    level: 'Beginner',
    title: 'Add things up with reduce',
    minutes: 8,
    concept: 'reduce folds an array into one value, which is perfect for totals, counts and running scores.',
    scenario: 'A cart page needs a subtotal before tax. Items have a price and a quantity, and the number of items changes as the player shops.',
    exampleTitle: 'Cart subtotal',
    example: `function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

cartTotal([
  { price: 8, qty: 2 },
  { price: 5, qty: 1 },
]); // 21`,
    takeaway: 'Always give reduce an initial value so an empty array returns a clean zero.',
    checklist: ['Name the accumulator clearly', 'Multiply price by quantity', 'Start from zero'],
    practice: { problemId: 'round-totals', title: 'Round Totals', difficulty: 'Easy', focus: 'Build running totals over a sequence of rounds.' },
  },
  {
    id: 'javascript-intermediate',
    language: 'javascript',
    level: 'Intermediate',
    title: 'Measure a moving window',
    minutes: 12,
    concept: 'Two pointers over sorted times let you check a rolling interval without rescanning the whole list each time.',
    scenario: "A live event needs the busiest ten minute window so the UI can show peak lobby size. Player join times arrive sorted.",
    exampleTitle: 'Peak lobby size',
    example: `function busiestWindow(times, windowMs) {
  let best = 0;
  let left = 0;

  for (let right = 0; right < times.length; right++) {
    while (times[right] - times[left] > windowMs) left++;
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    takeaway: 'Move the left pointer only while the window is too wide. Each time enters and leaves at most once.',
    checklist: ['Keep times sorted', 'Advance left until the window fits', 'Update the best count after shrinking'],
    practice: { problemId: 'chat-slow-mode', title: 'Chat Slow Mode', difficulty: 'Medium', focus: 'Apply a queue and window rule to a stream of messages.' },
  },
  {
    id: 'javascript-advanced',
    language: 'javascript',
    level: 'Advanced',
    title: 'Merge overlapping bookings',
    minutes: 16,
    concept: 'Sorting intervals by start time turns an overlapping mess into a single left to right merge.',
    scenario: 'A tournament calendar stores practice slots. Overlapping slots should appear as one block so players see when a room is reserved.',
    exampleTitle: 'Reserved blocks',
    example: `function mergeSessions(sessions) {
  const sorted = [...sessions].sort((a, b) => a[0] - b[0]);
  const merged = [];

  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];
    if (!last || start > last[1]) merged.push([start, end]);
    else last[1] = Math.max(last[1], end);
  }
  return merged;
}`,
    takeaway: 'Copy the array before sorting so caller data stays unchanged.',
    checklist: ['Sort by start time', 'Extend the last block when intervals touch', 'Push a new block only on a gap'],
    practice: { problemId: 'merge-sessions', title: 'Merge Sessions', difficulty: 'Medium', focus: 'Merge intervals with a stable, readable pass.' },
  },
  {
    id: 'javascript-expert',
    language: 'javascript',
    level: 'Expert',
    title: 'Spend a budget wisely',
    minutes: 24,
    concept: 'Zero or one knapsack dynamic programming tries each item once and keeps the best value for every budget.',
    scenario: 'A season pass offers bundles with different costs and rewards. A player has a fixed token budget and wants the highest total reward.',
    exampleTitle: 'Best reward for a budget',
    example: `function maxPrize(budget, costs, values) {
  const dp = Array(budget + 1).fill(0);

  for (let i = 0; i < costs.length; i++) {
    for (let b = budget; b >= costs[i]; b--) {
      dp[b] = Math.max(dp[b], dp[b - costs[i]] + values[i]);
    }
  }
  return dp[budget];
}`,
    takeaway: 'Iterate the budget backwards so each bundle can be used once, not many times.',
    checklist: ['Index dp by spent budget', 'Walk budgets downward', 'Read the answer at the full budget'],
    practice: { problemId: 'prize-schedule', title: 'Prize Schedule', difficulty: 'Hard', focus: 'Apply dynamic programming under a capacity constraint.' },
  },

  {
    id: 'python-beginner',
    language: 'python',
    level: 'Beginner',
    title: 'Count what people type',
    minutes: 8,
    concept: 'A Counter turns a list of tokens into a frequency table without a manual dictionary loop.',
    scenario: 'A chat overlay wants to highlight the most used emote in a message so the stream can react to the crowd.',
    exampleTitle: 'Most used emote',
    example: `from collections import Counter

def top_emote(message):
    counts = Counter(message.split())
    return counts.most_common(1)[0] if counts else ("", 0)`,
    takeaway: 'Handle the empty input before indexing into the result.',
    checklist: ['Split the message into tokens', 'Count with Counter', 'Return a safe default for empty chat'],
    practice: { problemId: 'emote-count', title: 'Emote Count', difficulty: 'Easy', focus: 'Count tokens and compare frequencies.' },
  },
  {
    id: 'python-intermediate',
    language: 'python',
    level: 'Intermediate',
    title: 'Keep only the fastest few',
    minutes: 12,
    concept: 'A heap of size k tracks the k best items while using memory proportional to k, not to the whole input.',
    scenario: 'A race feed emits lap times all day. The summary card only needs the five fastest laps, even after thousands of races.',
    exampleTitle: 'Top k laps',
    example: `import heapq

def fastest_laps(laps, k):
    heap = []
    for lap in laps:
        if len(heap) < k:
            heapq.heappush(heap, -lap)
        elif lap < -heap[0]:
            heapq.heapreplace(heap, -lap)
    return sorted(-lap for lap in heap)`,
    takeaway: 'Negate times because Python heaps are min heaps, and the worst kept lap sits at the root.',
    checklist: ['Keep the heap at size k', 'Replace only when the new lap is faster', 'Sort on the way out'],
    practice: { problemId: 'fastest-laps', title: 'Fastest Laps', difficulty: 'Medium', focus: 'Use a heap to merge or select ordered results.' },
  },
  {
    id: 'python-advanced',
    language: 'python',
    level: 'Advanced',
    title: 'Unlock work in the right order',
    minutes: 18,
    concept: 'Topological sort orders items so every prerequisite appears before the thing that depends on it.',
    scenario: 'A training portal unlocks modules only after their prerequisites. It needs a valid order before it can show a learning plan.',
    exampleTitle: 'Course unlock order',
    example: `from collections import defaultdict, deque

def unlock_order(courses, prereqs):
    graph = defaultdict(list)
    indegree = {course: 0 for course in courses}

    for before, after in prereqs:
        graph[before].append(after)
        indegree[after] += 1

    queue = deque([c for c in courses if indegree[c] == 0])
    order = []
    while queue:
        course = queue.popleft()
        order.append(course)
        for nxt in graph[course]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order`,
    takeaway: 'A queue of zero-indegree nodes gives a stable order. A short result means there is a cycle.',
    checklist: ['Count incoming prerequisites', 'Start with nodes that need nothing', 'Decrement as each prerequisite is satisfied'],
    practice: { problemId: 'unlock-order', title: 'Unlock Order', difficulty: 'Medium', focus: 'Model dependencies as a graph and produce an order.' },
  },
  {
    id: 'python-expert',
    language: 'python',
    level: 'Expert',
    title: 'Compare sequences with edits',
    minutes: 24,
    concept: 'Edit distance dynamic programming compares every prefix pair, so insertions, deletions and substitutions are all considered.',
    scenario: 'A replay search matches player tags even after small typos. It needs a score for how many edits separate two tags.',
    exampleTitle: 'Tag edit distance',
    example: `def min_edits(a, b):
    prev = list(range(len(b) + 1))

    for i, ca in enumerate(a, 1):
        curr = [i]
        for j, cb in enumerate(b, 1):
            curr.append(min(
                prev[j] + 1,
                curr[j - 1] + 1,
                prev[j - 1] + (ca != cb),
            ))
        prev = curr
    return prev[-1]`,
    takeaway: 'Keep only the previous row and the current row. Full tables waste memory on long strings.',
    checklist: ['Initialise the empty prefix cases', 'Fill left to right, top to bottom', 'Read the final cell'],
    practice: { problemId: 'tag-distance', title: 'Tag Distance', difficulty: 'Hard', focus: 'Use string dynamic programming to measure similarity.' },
  },

  {
    id: 'typescript-beginner',
    language: 'typescript',
    level: 'Beginner',
    title: 'Make a rule impossible to misread',
    minutes: 8,
    concept: 'A typed function states what comes in and what goes out, so callers see the contract before they run the code.',
    scenario: 'A profile card shows a badge next to a rating. The badge rule is simple, but it is called from several screens and should never return a surprise value.',
    exampleTitle: 'Typed badge rule',
    example: `function badgeFor(rating: number): string {
  if (rating >= 2400) return 'Legend';
  if (rating >= 1800) return 'Gold';
  return rating >= 1200 ? 'Silver' : 'Bronze';
}`,
    takeaway: 'Types do not replace tests, but they remove a whole class of wrong inputs.',
    checklist: ['Annotate parameters and return type', 'Keep branches mutually exclusive', 'Return one default value'],
    practice: { problemId: 'rating-tier', title: 'Rating Tier', difficulty: 'Easy', focus: 'Translate a written rule into a typed function.' },
  },
  {
    id: 'typescript-intermediate',
    language: 'typescript',
    level: 'Intermediate',
    title: 'Rank a leaderboard safely',
    minutes: 12,
    concept: 'Typed records plus a sorted list of distinct scores produce dense ranks without mutating the input.',
    scenario: 'A leaderboard API receives player scores and must attach a rank. Ties share a rank and the next score continues at the next number.',
    exampleTitle: 'Dense ranks',
    example: `type Player = { name: string; score: number };

function denseRank(players: Player[]): Array<Player & { rank: number }> {
  const scores = [...new Set(players.map(p => p.score))].sort((a, b) => b - a);

  return players
    .map(p => ({ ...p, rank: scores.indexOf(p.score) + 1 }))
    .sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name));
}`,
    takeaway: 'Spread each player into a new object so the API never changes the data it was given.',
    checklist: ['Collect unique scores', 'Sort scores descending', 'Map rank back onto copied records'],
    practice: { problemId: 'leaderboard-rank', title: 'Leaderboard Rank', difficulty: 'Easy', focus: 'Sort values and assign ranks to records.' },
  },
  {
    id: 'typescript-advanced',
    language: 'typescript',
    level: 'Advanced',
    title: 'Apply boosts with a difference array',
    minutes: 16,
    concept: 'A difference array turns many range updates into two writes each, then one prefix pass recovers the final values.',
    scenario: 'A map applies limited-time zone boosts before a match starts. Thousands of boosts overlap, so updating every cell in each range would be too slow.',
    exampleTitle: 'Strongest boosted zone',
    example: `function bestZone(length: number, boosts: Array<[number, number, number]>): number {
  const diff = Array(length + 1).fill(0);

  for (const [start, end, value] of boosts) {
    diff[start] += value;
    diff[end + 1] -= value;
  }

  let running = 0;
  let best = 0;
  for (let i = 0; i < length; i++) {
    running += diff[i];
    best = Math.max(best, running);
  }
  return best;
}`,
    takeaway: 'One extra slot at the end lets a boost stop cleanly at the last index.',
    checklist: ['Write the start and end plus one', 'Walk the array once with a running total', 'Track the maximum seen'],
    practice: { problemId: 'zone-boosts', title: 'Zone Boosts', difficulty: 'Medium', focus: 'Handle overlapping ranges efficiently.' },
  },
  {
    id: 'typescript-expert',
    language: 'typescript',
    level: 'Expert',
    title: 'Cover every required skill',
    minutes: 24,
    concept: 'Bitmask dynamic programming represents a set of covered skills as an integer, then relaxes it with each candidate.',
    scenario: 'A squad picker must cover a set of required roles at the lowest token cost. Each player covers several roles at once.',
    exampleTitle: 'Cheapest complete squad',
    example: `function cheapestSquad(skills: number[], costs: number[], need: number): number {
  const size = need + 1;
  const dp = Array(size).fill(Infinity);
  dp[0] = 0;

  for (let i = 0; i < skills.length; i++) {
    for (let coverage = 0; coverage < size; coverage++) {
      if (dp[coverage] === Infinity) continue;
      const next = coverage | skills[i];
      dp[next] = Math.min(dp[next], dp[coverage] + costs[i]);
    }
  }
  return dp[need] === Infinity ? -1 : dp[need];
}`,
    takeaway: 'OR combines coverage sets. Infinity means no tested squad has reached that coverage yet.',
    checklist: ['Encode required roles as bits', 'Use coverage as the dp index', 'Read the full mask at the end'],
    practice: { problemId: 'squad-roles', title: 'Squad Roles', difficulty: 'Hard', focus: 'Solve a set-cover style problem with bitmasks.' },
  },
];

// Each level has a short check. A learner must answer every question correctly
// before the next level unlocks. Getting it wrong keeps them on the same level
// so they can read the explanation again and retry.
const CHECKPOINTS = {
  'java-what-is-java': [
    { prompt: 'Which tool turns Java source code into bytecode?', options: ['javac', 'The browser', 'The JVM'], answer: 0, why: 'javac compiles a .java file into a .class file of bytecode.' },
    { prompt: 'What runs Java bytecode?', options: ['The compiler', 'The Java Virtual Machine', 'A text editor'], answer: 1, why: 'The JVM runs the compiled class on the machine.' },
  ],
  'java-first-program': [
    { prompt: 'Which method is the entry point of a Java program?', options: ['start()', 'main()', 'run()'], answer: 1, why: 'Java starts with public static void main(String[] args).' },
    { prompt: 'What must match a public Java class name?', options: ['The method name', 'The package name', 'The file name'], answer: 2, why: 'LobbyWelcome belongs in LobbyWelcome.java.' },
  ],
  'java-variables': [
    { prompt: 'Which type stores true or false?', options: ['int', 'boolean', 'String'], answer: 1, why: 'boolean holds one of two values: true or false.' },
    { prompt: 'Which line stores text in Java?', options: ['String name = "Nova";', 'name = 7;', 'double name = Nova;'], answer: 0, why: 'Text is a String and needs quotes.' },
  ],
  'java-flow': [
    { prompt: 'What does the for loop in this lesson do?', options: ['Runs once', 'Runs forever', 'Repeats the block three times'], answer: 2, why: 'It starts at 1 and stops after round 3.' },
    { prompt: 'What does continue do inside a loop?', options: ['Ends the program', 'Skips the rest of this loop turn', 'Starts a new class'], answer: 1, why: 'continue jumps straight to the next loop turn.' },
  ],
  'java-beginner': [
    { prompt: 'Why check the largest rating threshold first?', options: ['So higher tiers match before lower ones', 'So the code is shorter', 'So Java skips compilation'], answer: 0, why: 'A 2400 player also matches lower thresholds, so the largest must win.' },
    { prompt: 'What should the final return be?', options: ['Legend', 'Gold', 'Bronze'], answer: 2, why: 'Bronze is the default when no higher threshold matches.' },
  ],
  'java-intermediate': [
    { prompt: 'Why use a HashSet in this lesson?', options: ['To sort messages', 'To test whether a sender was seen', 'To print faster'], answer: 1, why: 'HashSet gives fast membership checks.' },
    { prompt: 'Why keep a List as well?', options: ['To preserve arrival order', 'To remove duplicates', 'To compile the code'], answer: 0, why: 'A HashSet does not keep order, so the List records it.' },
  ],
  'java-advanced': [
    { prompt: 'What does union(a, b) do in union-find?', options: ['Deletes both players', 'Sorts the roster', 'Merges their groups'], answer: 2, why: 'Union links the two roots, merging the components.' },
    { prompt: 'How do you count the remaining groups?', options: ['Count every array slot', 'Count indexes that are their own root', 'Count union calls'], answer: 1, why: 'Each root represents one component.' },
  ],
  'java-expert': [
    { prompt: 'Why does BFS find the shortest route first on an unweighted grid?', options: ['It explores by distance', 'It checks the exit first', 'It sorts all paths'], answer: 0, why: 'BFS visits cells layer by layer from the start.' },
    { prompt: 'When should a cell be marked as seen?', options: ['When the program ends', 'When it is added to the queue', 'Only after reaching the exit'], answer: 1, why: 'Marking on enqueue prevents duplicate queue entries.' },
  ],
  'javascript-beginner': [
    { prompt: 'What does reduce do?', options: ['Sorts an array', 'Builds a new array', 'Folds an array into one value'], answer: 2, why: 'reduce keeps one accumulator as it walks the array.' },
    { prompt: 'Why pass 0 as the initial value?', options: ['So an empty cart totals zero', 'So prices become integers', 'So reduce can sort'], answer: 0, why: 'An empty array returns the initial value.' },
  ],
  'javascript-intermediate': [
    { prompt: 'Why move the left pointer forward?', options: ['To make the window larger', 'To keep the window within the time limit', 'To sort the times'], answer: 1, why: 'It removes old times until the window fits again.' },
    { prompt: 'What must be true about the times?', options: ['They are sorted', 'They are all equal', 'They are strings'], answer: 0, why: 'Two pointers need ordered times.' },
  ],
  'javascript-advanced': [
    { prompt: 'What is the first sort key for merging intervals?', options: ['End time', 'Length', 'Start time'], answer: 2, why: 'Sorting by start time makes a single left to right merge possible.' },
    { prompt: 'Why copy the array before sorting?', options: ['To make it faster', 'To avoid changing caller data', 'To remove overlaps'], answer: 1, why: 'sort mutates the original array.' },
  ],
  'javascript-expert': [
    { prompt: 'Why walk the budget backwards?', options: ['So each item is used once', 'So the array stays sorted', 'So values can be negative'], answer: 0, why: 'Backward iteration prevents reusing the same item in one pass.' },
    { prompt: 'What does dp[b] store?', options: ['The cost of item b', 'The best value at budget b', 'The number of items'], answer: 1, why: 'Each slot holds the best total value for that budget.' },
  ],
  'python-beginner': [
    { prompt: 'What does Counter create from a list of tokens?', options: ['A sorted list', 'A frequency table', 'A random sample'], answer: 1, why: 'Counter maps each token to its count.' },
    { prompt: 'Why check for an empty message?', options: ['To avoid a syntax error', 'To return a safe default', 'To make Counter work'], answer: 1, why: 'most_common(1) returns nothing when there are no tokens.' },
  ],
  'python-intermediate': [
    { prompt: 'Why keep the heap at size k?', options: ['Memory stays proportional to k', 'Python cannot sort lists', 'It removes all duplicates'], answer: 0, why: 'Only the best k items need to be stored.' },
    { prompt: 'Why negate lap times?', options: ['To make them strings', 'Python heaps are min heaps', 'To reverse the list'], answer: 1, why: 'Negation makes the worst kept lap sit at the root.' },
  ],
  'python-advanced': [
    { prompt: 'Which courses can start the queue?', options: ['Courses with the most students', 'Courses with zero prerequisites', 'The last course'], answer: 1, why: 'They have no incoming edges.' },
    { prompt: 'What does a short result suggest?', options: ['A cycle in prerequisites', 'Too many courses', 'A missing heap'], answer: 0, why: 'A cycle leaves nodes with indegree greater than zero.' },
  ],
  'python-expert': [
    { prompt: 'Which cells fill one row of the edit distance table?', options: ['Only the first', 'Only the last', 'Previous row, left cell and top-left cell'], answer: 2, why: 'Those three values cover insert, delete and substitute.' },
    { prompt: 'Why keep only two rows?', options: ['It is required by Python', 'It saves memory', 'It avoids loops'], answer: 1, why: 'Each row only needs the one before it.' },
  ],
  'typescript-beginner': [
    { prompt: 'What does : string after the parameter mean?', options: ['The function returns text', 'The function is asynchronous', 'The parameter must be a string'], answer: 2, why: 'Type annotations state the expected input type.' },
    { prompt: 'What do types help prevent?', options: ['All bugs', 'Wrong-shaped inputs', 'Slow code'], answer: 1, why: 'Types catch many incorrect values before runtime.' },
  ],
  'typescript-intermediate': [
    { prompt: 'How are the rank scores ordered?', options: ['Alphabetically', 'By original position', 'Highest score first'], answer: 2, why: 'Rank 1 belongs to the highest score.' },
    { prompt: 'Why spread each player into a new object?', options: ['To avoid mutating the input', 'To make scores larger', 'To sort strings'], answer: 0, why: 'Spread creates a copy before adding the rank.' },
  ],
  'typescript-advanced': [
    { prompt: 'What two writes represent a range boost?', options: ['Add at start, subtract at end + 1', 'Add at both ends', 'Subtract at start, add at end'], answer: 0, why: 'Those two writes make the boost start and stop cleanly.' },
    { prompt: 'How do you recover final values?', options: ['Sort the diff array', 'Multiply each slot', 'Take one prefix pass'], answer: 2, why: 'A running total over diff gives each zone value.' },
  ],
  'typescript-expert': [
    { prompt: 'What does the OR operator do in this DP?', options: ['Combines covered skills', 'Adds costs', 'Counts players'], answer: 0, why: 'Bitwise OR merges two coverage sets.' },
    { prompt: 'What does Infinity mean in the dp array?', options: ['A very expensive squad', 'No squad reaches that coverage yet', 'The answer is found'], answer: 1, why: 'Infinity is the starting value for unreachable states.' },
  ],
};

export function checkpointFor(lessonId) {
  return CHECKPOINTS[lessonId] || [];
}

export function lessonsFor(language, stage) {
  return ACADEMY_LESSONS.filter(lesson => lesson.language === language && (!stage || lesson.level === stage));
}
