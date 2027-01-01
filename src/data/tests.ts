import { aiClaudeCommands } from './claudeCommandsTests';
import { aiClaudePlugins } from './claudePluginsTests';
import { aiClaudeCommunityPlugins } from './claudeCommunityPluginsTests';
import { aiCursorCommands } from './cursorCommandsTests';
import { aiCursorPlugins } from './cursorPluginsTests';
import { aiCursorCommunityPlugins } from './cursorCommunityPluginsTests';

export type TestCategoryKey =
  | 'jsAlgorithms'
  | 'reactHooks'
  | 'jsFundamentals'
  | 'typescript'
  | 'restApi'
  | 'asyncAwait'
  | 'nextJs'
  | 'gitHub'
  | 'aiPromptEngineering'
  | 'aiClaudeCommands'
  | 'aiClaudePlugins'
  | 'aiClaudeCommunityPlugins'
  | 'aiCursorCommands'
  | 'aiCursorPlugins'
  | 'aiCursorCommunityPlugins';

/** Two-part copy for the EXPLANATION block: plain language for beginners */
export type TestExplanationParts = {
  whatItDoes: string;
  typicalUse: string;
};

export type PracticeTest = {
  name: string;
  text: string;
  explanation: TestExplanationParts;
};

export type TestCategory = {
  key: TestCategoryKey;
  label: string;
  tests: PracticeTest[];
};

const jsAlgorithms: PracticeTest[] = [
  {
    name: 'Bubble Sort',
    text:
      'function bubbleSort(arr) {\n  const a = [...arr];\n  for (let i = 0; i < a.length - 1; i++)\n    for (let j = 0; j < a.length - 1 - i; j++)\n      if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];\n  return a;\n}\nconst result = bubbleSort([5, 2, 8, 1, 9]);\nconsole.log(result);',
    explanation: {
      whatItDoes:
        'Imagine you are lining up books on a shelf by height, but you can only compare two neighbors at a time. Bubble sort keeps walking the line from left to right; whenever the left book is taller than the right one, you swap them. You repeat that whole pass again and again. Each time, the biggest items “float” toward the end like bubbles, until nothing is out of order anymore. It is easy to picture, which is why teachers love it—but it does a lot of extra work on long lists.',
      typicalUse:
        'In day-to-day apps you rarely ship bubble sort for huge datasets; teams reach for faster algorithms instead. You still bump into the idea when you are learning, practicing for interviews, or reading someone’s first homework solution. Think of it as training wheels: great for understanding what “sorted” means, not usually your go-to for production scale.',
    },
  },
  {
    name: 'Quick Sort',
    text:
      'function quickSort(arr) {\n  if (arr.length <= 1) return arr;\n  const p = arr[0], left = arr.slice(1).filter(x => x <= p), right = arr.slice(1).filter(x => x > p);\n  return [...quickSort(left), p, ...quickSort(right)];\n}\nconst result = quickSort([5, 2, 8, 1, 9]);\nconsole.log(result);',
    explanation: {
      whatItDoes:
        'Quick sort is a bit like organizing a messy pile by picking one item as a reference—the “pivot”—and putting everything smaller on one side and everything bigger on the other. Then you do the same thing inside each smaller pile until there is nothing left to split. Because you keep cutting the problem in half, it tends to feel fast in practice, especially compared to bubble sort, though the exact speed depends on how lucky your pivot choices are.',
      typicalUse:
        'When an app needs to sort big lists often—leaderboards, spreadsheets in the browser, analytics views, anything where users expect instant reordering—engineers often rely on algorithms in this family (or whatever the language runtime already uses under the hood). You might not write quick sort from scratch every week, but understanding it helps you see why sorting big data is not always “free.”',
    },
  },
  {
    name: 'Merge Sort',
    text:
      'function merge(l, r) {\n  const out = [];\n  while (l.length && r.length) out.push(l[0] <= r[0] ? l.shift() : r.shift());\n  return [...out, ...l, ...r];\n}\nfunction mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const m = Math.floor(arr.length / 2);\n  return merge(mergeSort(arr.slice(0, m)), mergeSort(arr.slice(m)));\n}\nconst result = mergeSort([5, 2, 8, 1, 9]);\nconsole.log(result);',
    explanation: {
      whatItDoes:
        'Picture two sorted stacks of playing cards. Merge sort splits your list down until you have tiny one-card “stacks,” then merges pairs of stacks by always pulling the smaller front card first. When two sorted halves become one sorted whole, you repeat that merge step up the tree. The neat part is the behavior is very predictable: it always takes about the same amount of work for a given size, which can be comforting when you are reasoning about performance.',
      typicalUse:
        'Teams reach for merge-style thinking when they need stable sorts (if two items tie, their original order stays) or when they merge streams that are already sorted—think combining log lines, joining sorted API pages, or multi-step table sorting. You might use a built-in sort that uses similar ideas rather than coding merge sort by hand, but the mental model shows up in interviews and in data-heavy features.',
    },
  },
  {
    name: 'Binary Search',
    text:
      'function binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const m = (lo + hi) >> 1;\n    if (arr[m] === target) return m;\n    arr[m] < target ? lo = m + 1 : hi = m - 1;\n  }\n  return -1;\n}\nconst result = binarySearch([1, 3, 5, 7, 9], 5);\nconsole.log(result);',
    explanation: {
      whatItDoes:
        'Binary search is the “phone book” trick: if names are alphabetical and you open the book in the middle, you can tell in one glance whether your name is in the left half or the right half. You throw away the wrong half and repeat. Each step cuts the remaining space in half, so even a huge sorted list gets found in relatively few steps. The catch is simple: your data must already be sorted, or the trick does not work.',
      typicalUse:
        'Anywhere you repeatedly look things up in ordered data—finding a version in a changelog, jumping to a timestamp in logs, powering fast lookups behind autocomplete, or checking IDs in a sorted table. If your data is not sorted, you sort once or keep it sorted so this pattern stays available; it is one of the most useful ideas to recognize as you grow past beginner loops.',
    },
  },
  {
    name: 'Linear Search',
    text:
      'function linearSearch(arr, target) {\n  for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;\n  return -1;\n}\nconst result = linearSearch([3, 7, 2, 9, 4], 9);\nconsole.log(result);',
    explanation: {
      whatItDoes:
        'Linear search is the straightforward approach we all use without thinking: start at the front, look at item one, then two, then three, until you either find what you want or run out of items. No preparation needed—your list can be messy, duplicated, or tiny. The downside is that if the thing you want is at the end of a long line, you still have to walk the whole line.',
      typicalUse:
        'Perfect when you only have a handful of things, or when data is unsorted and you are prototyping. Many beginners write this first; then, as lists grow, you learn maps, sets, or sorting plus binary search so lookups stop feeling slow. Do not feel bad starting here—everyone does.',
    },
  },
  {
    name: 'Bubble Sort Component',
    text:
      'function SortComponent() {\n  const [arr] = useState([5, 2, 8, 1, 9]);\n  const [result, setResult] = useState([]);\n  const [isSorted, setIsSorted] = useState(false);\n  const bubbleSort = (a) => {\n    const copy = [...a];\n    for (let i = 0; i < copy.length - 1; i++)\n      for (let j = 0; j < copy.length - 1 - i; j++)\n        if (copy[j] > copy[j + 1]) [copy[j], copy[j + 1]] = [copy[j + 1], copy[j]];\n    return copy;\n  };\n  const toggleSort = () => {\n    if (!isSorted) setResult(bubbleSort(arr));\n    else setResult([]);\n    setIsSorted(!isSorted);\n  };\n  return (\n    <div>\n      <button onClick={toggleSort}>{isSorted ? \"Reset\" : \"Sort\"}</button>\n      <div>Original: {arr.join(\", \")}</div>\n      <div>Sorted: {result.join(\", \")}</div>\n    </div>\n  );\n}',
    explanation: {
      whatItDoes:
        'This snippet mixes the same bubble-sort idea with React’s state. When someone clicks “Sort,” you run the algorithm on a copy of the array, stash the result in state, and React redraws the UI so the user sees the numbers in order. Click “Reset” and you clear that result. It is a friendly bridge between “algorithms on paper” and “something a person actually clicks in a browser.”',
      typicalUse:
        'You will see this pattern in tutorials, portfolio demos, coding bootcamp homework, or small internal tools where the goal is to show how an algorithm behaves—not to crunch millions of rows. For heavy production sorting, teams usually delegate to optimized libraries or the database, but this version is wonderful for learning.',
    },
  },
];

