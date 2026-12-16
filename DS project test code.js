// ============================================================
// Air Passenger Desk — Automated Demo & Test Code (demo_test.js)
// ============================================================

const RANK_MAP = { First: 1, Business: 2, Economy: 3 };

class PriorityQueue {
  constructor() { this.items = []; }
  insert(p) {
    p.rank = RANK_MAP[p.pClass] || 3;
    let idx = this.items.findIndex(item => item.rank > p.rank);
    if (idx === -1) this.items.push(p);
    else this.items.splice(idx, 0, p);
  }
  insertFront(p) { this.items.unshift(p); }
  dequeue() { return this.items.shift(); }
}

class EconomyQueue {
  constructor() { this.items = []; }
  enqueue(p) { this.items.push(p); }
  enqueueFront(p) { this.items.unshift(p); }
  dequeue() { return this.items.shift(); }
}

class ServedStack {
  constructor() { this.items = []; }
  push(p) { this.items.unshift(p); }
  pop() { return this.items.shift(); }
  peek() { return this.items[0] || null; }
}

// --- Initialize Data Structures ---
const pq = new PriorityQueue();
const eq = new EconomyQueue();
const stack = new ServedStack();

console.log("=== 1. TEST CHECK-IN (ENQUEUE) ===");
// Test Input 1: Business Class -> Priority Queue
pq.insert({ ticketId: "T-2001", boardingNo: "B-201", name: "Hamza Tariq", passport: "3344551", flight: "PK 301", pClass: "Business" });
// Test Input 2: First Class -> Should jump AHEAD of Business Class (Rank 1 < Rank 2)
pq.insert({ ticketId: "T-2002", boardingNo: "B-202", name: "Ayesha Noor", passport: "9988771", flight: "PK 301", pClass: "First" });
// Test Input 3 & 4: Economy Class -> FIFO Queue
eq.enqueue({ ticketId: "T-2003", boardingNo: "B-203", name: "Omar Farooq", passport: "5566772", flight: "PK 305", pClass: "Economy" });
eq.enqueue({ ticketId: "T-2004", boardingNo: "B-204", name: "Sara Ali", passport: "1122998", flight: "PK 305", pClass: "Economy" });

console.log("Priority Queue Order (First before Business):", pq.items.map(p => `${p.name} (${p.pClass})`));
console.log("Economy Queue Order (FIFO):", eq.items.map(p => p.name));

console.log("\n=== 2. TEST CALL NEXT PASSENGER (DEQUEUE + PUSH TO STACK) ===");
const firstServed = pq.dequeue(); // Expect: Ayesha Noor (First Class)
stack.push(firstServed);
console.log("Boarded 1st:", firstServed.name, "| Stack TOP:", stack.peek().name);

const secondServed = pq.dequeue(); // Expect: Hamza Tariq (Business Class)
stack.push(secondServed);
console.log("Boarded 2nd:", secondServed.name, "| Stack TOP:", stack.peek().name);

console.log("\n=== 3. TEST UNDO LAST BOARDING (STACK POP -> RETURN TO FRONT) ===");
const undone = stack.pop(); // Expect: Hamza Tariq popped
pq.insertFront(undone);
console.log("Undone Passenger:", undone.name, "| Returned to PQ Front:", pq.items[0].name);

console.log("\n=== 4. TEST LINEAR SEARCH O(n) ===");
const searchQuery = "B-203";
const allPassengers = [...pq.items, ...eq.items, ...stack.items];
const found = allPassengers.find(p => p.boardingNo === searchQuery);
console.log(`Search '${searchQuery}':`, found ? `Found ${found.name} (${found.pClass})` : "Not found");
```[cite: 1]

---

### Option 2: Manual UI Test Cases (`test-inputs.md`)
Agar aap HTML page par manually test karke dikhana chahte hain, toh ye sample test inputs aur expected results bhi README ya alag file mein rakh sakte hain:

| Test Case | Input Values | Expected Output | Data Structure Tested |
| :--- | :--- | :--- | :--- |
| **1. Priority Insertion** | Name: `Ayesha Khan`, Boarding: `B-109`, Passport: `4567891`, Flight: `PK 301`, Class: `First` | Added at **#1 (HEAD)** of Priority Queue ahead of Business Class passengers (`Sana Rehman`, `Yameen Shah`) | Priority Queue `insert()` — $O(n)$ |
| **2. Economy Enqueue** | Name: `Ali Raza`, Boarding: `B-110`, Passport: `7891234`, Flight: `PK 305`, Class: `Economy` | Added at **TAIL** of Economy Queue after `Zainab Farooq` | Queue `enqueue()` — $O(1)$ |
| **3. Input Validation** | Name: `Ali123` or Passport: `ABC` | Red inline error message appears; invalid data is blocked | Regex Validation |
| **4. Board Next Passenger** | Click **Call next passenger →** | `Usman Tariq` (First Class) dequeued from Priority Queue, pushed to **TOP** of Served Stack, and 2nd window lights up on 3D plane | `dequeue()` + `push()` — $O(1)$ |
| **5. Undo Last Boarding** | Click **↩ Undo last (pop)** | Top passenger popped from Served Stack and returned to **HEAD** of their original queue | Stack `pop()` — $O(1)$ |
| **6. Linear Search** | Type `PK 757` or `1122334` in Search box | Displays matching passengers with exact queue/stack position (`#1`, `#2`, etc.) | Linear Search — $O(n)$ |
| **7. Delete Passenger** | Enter `1005` in Delete box or click **✕** | Removes passenger from Priority/Economy/Stack and logs `delete(...) O(n)` | Linear Delete — $O(n)$ |[cite: 1]

---

**Best Practice:** Aap `demo_test.js` file ko apne GitHub repo mein upload kar dein — is se aapki ma'am ki *"Demo code: a short program or set of test inputs that shows the project working"* wali requirement 100% fulfill ho jayegi!