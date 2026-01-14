
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 }
];

// Check if tasks are non-overlapping
function isNonOverlapping(tasks) {
  for (let i = 1; i < tasks.length; i++) {
    if (tasks[i].start < tasks[i - 1].end) {
      return false;
    }
  }
  return true;
}

// Brute-force: try all subsets
function maxTasksBruteForce(tasks) {
  const sorted = [...tasks].sort((a, b) => a.start - b.start);
  const n = sorted.length;
  let maxCount = 0;

  const totalSubsets = 1 << n; // 2^n

  for (let mask = 0; mask < totalSubsets; mask++) {
    const subset = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) {
        subset.push(sorted[i]);
      }
    }
    if (isNonOverlapping(subset)) {
      maxCount = Math.max(maxCount, subset.length);
    }
  }

  return maxCount;
}

function maxTasksGreedy(tasks) {
  const sorted = [...tasks].sort((a, b) => a.end - b.end);
  let count = 0;
  let lastEnd = -Infinity;

  for (const task of sorted) {
    if (task.start >= lastEnd) {
      count++;
      lastEnd = task.end;
    }
  }

  return count;
}

console.log("=== SAMPLE INPUT VALIDATION ===");
console.log("Brute Force Result:", maxTasksBruteForce(tasks)); // 4
console.log("Greedy Result:", maxTasksGreedy(tasks));         // 4

function generateRandomTasks(n) {
  const result = [];
  for (let i = 0; i < n; i++) {
    const start = Math.floor(Math.random() * 10000);
    const end = start + Math.floor(Math.random() * 20) + 1;
    result.push({ start, end });
  }
  return result;
}

const largeTasks = generateRandomTasks(10000);

console.log("\n=== PERFORMANCE TEST (10,000 TASKS) ===");

console.time("Greedy Algorithm");
maxTasksGreedy(largeTasks);
console.timeEnd("Greedy Algorithm");

// ⚠️ Brute force intentionally NOT run for large input
console.log("Brute Force skipped (exponential time, not feasible).");

console.log("\n=== COMPARISON ===");

console.log(`
1) Speed:
- Greedy runs in O(n log n) due to sorting and handles large inputs efficiently.
- Brute force runs in O(2^n) and becomes unusable beyond small inputs.

2) Maintainability & Scalability:
- Greedy is short, readable, and easy to scale.
- Brute force is complex and cannot scale to production workloads.

3) Memory Usage:
- Greedy uses constant extra memory.
- Brute force has exponential memory usage from subset generation.
`);

console.log("\n=== RECOMMENDATION ===");

console.log(`
The GREEDY algorithm should be used in the final system.

Reason:
- It is fast enough for real-time processing.
- It scales to thousands of tasks per second.
- It is easy to maintain and well-proven for interval scheduling problems.

The brute-force approach is only useful for:
- Educational purposes
- Very small datasets
- Verifying correctness during testing
`);

console.log("\n=== BONUS STRESS TESTS ===");

// All overlapping
const allOverlapping = [
  { start: 1, end: 10 },
  { start: 2, end: 9 },
  { start: 3, end: 8 }
];

// All non-overlapping
const allNonOverlapping = [
  { start: 1, end: 2 },
  { start: 2, end: 3 },
  { start: 3, end: 4 }
];

// Same start or end times
const sameTimes = [
  { start: 1, end: 3 },
  { start: 1, end: 3 },
  { start: 3, end: 5 }
];

console.log("All Overlapping (Greedy):", maxTasksGreedy(allOverlapping));       // 1
console.log("All Non-Overlapping (Greedy):", maxTasksGreedy(allNonOverlapping)); // 3
console.log("Same Start/End Times (Greedy):", maxTasksGreedy(sameTimes));        // 2

console.log("\nStress tests completed successfully.");