const reactHooks: PracticeTest[] = [
  {
    name: 'useState',
    text:
      'const [count, setCount] = useState(0);\nconst increment = () => setCount(count + 1);\nreturn (\n  <div>\n    <p>Count: {count}</p>\n    <button onClick={increment}>Increment</button>\n  </div>\n);',
    explanation: {
      whatItDoes:
        'useState gives your component a piece of memory that React keeps for you between renders. You get back two things: the current value (like count) and a function to change it (setCount). When you call that setter, React knows something important changed, so it runs your component again and updates what appears on screen. If you are new, think of it as: “this variable belongs to this screen, and when I change it, redraw.”',
      typicalUse:
        'You will use this constantly: what the user typed in a text box, whether a menu is open, which step of a form you are on, how many items are in a tiny counter demo—basically any time the UI should react to a click or keystroke. It is usually the first hook people learn, and honestly you never really stop needing it.',
    },
  },
  {
    name: 'useEffect',
    text:
      'useEffect(() => {\n  document.title = `Count: ${count}`;\n  return () => {\n    document.title = "React App";\n  };\n}, [count]);',
    explanation: {
      whatItDoes:
        'Rendering JSX is supposed to stay pure and predictable, but real apps also need side work: hit an API, subscribe to a WebSocket, update the browser tab title, start a timer. useEffect is React’s way of saying, “after you have painted this screen, go do this extra stuff.” You can also return a cleanup function from the effect—React runs it when dependencies change or when the user navigates away—so you unsubscribe or clear timers instead of leaking them.',
      typicalUse:
        'Fetching a list when a page loads, listening for window resize, syncing document.title with your app state, firing analytics when something changes, or subscribing to a live channel. If you are unsure whether something belongs in render or in an effect, ask: “should this run because the user sees the component?” If yes, effect territory is common.',
    },
  },
  {
    name: 'useContext',
    text:
      'const ThemeContext = createContext("light");\nconst theme = useContext(ThemeContext);\nreturn <div className={theme}>Current theme: {theme}</div>;',
    explanation: {
      whatItDoes:
        'Sometimes a value—like “dark mode” or “logged-in user”—needs to reach deeply nested components. Passing it as props through every layer in between gets old fast; people call that “prop drilling.” Context lets a parent wrap children in a Provider with a value, and any descendant can call useContext to read it directly. You still should not put everything in context (it can make updates hard to trace), but for a few app-wide settings it feels like a breath of fresh air.',
      typicalUse:
        'Color theme toggles, the current locale for translations, who is signed in, or feature flags that many screens read. Picture a tree of components: instead of threading the same prop through ten wrappers, the ones that care just subscribe to the context.',
    },
  },
  {
    name: 'useReducer',
    text:
      'const reducer = (state, action) => {\n  switch (action.type) {\n    case "increment": return { count: state.count + 1 };\n    case "decrement": return { count: state.count - 1 };\n    default: return state;\n  }\n};\nconst [state, dispatch] = useReducer(reducer, { count: 0 });',
    explanation: {
      whatItDoes:
        'useReducer is like having a tiny state machine inside your component. You keep one state object, and instead of many separate setters you dispatch actions with a type—{ type: "increment" }—and a reducer function decides the next state. That sounds like extra ceremony at first, but when several buttons all tweak the same blob of data, it keeps updates organized and easier to debug than a pile of separate useState calls.',
      typicalUse:
        'Shopping carts, multi-step wizards, big forms with lots of fields, or any screen where one user action should update several related values at once. If you have heard of Redux, this is the same mental model but scoped to one component subtree.',
    },
  },
  {
    name: 'useMemo',
    text:
      'const expensiveValue = useMemo(() => {\n  return items.reduce((sum, item) => sum + item.value, 0);\n}, [items]);',
    explanation: {
      whatItDoes:
        'On every render your function runs again from top to bottom. Sometimes you compute something expensive—summing thousands of rows, filtering a huge list—and you do not want to redo that work unless the inputs actually changed. useMemo wraps that calculation, remembers the last answer, and only recomputes when the dependencies you list (like items) change. Think “cache this derived value for me.”',
      typicalUse:
        'Totals on a cart, derived lists for tables, or values you pass into React.memo children so they skip re-rendering when the underlying data did not move. You do not need it everywhere—premature useMemo can clutter code—but it helps when you measure a real slowdown.',
    },
  },
  {
    name: 'useCallback',
    text:
      'const memoizedCallback = useCallback(() => {\n  doSomething(a, b);\n}, [a, b]);',
    explanation: {
      whatItDoes:
        'In JavaScript, a new function is a new object each render. That usually does not matter, but if you pass a callback to a memoized child or list it in a dependency array, “new function every time” can trigger extra renders or effects. useCallback returns the same function reference until its dependencies change, so you can say: “this handler is still the same one as last render if a and b did not change.”',
      typicalUse:
        'Handing stable click handlers into long lists wrapped in React.memo, or satisfying dependency arrays in useEffect without accidentally re-running the effect every single render. Pair it with useMemo when you are optimizing; skip it until you have a concrete reason.',
    },
  },
  {
    name: 'useRef',
    text:
      'const inputRef = useRef(null);\nconst focusInput = () => inputRef.current?.focus();\nreturn <input ref={inputRef} />;',
    explanation: {
      whatItDoes:
        'useRef gives you a plain object with a .current field that sticks around for the whole life of the component. Changing .current does not tell React to re-render—unlike setState. People often attach it to a DOM node via the ref prop so you can call focus(), measure size, or scroll. You can also stash timers, animation frame IDs, or “the latest props” you want an old callback to see.',
      typicalUse:
        'Focus the search box when a modal opens, measure a div before positioning a tooltip, store setInterval IDs so you clear them on unmount, or hold a mutable flag without causing another paint. It is one of those tools that feels confusing until the day you need it—and then it clicks.',
    },
  },
  {
    name: 'useLayoutEffect',
    text:
      'useLayoutEffect(() => {\n  const rect = elementRef.current.getBoundingClientRect();\n  setPosition({ x: rect.x, y: rect.y });\n}, [dependencies]);',
    explanation: {
      whatItDoes:
        'useLayoutEffect is the sibling of useEffect with tighter timing: React runs it immediately after DOM changes but before the browser shows the frame to the user. That lets you measure where something landed on screen and adjust—say, move a tooltip so it does not hang off the edge—without the user seeing a one-frame flicker. The trade-off is it can block painting, so you reserve it for layout-sensitive tweaks.',
      typicalUse:
        'Positioning popovers and tooltips from measured element rects, syncing scroll position, or running tiny DOM corrections where a visible jump would feel buggy. If useEffect causes a flash, layout effect is sometimes the fix—just do not overuse it on heavy work.',
    },
  },
  {
    name: 'React.memo',
    text:
      'const TodoRow = React.memo(function TodoRow({ title, done }) {\n  return (\n    <li className={done ? "completed" : ""}>\n      <span>{title}</span>\n    </li>\n  );\n});\n\nfunction TodoList({ items }) {\n  return (\n    <ul>\n      {items.map((item) => (\n        <TodoRow key={item.id} title={item.title} done={item.done} />\n      ))}\n    </ul>\n  );\n}',
    explanation: {
      whatItDoes:
        'React.memo wraps a component and tells React: “if this component’s props are shallowly the same as last time, reuse the last output instead of running the function again.” It is not a hook, but it lives next to the hooks mental model because people pair it with useCallback and useMemo. Your component still re-renders when its props actually change; it just skips work when the parent re-renders for unrelated reasons.',
      typicalUse:
        'Long lists, heavy child trees, or charts where the parent updates often but most rows or tiles receive the same props. Profile with the React DevTools before wrapping everything—memo helps when you have measured a real cost, not as a default blanket on every component.',
    },
  },
  {
    name: 'Suspense',
    text:
      'import { Suspense, lazy } from "react";\n\nconst ReportChart = lazy(() => import("./ReportChart"));\n\nfunction AnalyticsPage({ range }) {\n  return (\n    <div>\n      <h1>Analytics</h1>\n      <Suspense fallback={<p>Loading chart…</p>}>\n        <ReportChart range={range} />\n      </Suspense>\n    </div>\n  );\n}',
    explanation: {
      whatItDoes:
        'Suspense is a boundary: you wrap async UI (often code-split with lazy(), or data-fetching patterns that suspend) and give React a fallback—usually a spinner or skeleton—to show while the child is not ready yet. When the lazy chunk loads or the suspended work resolves, React swaps in the real component. Think of it as “this subtree might pause; here is what to paint meanwhile.”',
      typicalUse:
        'Route-level code splitting, heavy widgets loaded on demand, and modern data APIs that integrate with suspense boundaries. You will see it in Next.js and React 18+ examples whenever the app should stay responsive while something slower loads in the background.',
    },
  },
  {
    name: 'useTransition',
    text:
      'import { useState, useTransition } from "react";\n\nfunction SearchPage() {\n  const [query, setQuery] = useState("");\n  const [results, setResults] = useState([]);\n  const [isPending, startTransition] = useTransition();\n\n  const handleChange = (e) => {\n    const value = e.target.value;\n    setQuery(value);\n    startTransition(() => {\n      setResults(filterItems(value));\n    });\n  };\n\n  return (\n    <div>\n      <input value={query} onChange={handleChange} />\n      {isPending && <span>Updating…</span>}\n      <ul>\n        {results.map((item) => (\n          <li key={item.id}>{item.name}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}',
    explanation: {
      whatItDoes:
        'useTransition returns isPending and startTransition. You wrap state updates that might be slow—filtering a big list, switching tabs, loading heavy UI—in startTransition so React treats them as lower priority. The input and other urgent UI can update right away while the expensive work catches up; isPending tells you when that background update is still running so you can show a subtle “Updating…” hint.',
      typicalUse:
        'Search boxes that filter thousands of rows, tab switches that mount heavy panels, or any time typing or clicking should feel instant even when the screen behind it takes a moment to recompute. Pair it with Suspense in newer patterns; reach for it when profiling shows renders blocking the main thread after every keystroke.',
    },
  },
  {
    name: 'useDeferredValue',
    text:
      'import { useState, useDeferredValue, useMemo } from "react";\n\nfunction SearchPage({ items }) {\n  const [query, setQuery] = useState("");\n  const deferredQuery = useDeferredValue(query);\n\n  const filtered = useMemo(() => {\n    return items.filter((item) =>\n      item.name.toLowerCase().includes(deferredQuery.toLowerCase())\n    );\n  }, [items, deferredQuery]);\n\n  const isStale = query !== deferredQuery;\n\n  return (\n    <div>\n      <input value={query} onChange={(e) => setQuery(e.target.value)} />\n      <ul style={{ opacity: isStale ? 0.6 : 1 }}>\n        {filtered.map((item) => (\n          <li key={item.id}>{item.name}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}',
    explanation: {
      whatItDoes:
        'useDeferredValue takes a value (like query from an input) and returns a version that may lag behind when updates are urgent. React keeps showing the previous deferred value while it prepares the new one, so expensive derived work—filtering, sorting, big lists—can run against the deferred copy without freezing every keystroke. Comparing query !== deferredQuery tells you the list is still catching up so you can dim it slightly.',
      typicalUse:
        'Live search over large client-side lists, autocomplete, or dashboards where the typed string updates instantly but the filtered results trail by a frame or two. Similar goals to useTransition but you defer the value itself instead of wrapping a setter; pick deferred values when the slow part is computed from state rather than a single batched update.',
    },
  },
  {
    name: 'Form',
    text: `import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const response = await fetch(
        "https://api.example.com/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      const data = await response.json();

      console.log("API response:", data);

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Contact Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Message</label>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Submit"}
        </button>
      </form>

      {success && <p>Form submitted successfully!</p>}

      {error && <p>{error}</p>}
    </div>
  );
}`,
    explanation: {
      whatItDoes:
        'This contact form keeps all field values in one useState object (formData) and updates them through a single handleChange that reads name and value from the event. On submit it prevents the default page reload, shows loading state, POSTs JSON to an API with fetch, then either clears the form and shows success or surfaces an error message. Controlled inputs mean the input value always comes from state—what you type and what React stores stay in sync.',
      typicalUse:
        'Sign-up flows, contact pages, checkout steps, and any screen where users type into several fields and you send the bundle to a backend. You will see this pattern in tutorials and production apps alike: local state for the form, async submit handler, loading/disabled button, and simple success or error feedback under the form.',
    },
  },
];

