export interface QuestionItem {
  id: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface QuizPayload {
  title: string;
  topic: string;
  description: string;
  difficulty: string;
  questions: QuestionItem[];
}

export const SAMPLE_QUIZZES: Record<string, { easy: QuestionItem[]; medium: QuestionItem[]; hard: QuestionItem[] }> = {
  javascript: {
    easy: [
      {
        id: "js-e-1",
        question: "Which keyword is used to declare a block-scoped variable in modern JavaScript?",
        options: ["var", "let", "dim", "def"],
        answer: "let",
        explanation: "`let` (along with `const`) was introduced in ES6 (ES2015) to declare block-scoped variables, unlike `var` which is function-scoped."
      },
      {
        id: "js-e-2",
        question: "What is the output of `typeof NaN` in JavaScript?",
        options: ["number", "NaN", "undefined", "object"],
        answer: "number",
        explanation: "In JavaScript, `NaN` stands for 'Not a Number', but its primitive type according to IEEE 754 floating-point standard is `number`."
      },
      {
        id: "js-e-3",
        question: "Which method converts a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.convert()"],
        answer: "JSON.parse()",
        explanation: "`JSON.parse()` takes a valid JSON string and parses it into a JavaScript object. `JSON.stringify()` converts an object to a string."
      },
      {
        id: "js-e-4",
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["//", "/*", "#", "--"],
        answer: "//",
        explanation: "Double slashes `//` indicate single-line comments in JavaScript, while `/* */` is used for multi-line comments."
      },
      {
        id: "js-e-5",
        question: "What will `Boolean(0)` return in JavaScript?",
        options: ["true", "false", "undefined", "null"],
        answer: "false",
        explanation: "`0` is a falsy value in JavaScript, so `Boolean(0)` evaluates to `false`."
      }
    ],
    medium: [
      {
        id: "js-m-1",
        question: "What is the primary difference between `==` and `===` operators?",
        options: [
          "`===` checks both value and type without coercion, while `==` performs type coercion",
          "`==` is faster than `===`",
          "`===` is only for strings, while `==` is for numbers",
          "`==` creates a deep copy while `===` creates a shallow copy"
        ],
        answer: "`===` checks both value and type without coercion, while `==` performs type coercion",
        explanation: "The strict equality operator `===` checks both value and type without type coercion, whereas `==` coerces values to matching types before comparison."
      },
      {
        id: "js-m-2",
        question: "What is the output of `[1, 2, 3] + [4, 5, 6]` in JavaScript?",
        options: [
          "\"1,2,34,5,6\"",
          "[1, 2, 3, 4, 5, 6]",
          "Error: Cannot add arrays",
          "NaN"
        ],
        answer: "\"1,2,34,5,6\"",
        explanation: "The `+` operator on arrays coerces both arrays to strings ('1,2,3' and '4,5,6') and concatenates them, producing '1,2,34,5,6'."
      },
      {
        id: "js-m-3",
        question: "What is a JavaScript Closure?",
        options: [
          "A function bundled together with references to its surrounding lexical environment",
          "A method to close browser tabs programmatically",
          "A design pattern to terminate running promises",
          "A syntax for creating private class methods in ES5"
        ],
        answer: "A function bundled together with references to its surrounding lexical environment",
        explanation: "A closure gives a function access to its outer scope even after the outer function has executed and returned."
      },
      {
        id: "js-m-4",
        question: "Which of the following array methods does NOT mutate the original array?",
        options: ["map()", "splice()", "push()", "reverse()"],
        answer: "map()",
        explanation: "`map()` returns a new array with transformed elements and leaves the original array untouched. `splice()`, `push()`, and `reverse()` mutate in-place."
      },
      {
        id: "js-m-5",
        question: "What does the Event Loop in JavaScript do?",
        options: [
          "Monitors the Call Stack and Task Queue to push pending callbacks when the stack is empty",
          "Compiles JavaScript code into native machine assembly",
          "Manages memory garbage collection for circular object references",
          "Encrypts network requests made via fetch API"
        ],
        answer: "Monitors the Call Stack and Task Queue to push pending callbacks when the stack is empty",
        explanation: "The event loop continuously checks if the call stack is empty, and if so, moves callbacks from the microtask and macrotask queues to the call stack."
      }
    ],
    hard: [
      {
        id: "js-h-1",
        question: "In the JavaScript Microtask Queue vs Macrotask Queue, which of the following executes first after the call stack clears?",
        options: [
          "Promise.resolve().then(...) microtask",
          "setTimeout(..., 0) macrotask",
          "setImmediate(...) macrotask",
          "requestAnimationFrame(...) callback"
        ],
        answer: "Promise.resolve().then(...) microtask",
        explanation: "Microtasks (such as Promise `.then` handlers and `queueMicrotask`) have higher priority and are completely drained before the next macrotask is processed."
      },
      {
        id: "js-h-2",
        question: "What is the purpose of the `WeakMap` data structure in JavaScript?",
        options: [
          "Holds keys weakly without preventing garbage collection of referenced key objects",
          "Allows storing primitive numbers as map keys with faster lookup",
          "Automatically sorts key-value pairs by insertion timestamp",
          "Persists key-value data across browser sessions in indexedDB"
        ],
        answer: "Holds keys weakly without preventing garbage collection of referenced key objects",
        explanation: "In a `WeakMap`, keys must be objects and are held weakly, meaning if no other references to the key object exist, it can be garbage collected."
      },
      {
        id: "js-h-3",
        question: "What does `Object.freeze()` do compared to `Object.seal()`?",
        options: [
          "`Object.freeze()` makes existing properties non-writable in addition to preventing property additions and deletions",
          "`Object.seal()` prevents reading properties",
          "`Object.freeze()` only works on Arrays while `Object.seal()` works on Objects",
          "Both do identical operations with no differences"
        ],
        answer: "`Object.freeze()` makes existing properties non-writable in addition to preventing property additions and deletions",
        explanation: "`Object.seal()` prevents adding or deleting properties but allows modifying existing writable properties. `Object.freeze()` additionally makes all existing data properties non-writable (`writable: false`)."
      }
    ]
  },
  python: {
    easy: [
      {
        id: "py-e-1",
        question: "What is the correct file extension for Python files?",
        options: [".py", ".python", ".pt", ".p"],
        answer: ".py",
        explanation: "Python source files use the `.py` file extension."
      },
      {
        id: "py-e-2",
        question: "Which data type is immutable in Python?",
        options: ["tuple", "list", "dict", "set"],
        answer: "tuple",
        explanation: "Tuples and strings are immutable in Python, meaning their elements cannot be modified after creation."
      },
      {
        id: "py-e-3",
        question: "How do you create a function in Python?",
        options: ["def my_func():", "function my_func():", "create my_func():", "fn my_func():"],
        answer: "def my_func():",
        explanation: "In Python, the `def` keyword defines a function."
      }
    ],
    medium: [
      {
        id: "py-m-1",
        question: "What is the difference between `list.append()` and `list.extend()` in Python?",
        options: [
          "`append()` adds the argument as a single element, while `extend()` iterates through an iterable and adds each item",
          "`extend()` only works with strings",
          "`append()` creates a new list, `extend()` mutates in-place",
          "`append()` is deprecated in Python 3"
        ],
        answer: "`append()` adds the argument as a single element, while `extend()` iterates through an iterable and adds each item",
        explanation: "`append([1, 2])` nests the list as a single sub-element, whereas `extend([1, 2])` appends elements `1` and `2` individually."
      },
      {
        id: "py-m-2",
        question: "What is the Global Interpreter Lock (GIL) in CPython?",
        options: [
          "A mutex that protects access to Python objects, preventing multiple native threads from executing Python bytecode simultaneously",
          "A security feature that prevents unauthorized database queries",
          "A compiler flag that enables JIT optimizations",
          "A lock file generated during package installation with pip"
        ],
        answer: "A mutex that protects access to Python objects, preventing multiple native threads from executing Python bytecode simultaneously",
        explanation: "The GIL in CPython ensures thread-safety for memory management by allowing only one thread to execute Python bytecode at a time."
      }
    ],
    hard: [
      {
        id: "py-h-1",
        question: "What does the `__new__` method do in Python compared to `__init__`?",
        options: [
          "`__new__` creates and returns a new instance of the class, while `__init__` initializes the newly created instance",
          "`__new__` is only used for metaclasses while `__init__` is for dataclasses",
          "`__new__` is called after `__init__` completes",
          "`__new__` cannot accept arguments"
        ],
        answer: "`__new__` creates and returns a new instance of the class, while `__init__` initializes the newly created instance",
        explanation: "`__new__` is the actual constructor method responsible for returning a new instance, whereas `__init__` is the initializer."
      }
    ]
  },
  general: {
    easy: [
      {
        id: "gen-e-1",
        question: "What does HTML stand for in web development?",
        options: [
          "HyperText Markup Language",
          "HighText Machine Language",
          "Hyperlink and Text Management Language",
          "Home Tool Markup Language"
        ],
        answer: "HyperText Markup Language",
        explanation: "HTML stands for HyperText Markup Language, the standard markup language used to structure web pages."
      },
      {
        id: "gen-e-2",
        question: "Which HTTP status code indicates a successful request?",
        options: ["200 OK", "404 Not Found", "500 Server Error", "301 Moved"],
        answer: "200 OK",
        explanation: "HTTP 200 OK indicates that the client request has succeeded."
      },
      {
        id: "gen-e-3",
        question: "What does CPU stand for in computer hardware?",
        options: [
          "Central Processing Unit",
          "Central Performance Utility",
          "Control Processing User",
          "Computer Power Unit"
        ],
        answer: "Central Processing Unit",
        explanation: "The Central Processing Unit (CPU) is the primary component of a computer that executes instructions."
      }
    ],
    medium: [
      {
        id: "gen-m-1",
        question: "What is the primary role of DNS (Domain Name System)?",
        options: [
          "Translates human-readable domain names into numerical IP addresses",
          "Encrypts data transmission between browser and server",
          "Balances network traffic across server clusters",
          "Manages SQL database schemas"
        ],
        answer: "Translates human-readable domain names into numerical IP addresses",
        explanation: "DNS translates friendly names like `google.com` into machine IP addresses like `142.250.190.46`."
      },
      {
        id: "gen-m-2",
        question: "What is the time complexity of binary search on a sorted array of size N?",
        options: ["O(log N)", "O(N)", "O(1)", "O(N^2)"],
        answer: "O(log N)",
        explanation: "Binary search halves the search space at each iteration, resulting in O(log N) logarithmic time complexity."
      }
    ],
    hard: [
      {
        id: "gen-h-1",
        question: "In distributed systems, what does the CAP theorem state?",
        options: [
          "A distributed data store can simultaneously provide at most two out of Consistency, Availability, and Partition Tolerance",
          "Concurrency, Atomicity, and Performance cannot be achieved together",
          "Caching Always Prevents bottlenecks",
          "Client-side Authentication Protects servers"
        ],
        answer: "A distributed data store can simultaneously provide at most two out of Consistency, Availability, and Partition Tolerance",
        explanation: "Eric Brewer's CAP theorem states that in the event of a network partition (P), a distributed system must choose between Consistency (C) or Availability (A)."
      }
    ]
  }
};

