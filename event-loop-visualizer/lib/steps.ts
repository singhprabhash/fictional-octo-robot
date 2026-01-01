export type Step =
  | { type: "PUSH_STACK", label: string, line?: number, description?: string, removeFromQueue?: "MICRO" | "MACRO" }
  | { type: "POP_STACK", line?: number, description?: string }
  | { type: "ADD_MICROTASK", label: string, line?: number, description?: string }
  | { type: "ADD_MACROTASK", label: string, line?: number, description?: string }
  | { type: "LOG", message: string, line?: number, description?: string }
  | { type: "CHECK_MICROTASKS", description: string, line?: number }
  | { type: "CHECK_MACROTASKS", description: string, line?: number };