const jsFundamentals: PracticeTest[] = [
  {
    name: 'Map',
    text: 'const numbers = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(num => num * 2);\nconsole.log(doubled);',
    explanation: {
      whatItDoes:
        'map is your “transform every item” helper. You give it an array and a small function; it runs that function on each element and collects the return values into a brand-new array. The original array stays untouched, which is nice when you do not want to accidentally mutate data you got from props or an API.',
      typicalUse:
        'Almost every React list: you fetch an array of users and map each one to a <li> or a table row. Same idea for doubling numbers, formatting currency strings, or turning raw JSON into view-friendly objects. Once map clicks, you will reach for it constantly.',
    },
  },
  {
    name: 'Filter',
    text: 'const numbers = [1, 2, 3, 4, 5, 6];\nconst evens = numbers.filter(num => num % 2 === 0);\nconsole.log(evens);',
    explanation: {
      whatItDoes:
        'filter looks at each item and asks your function: “should we keep this?” If you return true, the item stays; if false, it is left out. You get a new array with only the survivors. Length can shrink; nothing is modified in place.',
      typicalUse:
        'A search field that narrows a product list, a toggle for “show only completed todos,” hiding admin-only menu links for normal users, or trimming an API response down to what the screen actually needs. Pair filter with map often: filter first to shrink, then map to display.',
    },
  },
  {
    name: 'Reduce',
    text: 'const numbers = [1, 2, 3, 4, 5];\nconst sum = numbers.reduce((acc, num) => acc + num, 0);\nconsole.log(sum);',
    explanation: {
      whatItDoes:
        'reduce can feel weird at first because it is super general. You walk the array once while carrying a running value—the “accumulator.” Each step you combine the current item with that accumulator and pass the new accumulator forward. At the end you return one result: maybe a sum, maybe an object that groups items by key, maybe even another array you built step by step.',
      typicalUse:
        'Shopping cart totals, counting votes, grouping rows by category for a chart, or turning a list into a lookup object like { id: user }. Beginners often avoid reduce; then one day you need a single pass that builds something rich, and it starts to make sense.',
    },
  },
  {
    name: 'Arrow Functions',
    text: 'const greet = (name) => `Hello, ${name}!`;\nconst multiply = (a, b) => a * b;\nconst squared = [1, 2, 3].map(n => n * n);\nconsole.log(greet("World"), multiply(5, 3), squared);',
    explanation: {
      whatItDoes:
        'Arrow functions are a compact syntax for writing small functions: (x) => x * 2 instead of function (x) { return x * 2; }. They also capture this from the surrounding scope, which saves headaches in older class-based code. For beginners, the big win is readability inside map, filter, and event handlers.',
      typicalUse:
        'Everywhere in modern frontends: inline onClick handlers, callbacks passed to array methods, little helpers next to your data. In React you will see them constantly in JSX. You can still use the function keyword when you want a hoisted named function—both styles have a place.',
    },
  },
  {
    name: 'Functions',
    text:
      'function calculateArea(width, height) {\n  return width * height;\n}\nfunction greetUser(name, age) {\n  return `Hello ${name}, you are ${age} years old`;\n}\nconsole.log(calculateArea(10, 5), greetUser("Alice", 30));',
    explanation: {
      whatItDoes:
        'A regular function is a reusable chunk of logic with a name, parameters, and an optional return value. You define it once and call it whenever you need that behavior. function declarations are “hoisted,” meaning the engine knows about them before it runs line-by-line, so you can sometimes call them above where they appear in the file—handy once you are comfortable reading stack traces.',
      typicalUse:
        'Validation helpers, formatting dates and money, calculating shipping, anything you export from a utils file and import in many components. When logic grows past a few lines or gets reused, pull it into a named function so your JSX stays readable.',
    },
  },
  {
    name: 'Bind/Call/Apply',
    text:
      'const person = { name: "John", age: 30 };\nfunction introduce(city, country) {\n  return `${this.name} is ${this.age} from ${city}, ${country}`;\n}\nconst bound = introduce.bind(person);\nconst called = introduce.call(person, "NYC", "USA");\nconst applied = introduce.apply(person, ["NYC", "USA"]);\nconsole.log(bound(), called, applied);',
    explanation: {
      whatItDoes:
        'In JavaScript, this depends on how a function is called—not always obvious. call and apply let you invoke a function while explicitly choosing what this should point to; call takes arguments separately, apply takes them as an array. bind is different: it creates a new function with this (and optionally some arguments) baked in, which you can pass around and call later.',
      typicalUse:
        'You see these more in older object-oriented code, some Node APIs, or libraries that were written before arrow functions were everywhere. Modern React often avoids manual this juggling, but when you inherit a legacy codebase, recognizing bind/call/apply saves a lot of confusion.',
    },
  },
];

