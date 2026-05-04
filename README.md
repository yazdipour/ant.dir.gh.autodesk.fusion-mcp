## Fusion MCP Bridge Bundle

A minimal MCP bundle that proxies to a locally running Fusion MCP server using `mcp-remote`. The server URL is derived from `PORT` (defaults to `27182`) as `http://127.0.0.1:%PORT%/mcp`.

### Prerequisites
- Node.js 18+
- Yarn or npm
- Optional: `mcpb` CLI on your PATH (you can alternatively use `npx @anthropic-ai/mcpb`)

### Install
- Using Yarn:

```bash
yarn install
```

- Using npm:

```bash
npm install
```

### Run locally (for quick validation)
- Default port (27182):

```bash
node index.js
```

- Custom port:

```bash
# macOS/Linux
PORT=3000 node index.js

# Windows (cmd.exe)
set PORT=3000 && node index.js
```

### Build (create .mcpb bundle)
This project’s primary artifact is a `.mcpb` bundle. Run the pack command from the project root:

```bash
mcpb pack
```

If you don’t have `mcpb` installed globally, you can use:

```bash
npx @anthropic-ai/mcpb pack
```

The resulting `.mcpb` file will be written to the project directory (and is gitignored by default).