export function generateProceduralQuiz(topic: string, count: number, difficulty: string, description?: string): QuizPayload {
  const normTopic = topic.toLowerCase().trim();
  const diff = (["easy", "medium", "hard"].includes(difficulty.toLowerCase()) ? difficulty.toLowerCase() : "medium") as "easy" | "medium" | "hard";
  
  // Check known topics
  let bank: QuestionItem[] = [];
  if (normTopic.includes("js") || normTopic.includes("javascript") || normTopic.includes("typescript") || normTopic.includes("web") || normTopic.includes("react")) {
    const list = SAMPLE_QUIZZES.javascript[diff] || SAMPLE_QUIZZES.javascript.medium;
    bank = [...list, ...SAMPLE_QUIZZES.javascript.easy, ...SAMPLE_QUIZZES.javascript.hard];
  } else if (normTopic.includes("python") || normTopic.includes("data") || normTopic.includes("django") || normTopic.includes("flask")) {
    const list = SAMPLE_QUIZZES.python[diff] || SAMPLE_QUIZZES.python.medium;
    bank = [...list, ...SAMPLE_QUIZZES.python.easy, ...SAMPLE_QUIZZES.python.hard];
  } else {
    const list = SAMPLE_QUIZZES.general[diff] || SAMPLE_QUIZZES.general.medium;
    bank = [...list, ...SAMPLE_QUIZZES.general.easy, ...SAMPLE_QUIZZES.general.hard];
  }

  // Deduplicate and select requested count
  const selected: QuestionItem[] = [];
  const used = new Set<string>();

  for (const item of bank) {
    if (selected.length >= count) break;
    if (!used.has(item.id)) {
      used.add(item.id);
      selected.push({ ...item });
    }
  }

  // If more questions needed than in bank, generate high-quality algorithmic questions based on topic
  while (selected.length < count) {
    const idx = selected.length + 1;
    const templateType = idx % 4;
    let q: QuestionItem;

    if (templateType === 0) {
      q = {
        id: `${normTopic.replace(/\s+/g, "_")}-${diff}-${idx}`,
        question: `What is a fundamental core concept of ${topic} when working at a ${diff} level?`,
        options: [
          `Proper state management and deterministic control flow in ${topic}`,
          `Bypassing error handling to maximize raw speed`,
          `Hardcoding static configurations inside global memory`,
          `Ignoring asynchronous operations during high concurrency`
        ],
        answer: `Proper state management and deterministic control flow in ${topic}`,
        explanation: `In ${topic}, ensuring proper state management and robust control flow is essential for building reliable, scalable systems.`
      };
    } else if (templateType === 1) {
      q = {
        id: `${normTopic.replace(/\s+/g, "_")}-${diff}-${idx}`,
        question: `Which of the following is considered best practice when developing in ${topic}?`,
        options: [
          `Writing modular, testable, and well-documented components`,
          `Storing sensitive credentials directly in source files`,
          `Disabling automated test suites to speed up deployments`,
          `Using global mutable state across all subsystems`
        ],
        answer: `Writing modular, testable, and well-documented components`,
        explanation: `Modularity and comprehensive testing reduce technical debt and make ${topic} projects significantly easier to maintain.`
      };
    } else if (templateType === 2) {
      q = {
        id: `${normTopic.replace(/\s+/g, "_")}-${diff}-${idx}`,
        question: `When optimizing performance in ${topic}, which technique provides the most significant benefit?`,
        options: [
          `Profiling bottlenecks, minimizing redundant computation, and using efficient data structures`,
          `Increasing network latency intentionally to buffer requests`,
          `Removing all indexes from database queries`,
          `Running synchronous blocking loops on the main thread`
        ],
        answer: `Profiling bottlenecks, minimizing redundant computation, and using efficient data structures`,
        explanation: `Optimization in ${topic} should always be guided by profiling and utilizing algorithmic efficiencies.`
      };
    } else {
      q = {
        id: `${normTopic.replace(/\s+/g, "_")}-${diff}-${idx}`,
        question: `What is the primary objective of analyzing ${topic} architecture?`,
        options: [
          `Ensuring scalability, maintainability, fault tolerance, and security`,
          `Increasing coupling between disparate modules`,
          `Preventing code reuse across different microservices`,
          `Eliminating logging and observability metrics`
        ],
        answer: `Ensuring scalability, maintainability, fault tolerance, and security`,
        explanation: `Robust architecture in ${topic} prioritizes scalability, resilience against failures, and code maintainability.`
      };
    }
    selected.push(q);
  }

  return {
    title: `${topic} Quiz (${diff.charAt(0).toUpperCase() + diff.slice(1)})`,
    topic,
    description: description || `A comprehensive ${diff} difficulty quiz exploring key concepts of ${topic}.`,
    difficulty: diff,
    questions: selected.slice(0, count)
  };
}