const typescript: PracticeTest[] = [
  {
    name: 'Basic Types',
    text:
      'let name: string = "John";\nlet age: number = 30;\nlet isActive: boolean = true;\nlet items: string[] = ["apple", "banana"];\nlet user: { name: string; age: number } = { name: "Alice", age: 25 };',
    explanation: {
      whatItDoes:
        'TypeScript lets you attach labels to your data: this is a string, that is a number, here is an array of strings, this object must have name and age. The compiler then checks your code before it runs and gently yells if you try to treat a number like text or forget a required field. Your editor also gets much smarter autocomplete because it knows what each variable is supposed to be.',
      typicalUse:
        'From day one in a TS project: describing JSON from your API, typing React props, configuration objects, and shared models imported across files. Think of it as spell-check for your program’s shape—it catches a whole class of “oops” bugs while you type.',
    },
  },
  {
    name: 'Union Types',
    text:
      'type Status = "pending" | "completed" | "failed";\nlet currentStatus: Status = "pending";\ntype ID = string | number;\nlet userId: ID = "123";',
    explanation: {
      whatItDoes:
        'A union type means “this value can be A or B—or only one of these exact strings.” Instead of any string for a status, you might allow only "pending" | "shipped" | "delivered." The compiler then stops you from assigning a typo like "pendng" and forces you to handle each branch in if/switch. It is a friendly way to model real-world variation without giving up safety.',
      typicalUse:
        'Loading vs error vs success in UI, IDs that sometimes arrive as numbers and sometimes as strings from messy backends, theme names, button variants—anywhere you have a small set of legal options instead of the wide open world of string.',
    },
  },
  {
    name: 'Function Types',
    text:
      'function greet(name: string): string {\n  return `Hello, ${name}!`;\n}\nfunction add(a: number, b: number): number {\n  return a + b;\n}\nconst result = greet("World");\nconst sum = add(5, 3);',
    explanation: {
      whatItDoes:
        'You spell out the contract of a function: these parameter types go in, this type comes out. Callers then get red squiggles if they pass the wrong thing, and your editor can suggest parameter names and return fields. It is documentation that the computer actually enforces.',
      typicalUse:
        'Shared utilities in a lib folder, API client methods, and callback props you pass between components. Whenever two parts of the app need to agree on how a function looks, typing it saves endless Slack messages.',
    },
  },
  {
    name: 'Interface',
    text:
      'interface User {\n  name: string;\n  age: number;\n  email: string;\n}\nconst user: User = {\n  name: "John",\n  age: 30,\n  email: "john@example.com"\n};',
    explanation: {
      whatItDoes:
        'An interface is a named recipe for an object: “a User has name, age, and email, each with these types.” Anything you mark as User must include those fields with compatible types. You can extend interfaces and reuse them, which helps your mental model stay consistent across the app.',
      typicalUse:
        'Modeling API responses, defining component props, sharing shapes between packages in a monorepo—basically anytime you say “this blob of JSON should always look like this.” Beginners often start with interfaces before they need fancier type tricks.',
    },
  },
  {
    name: 'Interface Class',
    text:
      'interface Animal {\n  name: string;\n  speak(): void;\n}\nclass Dog implements Animal {\n  name: string;\n  constructor(name: string) { this.name = name; }\n  speak() { console.log(`${this.name} barks`); }\n}',
    explanation: {
      whatItDoes:
        'Here the interface describes what any “Animal” must look like—at least a name and a speak method. A class can sign a contract: class Dog implements Animal means TypeScript checks that Dog really has everything Animal promised. If you forget speak(), the compiler complains before your users do.',
      typicalUse:
        'Plugin systems where many classes expose the same methods, game entities with shared behavior, or domain models in larger apps. Even if you prefer functions in React, you will still see this pattern in libraries and backends.',
    },
  },
  {
    name: 'Optional Properties',
    text:
      'interface Config {\n  apiUrl: string;\n  timeout?: number;\n  retries: number;\n}\nconst config: Config = {\n  apiUrl: "https://api.example.com",\n  retries: 3\n};',
    explanation: {
      whatItDoes:
        'The question mark on a property means “this field might not exist.” TypeScript forces you to check before you use it—optional chaining or an if—so you do not assume timeout is there when the server never sent it. Required fields stay strict; optional ones reflect messy reality.',
      typicalUse:
        'Settings objects where some keys are advanced, API responses where certain fields appear only for premium users, or forms where optional notes can be blank. It matches how JSON actually shows up in the wild.',
    },
  },
  {
    name: 'Generics',
    text:
      'interface Box<T> {\n  value: T;\n}\nconst numberBox: Box<number> = { value: 42 };\nconst stringBox: Box<string> = { value: "hello" };',
    explanation: {
      whatItDoes:
        'Box<T> means “a box that holds a T.” You might have Box<number> or Box<string>; the structure is the same—there is a value field—but the type inside changes. TypeScript keeps the inner type linked so you cannot accidentally put a string where a number box was expected.',
      typicalUse:
        'Reusable UI components (a list of T), API response wrappers, cache slots, or any container type you use in more than one place with different payloads.',
    },
  },
  {
    name: 'Generics Function',
    text:
      'function identity<T>(arg: T): T {\n  return arg;\n}\nconst num = identity<number>(42);\nconst str = identity<string>("hello");',
    explanation: {
      whatItDoes:
        'Generics let you write one function that works for many types without throwing away type information. The T is a placeholder: whoever calls the function picks what T is—number, User, anything—and TypeScript tracks that through the return value. You avoid copy-pasting the same logic for every type.',
      typicalUse:
        'Tiny helpers like “first element of array,” wrappers around fetch that parse JSON as a specific type, or shared list components. Once generics click, a lot of library code you read suddenly makes sense.',
    },
  },
  {
    name: 'String Enum',
    text:
      'enum Color {\n  Red = "red",\n  Green = "green",\n  Blue = "blue"\n}\nconst favoriteColor: Color = Color.Red;',
    explanation: {
      whatItDoes:
        'A string enum groups named choices that are still real strings at runtime—Color.Red might actually be "red". You refer to Color.Red in code instead of spelling the string by hand, so typos turn into compile errors and your editor can autocomplete the options.',
      typicalUse:
        'Theme names, Redux action types, dropdown values that must line up with the backend, CSS class variants—any fixed set of string tokens you do not want scattered as magic strings.',
    },
  },
  {
    name: 'Numeric Enum',
    text:
      'enum Status {\n  Pending,\n  Completed,\n  Failed\n}\nlet currentStatus = Status.Pending;',
    explanation: {
      whatItDoes:
        'Numeric enums give friendly names to numbers. TypeScript can auto-number them (0, 1, 2…) or you can assign specific values. At runtime you still have numbers, which can be handy when talking to old APIs or bit flags, even if string enums are often nicer for new web code.',
      typicalUse:
        'Interop with systems that expect integers, ordered steps where the numeric order matters, or legacy codebases that already store status codes as numbers. Newer projects sometimes prefer string unions instead, but numeric enums are still everywhere in the wild.',
    },
  },
  {
    name: 'PA/OM/PI/RE',
    text:
      'interface User { id: number; name: string; email: string; }\ntype PartialUser = Partial<User>;\ntype UserWithoutEmail = Omit<User, "email">;\ntype UserNameOnly = Pick<User, "name">;\ntype UserRecord = Record<string, User>;',
    explanation: {
      whatItDoes:
        'TypeScript ships helpers that reshape types without rewriting them by hand. Partial<User> means every field of User becomes optional—great for patches. Omit<User, "email"> removes a key. Pick<User, "name"> keeps only name. Record<string, User> means “any string key maps to a User.” You compose big types from small ones instead of duplicating.',
      typicalUse:
        'Update forms where you only send changed fields, public DTOs that hide internal columns, lookup tables keyed by id, or narrowing big API models down to what one screen needs. These utilities are bread-and-butter in real TS codebases.',
    },
  },
];

