# JavaScript Event Loop Visualizer

A widely interactive, educational tool designed to visualize the **JavaScript Event Loop** runtime environment. This project helps developers (from beginners to experts) understand how JavaScript handles asynchronous operations, the Call Stack, and Task Queues.

![Event Loop Visualizer](public/window.svg)

## 🚀 Features

-   **Dynamic AST Parsing**: Uses `acorn` to parse the code you type and generate a realistic execution plan. It's not just a hardcoded animation; it actually "reads" your code!
-   **Step-by-Step Visualization**: Watch code execute one line at a time.
-   **Visual Runtime Components**:
    -   **Call Stack**: Shows functions pushing and popping (Stack Frames).
    -   **Event Loop**: A visual indicator showing the loop checking the Stack, then Microtasks, then Macrotasks.
    -   **Microtask Queue**: Visualizes high-priority tasks (e.g., `Promise.then`).
    -   **Macrotask Queue**: Visualizes standard tasks (e.g., `setTimeout`).
    -   **Console Output**: Simulates the terminal output.
-   **Educational Enhancements**:
    -   **Line Highlighting**: The editor highlights exactly which line is running.
    -   **Narrative Explanations**: A text box explains *why* the runtime is doing what it's doing (e.g., "Stack is empty, checking Microtasks").
    -   **Speed Control**: Adjustable playback speed (0.5s - 3.0s) to learn at your own pace.
-   **Modern UI**: Built with a sleek, responsive Dark Mode design using Tailwind CSS and Glassmorphism.

## 🛠️ Technology Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **State Management**: [Zustand](https://github.com/pmndrs/zustand)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Code Editor**: [Monaco Editor](https://github.com/suren-atoyan/monaco-react)
-   **Parser**: [Acorn](https://github.com/acornjs/acorn)

## 🏗️ Architecture

### Core Logic (`lib/`)
-   **`engine.ts`**: The brain of the operation.
    -   Takes the raw string code from the editor.
    -   Parses it into an AST (Abstract Syntax Tree) using `acorn`.
    -   Traverses the tree to generate a list of linear **Steps**.
    -   Simulates the Event Loop rules (e.g., "Run all microtasks before the next macrotask").
-   **`store.ts`**: The state manager.
    -   Uses **Zustand** to hold the global state: `callStack`, `microtasks`, `macrotasks`, `logs`, `steps`, and `index`.
    -   The `next()` reducer applies the current `Step` to the state (e.g., pushing a frame to the stack).
-   **`steps.ts`**: Defines the `Step` types (`PUSH_STACK`, `ADD_MICROTASK`, `CHECK_MICROTASKS`, etc.).

### UI Components (`components/`)
-   **`controls.tsx`**: Manages Play/Pause, Speed, and Reset. Triggers the engine generation.
-   **`CallStack.tsx`**: Renders the stack frames using vertical flexbox and motion animations.
-   **`Queues.tsx`**: Renders the two queues (Micro/Macro) side-by-side.
-   **`EventLoopSpinner.tsx`**: A visual representation of the loop's current phase.
-   **`Editor.tsx`**: Wraps the Monaco Editor and handles line highlighting decorations.

## 🏃‍♂️ Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/event-loop-visualizer.git
    cd event-loop-visualizer
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    # or
    bun install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open in Browser**:
    Open [http://localhost:3000](http://localhost:3000) with your browser.

## 📝 How to Use

1.  **Write Code**: Type standard JavaScript in the editor.
    -   Supported features: `console.log`, `setTimeout`, `Promise.resolve().then()`.
2.  **Click Run**: This parses your code and prepares the steps.
3.  **Play / Step**:
    -   Click **Play** to watch it unfold automatically.
    -   Use the **Slider** to adjust the speed.
    -   Click **Step** to manually advance one operation at a time.
4.  **Observe**: Watch how the Event Loop prioritizes Microtasks (Promises) over Macrotasks (timeouts)!

## 🤝 Contributing

Contributions are welcome! If you want to add support for more JS features (like `async/await` or `requestAnimationFrame`), feel free to open a PR.

1.  Fork the Project
2.  Create your Feature Branch
3.  Commit your Changes
4.  Push to the Branch
5.  Open a Pull Request
