
import { Step } from "./steps";
import * as acorn from "acorn";

type Node = any;

export function generateSteps(code: string): Step[] {
  const steps: Step[] = [];

  try {
    const ast = acorn.parse(code, { ecmaVersion: 2020, locations: true });

    const microtasks: Node[] = [];
    const macrotasks: Node[] = [];

    function getLine(node: Node): number | undefined {
      return node?.loc?.start?.line;
    }

    function traverse(nodes: Node[]) {
      for (const node of nodes) {
        processNode(node);
      }
    }

    function processNode(node: Node) {
      if (!node) return;

      if (node.type === "ExpressionStatement") {
        processNode(node.expression);
      } else if (node.type === "CallExpression") {
        handleCallExpression(node);
      } else if (node.type === "BlockStatement") {
        traverse(node.body);
      }
    }

    function handleCallExpression(node: Node) {
      const callee = node.callee;
      const line = getLine(node);

      // Handle console.log
      if (
        callee.type === "MemberExpression" &&
        callee.object.name === "console" &&
        callee.property.name === "log"
      ) {
        const arg = node.arguments[0];
        const message = arg?.value || arg?.raw || "unknown";

        steps.push({
          type: "PUSH_STACK",
          label: `console.log('${message}')`,
          line,
          description: `Pushing console.log('${message}') onto the call stack.`
        });
        steps.push({
          type: "LOG",
          message: String(message),
          line,
          description: `Executing console.log. Outputting '${message}' to console.`
        });
        steps.push({
          type: "POP_STACK",
          line,
          description: "Popping console.log from the stack."
        });
      }

      // Handle setTimeout
      else if (callee.name === "setTimeout") {
        steps.push({
          type: "PUSH_STACK",
          label: "setTimeout",
          line,
          description: "Encountered setTimeout. Pushing to stack."
        });

        const callback = node.arguments[0];
        if (callback && (callback.type === "ArrowFunctionExpression" || callback.type === "FunctionExpression")) {
          steps.push({
            type: "ADD_MACROTASK",
            label: "setTimeout callback",
            line,
            description: "setTimeout delegates the callback to the Web API. It's then scheduled in the Macrotask Queue."
          });
          macrotasks.push(callback.body);
        }

        steps.push({
          type: "POP_STACK",
          line,
          description: "setTimeout completes and is popped from the stack."
        });
      }

      // Handle Promise.resolve().then()
      else if (
        callee.type === "MemberExpression" &&
        callee.property.name === "then"
      ) {
        steps.push({
          type: "PUSH_STACK",
          label: "Promise.then",
          line,
          description: "Encountered Promise chain. Pushing .then() to stack."
        });

        const callback = node.arguments[0];
        if (callback && (callback.type === "ArrowFunctionExpression" || callback.type === "FunctionExpression")) {
          steps.push({
            type: "ADD_MICROTASK",
            label: "Promise callback",
            line,
            description: "Promise resolves. The callback is added to the Microtask Queue (High Priority)."
          });
          microtasks.push(callback.body);
        }

        steps.push({
          type: "POP_STACK",
          line,
          description: "Promise.then completes and is popped."
        });
      }
    }

    // 1. Run Main Script
    steps.push({
      type: "PUSH_STACK",
      label: "main",
      description: "The Global Execution Context (main) is pushed to the stack."
    });

    // @ts-ignore
    traverse(ast.body);

    steps.push({
      type: "POP_STACK",
      description: "Main script finished. Popping main from stack."
    });

    // 2. Event Loop - Checks Microtasks
    steps.push({ type: "CHECK_MICROTASKS", description: "Call Stack is empty. Event Loop checks the Microtask Queue." });

    while (microtasks.length > 0) {
      const body = microtasks.shift();
      if (body) {
        steps.push({
          type: "PUSH_STACK",
          label: "Promise callback",
          description: "Microtask found! Moving callback from Queue to Call Stack.",
          removeFromQueue: "MICRO"
        });
        if (body.type === "BlockStatement") traverse(body.body);
        else processNode(body);

        steps.push({
          type: "POP_STACK",
          description: "Microtask callback finished."
        });
      }
      steps.push({ type: "CHECK_MICROTASKS", description: "Checking if there are more microtasks..." });
    }

    // 3. Event Loop - Checks Macrotasks
    steps.push({ type: "CHECK_MACROTASKS", description: "Microtask Queue is empty. Event Loop checks the Macrotask Queue." });

    // Note: In real life, the loop checks microtasks after EVERY macrotask.
    // We will simulate this loop.

    while (macrotasks.length > 0) {
      const body = macrotasks.shift();
      if (body) {
        steps.push({
          type: "PUSH_STACK",
          label: "setTimeout callback",
          description: "Macrotask found! Moving callback from Queue to Call Stack.",
          removeFromQueue: "MACRO"
        });

        if (body.type === "BlockStatement") traverse(body.body);
        else processNode(body);

        steps.push({
          type: "POP_STACK",
          description: "Macrotask callback finished."
        });

        // The proper check: Microtasks again!
        steps.push({ type: "CHECK_MICROTASKS", description: "Macrotask finished. Event Loop checks Microtask Queue again." });
        // (We aren't dynamically adding more microtasks in this simple sim yet, but if we did, we'd loop here)
      }
    }

    steps.push({ type: "CHECK_MACROTASKS", description: "Macrotask Queue is empty. Event Loop waits for new tasks." });


  } catch (e) {
    console.error("Parse error", e);
    steps.push({ type: "LOG", message: "Error parsing code. Check syntax." });
  }

  return steps;
}