const restApi: PracticeTest[] = [
  {
    name: 'Promises',
    text:
      'const promise = new Promise((resolve, reject) => {\n  setTimeout(() => resolve("done"), 1000);\n});\npromise.then(val => console.log(val)).catch(err => console.error(err));',
    explanation: {
      whatItDoes:
        'A Promise is JavaScript’s way of saying “I do not have the answer yet, but I will.” You start some work that finishes later—network, timer, reading a file—and you get an object you can chain .then onto for success and .catch for failure. It flattens “callback soup” into a straighter line than nested functions.',
      typicalUse:
        'Everything async in the browser and Node eventually touches Promises: fetch, many database drivers, fs.promises. async/await is syntactic sugar on top of Promises, so understanding .then helps you read stack traces and older code.',
    },
  },
  {
    name: 'Fetch + then',
    text:
      'const fetchData = () => {\n  return fetch("https://api.example.com/users")\n    .then(res => res.json())\n    .then(data => console.log(data));\n};',
    explanation: {
      whatItDoes:
        'fetch returns a Promise for the HTTP response. That response is not automatically a JavaScript object—you often call .json() which itself returns another Promise. Chaining .then means “when fetch finishes, parse JSON; when that finishes, do something with data.” Each step hands the next step a value, which reads flatter than nested callbacks.',
      typicalUse:
        'Older tutorials, legacy codebases, or teammates who prefer promise chains over async/await. You will still read this style in production; knowing it helps you migrate or debug without panicking.',
    },
  },
  {
    name: 'Fetch GET',
    text:
      'fetch("https://api.example.com/users", {\n  method: "GET",\n  headers: { "Content-Type": "application/json" }\n}).then(res => res.json()).then(data => console.log(data));',
    explanation: {
      whatItDoes:
        'GET means “give me data, do not change anything on the server.” You call fetch with method GET (often the default) and optional headers—here Content-Type hints you expect JSON back. Then you parse res.json() into plain objects you can use in your UI.',
      typicalUse:
        'Populating a table of users, loading a profile page, fetching configuration, anything where the user is only reading. It is the bread and butter of talking to REST APIs from the browser.',
    },
  },
  {
    name: 'Fetch POST',
    text:
      'fetch("https://api.example.com/users", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ name: "John", email: "john@example.com" })\n}).then(res => res.json());',
    explanation: {
      whatItDoes:
        'POST usually means “create something new” or “submit this payload.” You stringify a JavaScript object into JSON for the body, set headers so the server knows it is JSON, and send it off. The response might include the created record or an id you show back to the user.',
      typicalUse:
        'Sign-up and login flows, posting a new comment, creating a project, submitting a contact form—any time the user’s input should become a new row or event on the server.',
    },
  },
  {
    name: 'Axios GET',
    text:
      'const axios = require("axios");\naxios.get("https://api.example.com/users")\n  .then(res => console.log(res.data))\n  .catch(err => console.error(err));',
    explanation: {
      whatItDoes:
        'axios wraps the browser’s HTTP layer in a friendlier API. axios.get hits a URL; the response body already lives on res.data (often already parsed as JSON). .catch gathers network or status errors in one place. Many teams add interceptors once so every request attaches auth headers automatically.',
      typicalUse:
        'Apps that picked axios years ago and built middleware around it: shared base URL, retries, auth injection, consistent error toasts. You will maintain plenty of axios code even if fetch is built in.',
    },
  },
  {
    name: 'Axios POST',
    text:
      'axios.post("https://api.example.com/users", {\n  name: "Jane",\n  email: "jane@example.com"\n}).then(res => res.data);',
    explanation: {
      whatItDoes:
        'axios.post sends your JavaScript object as JSON without you manually calling JSON.stringify. The server’s reply lands in res.data again. Error handling stays similar to GET: network failures and non-2xx statuses route through catch or interceptors depending on how the project configured axios.',
      typicalUse:
        'Creating records from admin panels, saving form drafts, anything that mirrors the fetch POST use case but in a codebase that standardized on axios. BFF layers in Node often use axios to talk to upstream services too.',
    },
  },
  {
    name: 'Async/await',
    text:
      'async function getUsers() {\n  const response = await fetch("https://api.example.com/users");\n  const data = await response.json();\n  return data;\n}',
    explanation: {
      whatItDoes:
        'Mark a function async and you may use await inside it. Each await pauses that function until the Promise resolves, but it does not freeze the whole browser—other code keeps running. It reads top-to-bottom like synchronous code while still being non-blocking under the hood.',
      typicalUse:
        'Modern React data loading, Express route handlers, scripts that fetch then transform then save—any multi-step I/O where promise chains felt hard to read. Most new code you write will look like this.',
    },
  },
  {
    name: 'Async try/catch',
    text:
      'async function fetchData() {\n  try {\n    const res = await fetch(url);\n    const json = await res.json();\n    return json;\n  } catch (err) {\n    console.error(err);\n  }\n}',
    explanation: {
      whatItDoes:
        'await is great until something throws—network down, 500 error, invalid JSON. try/catch around your awaits lets you handle those failures in one place: log them, show a message, return a default. Without it, an unhandled rejection can leave your UI stuck or noisy in the console.',
      typicalUse:
        'Real user-facing features: show “could not load” states, report to error tracking, retry once, or fall back to cached data. Basically any production fetch path should think about what happens when the world is not perfect.',
    },
  },
  {
    name: 'Promise.all',
    text:
      'const urls = ["/api/a", "/api/b", "/api/c"];\nconst results = await Promise.all(urls.map(url => fetch(url).then(r => r.json())));',
    explanation: {
      whatItDoes:
        'Promise.all takes an array of Promises and returns one Promise that finishes when they all succeed. If any single one fails, the whole thing rejects. Results come back in the same order as the input array, which is handy when you care about lining up responses with labels.',
      typicalUse:
        'Dashboards that need profile + stats + notifications together, prefetching related data in parallel, or batching independent API calls so you wait once instead of one-after-another. Use Promise.allSettled when you want partial success instead of all-or-nothing.',
    },
  },
  {
    name: 'REST PUT',
    text:
      'const options = {\n  method: "PUT",\n  headers: { "Authorization": `Bearer ${token}` },\n  body: JSON.stringify(updates)\n};\nfetch(`${baseUrl}/users/${id}`, options);',
    explanation: {
      whatItDoes:
        'PUT is the HTTP verb teams often use when you replace or fully update an existing resource at a stable URL—here /users/:id. You send JSON in the body and usually prove who you are with an Authorization header (Bearer token). The server swaps in the new representation.',
      typicalUse:
        'Saving account settings, updating a post the user owns, syncing a whole record from an edit form—anytime REST style says “this id already exists, overwrite or replace it.” (Some APIs use PATCH for partial updates instead; naming varies by backend.)',
    },
  },
];

const asyncAwait: PracticeTest[] = [
  {
    name: 'async react component',
    text: `import React, { useEffect, useState } from 'react';

function MyComponent() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('https://api.example.com/data');
        if (!response.ok) {
          throw new Error('Network error: ' + response.status);
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      }
    }

    fetchData();
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Data:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`,
    explanation: {
      whatItDoes:
        'When the component first appears, useEffect fires. Inside, you define an async function that awaits fetch, checks response.ok, parses JSON, and calls setData—or setError if something went wrong. React then re-renders: first maybe “Loading…”, then either an error message or the pretty-printed data. The empty dependency array [] means “run this once on mount.”',
      typicalUse:
        'Client-rendered pages where data arrives after the user lands: dashboards, detail panels, settings backed by an API. It is the pattern beginners learn first before server components; you will see it in countless tutorials and real codebases.',
    },
  },
];

