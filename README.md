# FlowForge CLI
**Accelerate modern developer workflows with a single command**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js >=20](https://img.shields.io/badge/Node-%3E%3D20-success.svg)](https://nodejs.org/)
[![Version](https://img.shields.io/badge/Version-1.0.0-lightgrey.svg)](https://github.com/yourname/flowforge-cli)
[![Stars](https://img.shields.io/github/stars/yourname/flowforge-cli?style=social)](https://github.com/yourname/flowforge-cli)
[![Issues](https://img.shields.io/github/issues/yourname/flowforge-cli)](https://github.com/yourname/flowforge-cli/issues)

---

## 📦 Installation & Quick Start

```bash
# Clone the repository
git clone https://github.com/yourname/flowforge-cli.git
cd flowforge-cli

# Run the CLI directly with Node
node src/index.js init my-awesome-app
```

The command above creates a minimal Node project named **my‑awesome‑app** with a ready‑to‑run `index.js` and a starter `package.json`.

---

## 🎯 Features

- Zero‑dependency, pure Node.js (ESM) implementation
- Instant project scaffolding with `init`
- Simple task runner via `run <command> [args...]`
- Cross‑platform support (Linux, macOS, Windows)

---

## 🖥️ Visual Terminal Showcase

```bash
$ flowforge init demo-app
✅ Project "demo-app" created at /path/to/demo-app
$ cd demo-app
$ npm start
> demo-app@0.1.0 start
> node index.js
🚀 demo-app is ready!
```

---

## 🏗️ Architecture Flowchart

```mermaid
flowchart TD
    A[User invokes CLI] --> B{Command?}
    B -->|init| C[Create project folder]
    C --> D[Write package.json]
    D --> E[Write index.js]
    E --> F[Success message]
    B -->|run| G[Spawn child process]
    G --> H[Pipe stdio]
    H --> I[Exit with child status]
    B -->|other| J[Error & exit 1]
```

---

## ✅ Test Results

## 🧪 Real-World Test Telemetry

> [!NOTE]
> Verified automatically using Node.js native test runner (`node:test` & `node:assert/strict`).

```bash
▶ node --test
TAP version 13
# Subtest: flowforge init creates a valid project scaffold
ok 1 - flowforge init creates a valid project scaffold
  ---
  duration_ms: 46.707204
  ...
1..1
# tests 1
# suites 0
# pass 1
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 103.609096
```

---

## 📄 License

MIT License (c) 2026 Suman Mehta. See the [LICENSE](LICENSE) file for details.