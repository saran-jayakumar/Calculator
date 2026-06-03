# Modular Calculator Project Specification (SKILL.md)

This document serves as the complete technical blueprint for the Advanced Modular Calculator. It describes the architecture, implementation patterns, and feature set of the project.

## 🏗️ Project Architecture

The project follows a **Plugin Architecture** pattern, where the core application is decoupled from the mathematical logic. Each operation is treated as a plugin.

### File Structure
```text
calculator/
├── public/               # Frontend assets
│   ├── index.html        # UI structure
│   ├── style.css         # Visual styling & Theming
│   └── app.js            # Client-side logic & API communication
├── operations/           # Operation plugins
│   ├── add.js            # Addition logic
│   ├── subtract.js       # Subtraction logic
│   ├── multiply.js       # Multiplication logic
│   ├── divide.js         # Division logic (with zero-check)
│   ├── power.js          # Exponentiation
│   ├── sqrt.js           # Square root
│   ├── sin.js            # Sine
│   ├── cos.js            # Cosine
│   ├── tan.js            # Tangent
│   ├── log.js            # Logarithm
│   └── factorial.js      # Factorial
├── server.js             # Express.js orchestrator
└── package.json          # Project dependencies
```

---

## 🚀 Technical Implementation

### 1. Backend: Dynamic Operation Loader
The `server.js` file implements a dynamic routing system that eliminates the need for large `switch` or `if-else` blocks.

- **Mechanism**: When a request hits `POST /calculate`, the server extracts the `op` (operation) name and dynamically loads the corresponding file from the `/operations` folder using `require()`.
- **API Contract**:
    - **Input**: `{ "op": "add", "args": [10, 5] }`
    - **Output**: `{ "result": 15 }` or `{ "error": "Detailed error message" }`
- **Safety**: It validates the existence of the operation file before attempting to load it to prevent server crashes.

### 2. Operation Plugins
Every file in the `operations/` directory adheres to a strict functional interface:
- **Export**: `module.exports = (args) => { ... };`
- **Responsibility**: Each module is responsible for validating its own argument count and handling mathematical edge cases (e.g., `divide.js` throws a "Division by zero" error).

### 3. Frontend: Responsive SPA
The frontend is built with vanilla JavaScript, HTML5, and CSS3.

- **State Management**: Tracks the current input, the operator selected, and the previous value to allow multi-step calculations.
- **UI Layout**: Uses a CSS Grid for the keypad and fixed positioning for top-level controls.
- **Advanced Functions**: Supports unary operations (e.g., $\sqrt{x}$) and mathematical constants ($\pi$, $e$).

---

## ✨ Key Features

### 🌗 Dynamic Theme Mode
- **Implementation**: Uses CSS Variables (`--bg-color`, `--calc-bg`, etc.) defined in `:root`.
- **Toggling**: Toggling the `.light-mode` class on the `<body>` element instantly updates the entire color palette across the screen.

### 📜 Interactive History Panel
- **Timestamps**: Every result is saved with a localized date and time (e.g., "03 June 2026 10:15:00").
- **Editability**: History items are clickable. Clicking a past result loads the values back into the calculator's active state, allowing the user to modify and recalculate.
- **Management**: Includes a "Clear All" feature to reset the history list.

### ⌨️ Keyboard Integration
- **Mapping**: Direct mapping of physical keys (`0-9`, `+`, `-`, `*`, `/`, `Enter`, `Backspace`, `Esc`) to calculator functions for high-speed usage.

---

## 🛠️ Development & Extensibility

**How to add a new operation:**
1. Create a new file in `operations/` (e.g., `modulo.js`).
2. Export a function that takes an array of arguments:
   ```javascript
   module.exports = (args) => {
     return args[0] % args[1];
   };
   ```
3. Add a button to `index.html` that calls `setOperation('modulo')`.
4. **No server restart is required for the logic to be available via API** (though a restart is needed to clear the `require` cache in some environments).