const gitHub: PracticeTest[] = [
  {
    name: 'Merge main into feature',
    text:
      'git checkout feature/oauth-login\ngit fetch origin\ngit merge origin/main\ngit push origin feature/oauth-login',
    explanation: {
      whatItDoes:
        'You switch to your feature branch, download the latest commits from the remote (fetch), then merge the remote main branch into your branch. That brings everyone else’s work into your line of history so you resolve conflicts locally before opening or updating a pull request. The final push publishes your merged branch to GitHub.',
      typicalUse:
        'Daily workflow when main moved forward while you were coding: integrate upstream changes, fix conflicts, run tests, then push. Teams often require branches to be up to date with main before merge.',
    },
  },
  {
    name: 'Fix merge conflicts',
    text:
      'git status\ngit diff\ngit add src/api/client.ts\ngit add src/config.ts\ngit commit -m "Merge origin/main and resolve conflicts"',
    explanation: {
      whatItDoes:
        'After a merge stops with conflicts, status shows which files need attention. diff shows the conflict markers. You edit files, stage the resolved versions with add, then commit to finish the merge. The commit message documents that this was a merge resolution.',
      typicalUse:
        'Any time two branches changed the same lines—two people edited the same config, or main renamed something your feature still referenced. Learning this flow saves hours compared to deleting the repo and re-cloning.',
    },
  },
  {
    name: 'Rebase feature on main',
    text:
      'git checkout feature/payments\ngit fetch origin\ngit rebase origin/main\ngit push --force-with-lease origin feature/payments',
    explanation: {
      whatItDoes:
        'Rebase replays your feature commits on top of the latest main, producing a straight line of history without a merge commit. fetch updates your picture of origin/main. After a rebase, the branch history changed, so a normal push may be rejected; force-with-lease updates the remote only if nobody else pushed new commits to that branch (safer than bare --force).',
      typicalUse:
        'Keeping a PR “clean” and easy to review, or following team rules that prefer rebase over merge. Never force-push to shared branches like main without team agreement.',
    },
  },
  {
    name: 'Stash and switch branch',
    text:
      'git stash push -u -m "wip: cart totals"\ngit checkout hotfix/empty-cart\ngit stash list\ngit stash pop',
    explanation: {
      whatItDoes:
        'stash push saves your working tree (and with -u, untracked files too) so you can switch branches with a clean slate. checkout moves you to the hotfix branch. After fixing the urgent issue, stash list reminds you what you saved; stash pop reapplies the saved work and removes it from the stash stack.',
      typicalUse:
        'You are mid-feature and production breaks: park uncommitted work, jump to a fix branch, come back and restore your WIP. One of the most practical “GitHub day” commands.',
    },
  },
  {
    name: 'Cherry-pick a commit',
    text:
      'git checkout release/2.4\ngit fetch origin\ngit log --oneline origin/main -5\ngit cherry-pick a1b2c3d\ngit push origin release/2.4',
    explanation: {
      whatItDoes:
        'Cherry-pick copies one existing commit by hash onto your current branch as a new commit. You move to the branch that should receive the fix, inspect recent commits on main to find the right hash, then cherry-pick applies that patch. Push ships the release branch with only the chosen fix, not all of main.',
      typicalUse:
        'Backporting a bugfix from main to an older release branch, or pulling a single commit into a hotfix without merging entire branches.',
    },
  },
  {
    name: 'Push new branch to GitHub',
    text:
      'git checkout -b fix/login-redirect\ngit add .\ngit commit -m "fix: preserve return URL after login"\ngit push -u origin fix/login-redirect',
    explanation: {
      whatItDoes:
        'checkout -b creates and switches to a new branch. add stages changes, commit records them locally. push -u publishes the branch to origin (GitHub) and sets upstream tracking so later you can type git push without repeating the remote name.',
      typicalUse:
        'Starting any GitHub Flow or trunk-based workflow: one branch per issue or PR. The -u flag is the habit that makes day-two pushes painless.',
    },
  },
  {
    name: 'Undo last commit (keep changes)',
    text:
      'git log --oneline -3\ngit reset --soft HEAD~\ngit status\ngit commit -m "feat: auth + rate limiting"',
    explanation: {
      whatItDoes:
        'reset --soft HEAD~ moves the branch pointer back one commit but leaves your files and index as they were after that commit—so nothing is lost, you can recommit with a better message or split changes. log shows context; status confirms what is staged.',
      typicalUse:
        'You committed too early, typo in the message, or want to combine two small commits before pushing. Only safe if you have not pushed yet, or your team allows history rewrite on that branch.',
    },
  },
  {
    name: 'Revert pushed commit',
    text:
      'git log --oneline -5\ngit revert --no-edit f4e5d6c\ngit push origin main',
    explanation: {
      whatItDoes:
        'revert creates a new commit that undoes the changes introduced by the specified commit, without erasing history. That is ideal after a bad deploy landed on main: you do not rewrite public history, you add an inverse commit. --no-edit accepts the default message. push shares the fix with everyone.',
      typicalUse:
        'Fixing mistakes already on GitHub main or long-lived branches where force-push is forbidden. Safer than reset for shared repos.',
    },
  },
  {
    name: 'Reset local to match main',
    text:
      'git fetch origin\ngit checkout main\ngit reset --hard origin/main\ngit clean -fd',
    explanation: {
      whatItDoes:
        'fetch downloads the latest refs from GitHub. checkout main switches you to your local main branch. reset --hard origin/main moves main to the exact same commit as the remote and throws away every local commit on main that was not on origin/main, plus all uncommitted edits in tracked files. clean -fd deletes untracked files and directories so your working tree matches the remote tree as closely as Git allows.',
      typicalUse:
        'When your clone is a mess—experiments, half-merged junk, or you just want a fresh copy of main before starting over. This is destructive: anything not pushed elsewhere is gone. Stash or branch first if you might need those changes later.',
    },
  },
  {
    name: 'Checkout GitHub PR locally',
    text:
      'git fetch origin pull/128/head:pr-128\ngit checkout pr-128\ngit log --oneline -3',
    explanation: {
      whatItDoes:
        'GitHub exposes each pull request as a ref under pull/N/head. fetch downloads PR 128 into a local branch named pr-128; checkout switches to it so you can build, test, or add commits. log confirms you are on the contributor’s commits.',
      typicalUse:
        'Reviewing a teammate’s PR with full IDE and test suite, or debugging CI failures only visible with their branch checked out.',
    },
  },
  {
    name: 'Interactive rebase (squash)',
    text:
      'git checkout feature/ui-polish\ngit rebase -i HEAD~4',
    explanation: {
      whatItDoes:
        'rebase -i opens an editor listing the last four commits. You change pick to squash or fixup to combine commits, reorder them, or rewrite messages. When you save and close, Git replays history according to your instructions—useful for turning noisy WIP commits into one clear commit before merge.',
      typicalUse:
        'Polishing a PR so reviewers see a coherent story, or meeting “squash before merge” team rules while keeping detailed local history while you work.',
    },
  },
  {
    name: 'Clone and track remote',
    text:
      'git clone https://github.com/acme/platform.git\ncd platform\ngit remote -v\ngit checkout -b dev origin/dev',
    explanation: {
      whatItDoes:
        'clone copies the repository and default remote (origin). remote -v shows fetch/push URLs. checkout -b dev origin/dev creates a local dev branch that tracks the server’s dev branch so git pull brings updates from the right place.',
      typicalUse:
        'Onboarding, new machine setup, or contributing to an open-source repo on GitHub. The tracking branch line is what beginners often forget until pull seems to do nothing.',
    },
  },
  {
    name: 'Tag a release',
    text:
      'git checkout main\ngit pull origin main\ngit tag -a v2.1.0 -m "Release 2.1.0"\ngit push origin v2.1.0',
    explanation: {
      whatItDoes:
        'You update main, then create an annotated tag (-a) pointing at the current commit with a message. Pushing the tag publishes it to GitHub so releases, CI, and changelog tools can anchor on v2.1.0.',
      typicalUse:
        'Shipping versions users install, triggering release builds, or marking what went to production. GitHub Releases often start from a pushed tag.',
    },
  },
];

