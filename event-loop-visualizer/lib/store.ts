
import { create } from "zustand";
import type { Step } from "./steps";

type Task = {
  id: string;
  label: string;
};

type Store = {
  callStack: Task[];
  microtasks: Task[];
  macrotasks: Task[];
  logs: string[];
  steps: Step[];
  index: number;
  highlightedLine: number | undefined;
  currentDescription: string;
  code: string;

  setCode: (code: string) => void;
  loadSteps: (steps: Step[]) => void;
  next: () => void;
  reset: () => void;
}

const DEFAULT_CODE = `console.log('start');

setTimeout(() => {
  console.log('timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('promise');
});

console.log('end');`;

export const useEventLoopStore = create<Store>((set, get) => ({
  callStack: [],
  microtasks: [],
  macrotasks: [],
  logs: [],
  steps: [],
  index: 0,
  highlightedLine: undefined,
  currentDescription: "Ready to run. Click 'Run' to start.",
  code: DEFAULT_CODE,

  setCode: (code) => set({
    code,
    steps: [],
    index: 0,
    callStack: [],
    microtasks: [],
    macrotasks: [],
    logs: [],
    highlightedLine: undefined,
    currentDescription: "Code changed. Click 'Play' to run new code."
  }),
  loadSteps: (steps: Step[]) => set({
    steps,
    index: 0,
    callStack: [],
    microtasks: [],
    macrotasks: [],
    logs: [],
    highlightedLine: undefined,
    currentDescription: "Visualization started. Main script execution."
  }),

  next: () => {
    const { steps, index } = get();
    if (!steps || index >= steps.length) return;

    const step = steps[index];

    set((state) => {
      let newState = { ...state }; // Clone state

      // Update highlights and description
      newState.highlightedLine = step.line || undefined;
      newState.currentDescription = step.description || "Executing...";

      switch (step.type) {
        case "PUSH_STACK":
          newState.callStack = [...state.callStack, { id: crypto.randomUUID(), label: step.label }];
          if (step.removeFromQueue === "MICRO") {
            newState.microtasks = state.microtasks.slice(1);
          }
          if (step.removeFromQueue === "MACRO") {
            newState.macrotasks = state.macrotasks.slice(1);
          }
          break;
        case "POP_STACK":
          newState.callStack = state.callStack.slice(0, -1);
          break;
        case "ADD_MICROTASK":
          newState.microtasks = [...state.microtasks, { id: crypto.randomUUID(), label: step.label }];
          break;
        case "ADD_MACROTASK":
          newState.macrotasks = [...state.macrotasks, { id: crypto.randomUUID(), label: step.label }];
          break;
        case "LOG":
          newState.logs = [...state.logs, step.message];
          break;
        case "CHECK_MICROTASKS":
          break;
        case "CHECK_MACROTASKS":
          break;
      }
      return newState;
    })

    set({ index: index + 1 });
  },

  reset: () => set({
    callStack: [], microtasks: [], macrotasks: [], logs: [], index: 0,
    highlightedLine: undefined,
    currentDescription: "Reset complete."
  }),

}));