const nextJs: PracticeTest[] = [
  {
    name: 'v13 SSR/SSG',
    text: `import React from 'react';

export default async function PostsPage() {
  const res = await fetch('https://api.example.com/posts');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  const posts = await res.json();

  return (
    <div>
      <h1>Posts list</h1>
      {posts.map((post) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}`,
    explanation: {
      whatItDoes:
        'In the App Router, a default export can be an async server component. That means fetch runs on the server—before HTML ships to the browser—so the first response can already include real titles and excerpts. The user’s first paint is meaningful content instead of a spinner while JavaScript fetches in the client.',
      typicalUse:
        'Marketing sites, blogs, documentation, product grids—anywhere search engines and humans benefit from HTML that already contains text. You still mix in client components when you need interactivity; this piece is about the initial load story.',
    },
  },
  {
    name: 'v13+ ISR',
    text: `import React from 'react';

export default async function Article({ params }) {
  const res = await fetch(
    \`https://api.example.com/article/\${params.id}\`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  const article = await res.json();

  return (
    <div>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
    </div>
  );
}`,
    explanation: {
      whatItDoes:
        'ISR means “keep a cached copy of this page, but refresh it on a timer.” next: { revalidate: 60 } tells Next to serve a fast cached version most of the time, then regenerate in the background at most every 60 seconds. Visitors get speed; editors see updates without waiting for a full redeploy every minute.',
      typicalUse:
        'News sites, e-commerce catalogs, docs that change a few times a day—content that should feel fresh but does not need a unique database hit on every single page view. It sits between static export and fully dynamic SSR.',
    },
  },
  {
    name: 'useRouter',
    text: `'use client';

import { useRouter } from 'next/navigation';

export default function CheckoutButton() {
  const router = useRouter();

  const goToCheckout = () => {
    router.push('/checkout');
  };

  const goBack = () => {
    router.back();
  };

  return (
    <div>
      <button onClick={goToCheckout}>Checkout</button>
      <button onClick={goBack}>Back</button>
    </div>
  );
}`,
    explanation: {
      whatItDoes:
        'useRouter from next/navigation gives client components a way to move around the app without a plain <a> tag. router.push goes to a new URL, router.back behaves like the browser back button, and you also get replace, refresh, and prefetch helpers. Because it runs in the browser, the file must start with "use client".',
      typicalUse:
        'Redirect after a form submit, send someone to login when they are not signed in, go back after closing a wizard step, or navigate from a button click inside a modal. In the App Router this replaces the old next/router hook from the Pages Router.',
    },
  },
  {
    name: 'usePathname',
    text: `'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/settings', label: 'Settings' },
];

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href ? 'active' : ''}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}`,
    explanation: {
      whatItDoes:
        'usePathname returns the current URL path as a string—like /dashboard or /settings/profile—without the domain or query string. That makes it easy to compare "where am I?" against a link href and highlight the active item in a sidebar or tab bar.',
      typicalUse:
        'Active states in navigation, breadcrumbs that know which section you are in, or analytics that react to route changes. Pair it with Link for menus; reach for useRouter when you need to navigate programmatically instead of just reading the path.',
    },
  },
  {
    name: 'useSearchParams',
    text: `'use client';

import { useSearchParams } from 'next/navigation';

export default function ProductFilters() {
  const searchParams = useSearchParams();
  const sort = searchParams.get('sort') ?? 'newest';
  const category = searchParams.get('category') ?? 'all';

  return (
    <div>
      <p>Sort: {sort}</p>
      <p>Category: {category}</p>
    </div>
  );
}`,
    explanation: {
      whatItDoes:
        'useSearchParams reads the query string from the current URL—the part after ?. You call .get("sort") to pull one value, or iterate the params when you need them all. In the App Router it returns a read-only URLSearchParams-like object so client components can react to filters, tabs, or page numbers in the address bar.',
      typicalUse:
        'Search pages driven by ?q=..., product lists with ?sort=price, pagination with ?page=2, or shareable filter URLs. Wrap the component in <Suspense> if Next warns about static rendering, because search params can differ on every request.',
    },
  },
  {
    name: 'useParams',
    text: `'use client';

import { useParams } from 'next/navigation';

export default function ProjectHeader() {
  const params = useParams();
  const projectId = params.id;

  return (
    <header>
      <h1>Project {projectId}</h1>
    </header>
  );
}`,
    explanation: {
      whatItDoes:
        'useParams exposes the dynamic segments from the folder name in your route. If the file lives at app/projects/[id]/page.tsx, visiting /projects/acme gives params.id === "acme". Catch-all routes like [...slug] arrive as string arrays. It is the client-side counterpart to the params prop server components receive automatically.',
      typicalUse:
        'Client widgets on a detail page—comments, likes, inline editors—that need the id from the URL without prop-drilling from a server parent. Fetch extra data in the browser, build links to nested routes, or show headings tied to the current record.',
    },
  },
  {
    name: 'useActionState',
    text: `'use client';

import { useActionState } from 'react';
import { createPost } from '@/app/actions';

export default function PostForm() {
  const [state, formAction, isPending] = useActionState(createPost, null);

  return (
    <form action={formAction}>
      <input name="title" placeholder="Title" required />
      {state?.error && <p>{state.error}</p>}
      {state?.success && <p>Post saved!</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? 'Saving…' : 'Save post'}
      </button>
    </form>
  );
}`,
    explanation: {
      whatItDoes:
        'useActionState wires a Server Action to a form and keeps the action’s return value in React state. You get back the last result (errors, success flags, field messages), the bound formAction to pass to <form action={...}>, and isPending so the UI can disable buttons while the server runs. It replaced the older useFormState name in React 19.',
      typicalUse:
        'Login and signup forms, create/edit screens, comment boxes—any mutation where the server validates input and you want inline errors without writing fetch boilerplate. This is the main Next.js + React 19 pattern for forms that still work before JavaScript loads.',
    },
  },
  {
    name: 'useFormStatus',
    text: `'use client';

import { useFormStatus } from 'react-dom';
import { saveProfile } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Saving…' : 'Save profile'}
    </button>
  );
}

export default function ProfileForm() {
  return (
    <form action={saveProfile}>
      <input name="name" placeholder="Name" />
      <input name="email" type="email" placeholder="Email" />
      <SubmitButton />
    </form>
  );
}`,
    explanation: {
      whatItDoes:
        'useFormStatus reads the submission state of the nearest parent <form>. The child component—usually the submit button—gets pending without the parent passing props down. React sets pending to true while the form action or Server Action is running, then false when it finishes.',
      typicalUse:
        'Reusable submit buttons, spinners, or disabled inputs inside shared form layouts. Split the button into its own component because the hook only works from a descendant of the form, not from the same component that owns the form tag.',
    },
  },
  {
    name: 'useOptimistic',
    text: `'use client';

import { useOptimistic } from 'react';
import { addComment } from '@/app/actions';

export default function CommentThread({ comments }) {
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (state, newComment) => [...state, newComment]
  );

  async function formAction(formData) {
    const text = formData.get('text');
    addOptimisticComment({ id: 'temp', text });
    await addComment(formData);
  }

  return (
    <div>
      <ul>
        {optimisticComments.map((comment) => (
          <li key={comment.id}>{comment.text}</li>
        ))}
      </ul>
      <form action={formAction}>
        <input name="text" placeholder="Add a comment" />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}`,
    explanation: {
      whatItDoes:
        'useOptimistic shows a temporary UI update before the server confirms the change. You pass the real list plus an updater function; when someone submits a form you append a “temp” item immediately, then the Server Action runs and React reconciles with the real response. If the action fails, the optimistic item rolls back.',
      typicalUse:
        'Comment threads, like buttons, todo checkboxes, chat messages—any form or action where waiting half a second feels sluggish. Pair it with Server Actions so the list feels instant while the database write happens in the background.',
    },
  },
  {
    name: 'Server Action',
    text: `'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createTodo(formData) {
  const title = formData.get('title');

  if (!title || String(title).trim().length === 0) {
    return { error: 'Title is required.' };
  }

  await db.todo.create({ data: { title: String(title).trim() } });
  revalidatePath('/todos');
  redirect('/todos');
}`,
    explanation: {
      whatItDoes:
        'A Server Action is an async function marked with "use server" that runs only on the server. Forms can call it directly via action={createTodo}—no API route needed. You read FormData, validate, talk to the database, then revalidatePath or redirect so the UI reflects the change.',
      typicalUse:
        'Create, update, and delete forms across the App Router. It is the backbone behind useActionState and useFormStatus: the hooks handle client UX; the Server Action handles auth, validation, and persistence safely on the server.',
    },
  },
  {
    name: 'useSelectedLayoutSegment',
    text: `'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

const tabs = [
  { slug: 'overview', label: 'Overview' },
  { slug: 'settings', label: 'Settings' },
  { slug: 'billing', label: 'Billing' },
];

export default function DashboardTabs() {
  const segment = useSelectedLayoutSegment();

  return (
    <nav>
      {tabs.map((tab) => (
        <Link
          key={tab.slug}
          href={\`/dashboard/\${tab.slug}\`}
          className={segment === tab.slug ? 'active' : ''}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}`,
    explanation: {
      whatItDoes:
        'useSelectedLayoutSegment returns the active child segment one level below the current layout. On /dashboard/settings it might return "settings". It reads the filesystem route structure, so parallel routes and route groups affect what you get back—null means you are at the layout’s index route.',
      typicalUse:
        'Tab bars inside a layout, highlighting which subsection of a dashboard is active, or conditional chrome that depends on the nested route. Use useSelectedLayoutSegments when you need the full path of segments instead of just the leaf.',
    },
  },
  {
    name: 'useSelectedLayoutSegments',
    text: `'use client';

import { useSelectedLayoutSegments } from 'next/navigation';

export default function Breadcrumbs() {
  const segments = useSelectedLayoutSegments();

  return (
    <nav aria-label="Breadcrumb">
      {segments.map((segment, index) => (
        <span key={\`\${segment}-\${index}\`}>
          {segment}
          {index < segments.length - 1 ? ' / ' : ''}
        </span>
      ))}
    </nav>
  );
}`,
    explanation: {
      whatItDoes:
        'useSelectedLayoutSegments returns an array of active route segments below the layout where you call it—like ["settings", "profile"] for /dashboard/settings/profile. Route groups in parentheses are omitted from the array, which keeps breadcrumbs readable.',
      typicalUse:
        'Breadcrumbs, analytics that track nested sections, or admin shells that show “you are here” trails. Handy when a layout wraps several nested pages and you need more than the single segment useSelectedLayoutSegment provides.',
    },
  },
  {
    name: 'useLinkStatus',
    text: `'use client';

import Link from 'next/link';
import { useLinkStatus } from 'next/navigation';

function NavLink({ href, children }) {
  const { pending } = useLinkStatus();

  return (
    <Link href={href} className={pending ? 'is-pending' : ''}>
      {pending ? 'Loading…' : children}
    </Link>
  );
}

export default function Sidebar() {
  return (
    <nav>
      <NavLink href="/dashboard">Dashboard</NavLink>
      <NavLink href="/reports">Reports</NavLink>
    </nav>
  );
}`,
    explanation: {
      whatItDoes:
        'useLinkStatus tells you when a Next.js <Link> navigation is in flight. pending becomes true after a click until the new route is ready, so you can dim the link or swap in a spinner. The hook must be used in a component that renders inside Link—same pattern as useFormStatus and forms.',
      typicalUse:
        'Sidebar links, pagination, or anywhere prefetch is off and navigation can take a moment. Complements usePathname (which route you are on) with feedback while you are moving to the next one.',
    },
  },
];

const aiPromptEngineering: PracticeTest[] = [
  {
    name: 'Role + task',
    text:
      'You are a senior TypeScript reviewer.\n\nTask: Read the function below and list bugs, edge cases, and one improvement.\n\nRules:\n- Be concise.\n- Use bullet points.\n- Do not rewrite the whole file unless asked.\n\nFunction:\nfunction clamp(n, min, max) {\n  return Math.min(max, Math.max(min, n));\n}',
    explanation: {
      whatItDoes:
        'A strong prompt names who the model should act as (role), what to do (task), and how to answer (rules). That cuts vague rambling and keeps the reply focused on review feedback instead of a generic essay about TypeScript.',
      typicalUse:
        'Code review, doc summaries, or any repeatable job where you want the same structure every time. Start here before you add examples or JSON formats.',
    },
  },
  {
    name: 'Context + constraints',
    text:
      'Context: I maintain a React 18 app with no class components.\nAudience: junior developers on my team.\n\nWrite a short explanation of useMemo for our internal wiki.\n\nConstraints:\n- Max 120 words.\n- Include one real example (shopping cart total).\n- Mention when NOT to use useMemo.\n- Plain language, no jargon without a one-line definition.',
    explanation: {
      whatItDoes:
        'Context tells the model what world it is writing for (stack, audience). Constraints cap length, tone, and required sections so the output fits a slot—wiki blurb, Slack message, or slide—not an unbounded tutorial.',
      typicalUse:
        'Documentation snippets, onboarding copy, release notes, or emails where format and length matter as much as correctness.',
    },
  },
  {
    name: 'Few-shot pattern',
    text:
      'Classify each user message as BUG, FEATURE, or QUESTION.\nReply with only the label on one line.\n\nUser: The login button does nothing on Safari.\nLabel: BUG\n\nUser: Can we add dark mode next sprint?\nLabel: FEATURE\n\nUser: How do I reset my API key?\nLabel: QUESTION\n\nUser: Export crashes when the table has more than 10k rows.\nLabel:',
    explanation: {
      whatItDoes:
        'Few-shot prompting shows the model a few input→output pairs before the real question. It learns the pattern from examples instead of a long rule list, which often works better for classification, routing, and strict formats.',
      typicalUse:
        'Triage tickets, tag support mail, sort feedback, or any task with a small fixed set of labels where consistency matters.',
    },
  },
  {
    name: 'Step-by-step reasoning',
    text:
      'You help debug failing CI.\n\nProblem: Jest fails with "Cannot find module \'@/lib/db\'".\nStack: Next.js 14, TypeScript, path alias "@" -> "./src".\n\nThink step by step:\n1. List the 3 most likely causes.\n2. For each cause, give one command or file to check.\n3. End with the single most probable fix.\n\nDo not skip the numbered steps.',
    explanation: {
      whatItDoes:
        'Asking for step-by-step reasoning (chain-of-thought) encourages the model to break a problem into checks before jumping to a fix. Numbered steps keep the answer scannable and reduce one-line guesses on tricky bugs.',
      typicalUse:
        'Debugging, incident writeups, architecture tradeoffs, or interview-style problems where you want causes, evidence, then a recommendation.',
    },
  },
  {
    name: 'Structured JSON output',
    text:
      'Extract meeting action items from the notes below.\n\nReturn valid JSON only, no markdown, matching this schema:\n{\n  "items": [\n    { "owner": "string", "task": "string", "due": "YYYY-MM-DD or null" }\n  ]\n}\n\nNotes:\n- Alice will ship the login fix by Friday.\n- Bob to review the API spec; no date yet.\n- Team agreed to pause mobile work until Q2.',
    explanation: {
      whatItDoes:
        'Structured output prompts define an exact shape (here JSON) so you can parse the reply in code or paste into a tool. Saying "valid JSON only, no markdown" reduces fences and chit-chat that break parsers.',
      typicalUse:
        'Pipelines that feed another system—CRM updates, test generators, form autofill—or whenever copy-paste from chat into JSON must work reliably.',
    },
  },
  {
    name: 'Refine a vague ask',
    text:
      'I need a better prompt for an AI coding assistant.\n\nMy vague request: "fix my app"\nApp: Vite + React todo list, deploy: Netlify, bug: todos disappear after refresh.\n\nRewrite my request as a copy-paste prompt that includes:\n- Goal\n- Steps you want the assistant to take\n- Files you would mention (localStorage, App.tsx)\n- How to verify the fix\n\nOutput only the improved prompt, in a single fenced-free code block of plain text.',
    explanation: {
      whatItDoes:
        'Meta-prompting uses the model to turn a fuzzy goal into a checklist-driven prompt. You supply stack, symptom, and deploy context so the rewritten prompt is specific enough for another chat to act on.',
      typicalUse:
        'When you know the problem but not how to ask; teaching teammates prompt habits; or bootstrapping a Cursor/ChatGPT session before you paste real code.',
    },
  },
];

export const TEST_CATEGORIES: TestCategory[] = [
  { key: 'reactHooks', label: 'React:', tests: reactHooks },
  { key: 'jsFundamentals', label: 'JS Fundamentals:', tests: jsFundamentals },
  { key: 'typescript', label: 'TypeScript:', tests: typescript },
  { key: 'gitHub', label: 'Git & GitHub:', tests: gitHub },
  { key: 'restApi', label: 'REST API:', tests: restApi },
  { key: 'asyncAwait', label: 'Async await:', tests: asyncAwait },
  { key: 'jsAlgorithms', label: 'JS Algorithms:', tests: jsAlgorithms },
  { key: 'nextJs', label: 'Next.js:', tests: nextJs },
  { key: 'aiPromptEngineering', label: 'AI — Prompt eng.:', tests: aiPromptEngineering },
  { key: 'aiClaudeCommands', label: 'AI — Claude commands:', tests: aiClaudeCommands },
  { key: 'aiClaudePlugins', label: 'AI — Claude plugins:', tests: aiClaudePlugins },
  {
    key: 'aiClaudeCommunityPlugins',
    label: 'AI — Community plugins:',
    tests: aiClaudeCommunityPlugins,
  },
  { key: 'aiCursorCommands', label: 'AI — Cursor commands:', tests: aiCursorCommands },
  { key: 'aiCursorPlugins', label: 'AI — Cursor plugins:', tests: aiCursorPlugins },
  {
    key: 'aiCursorCommunityPlugins',
    label: 'AI — Cursor community:',
    tests: aiCursorCommunityPlugins,
  },
];
