# OrahIDE
Local single-user IDE, Node 22+. Run npm install --workspaces=false then npm test and npm start from this directory. Open http://127.0.0.1:4173.

Local AI: install Ollama, pull qwen2.5-coder:3b and serve on loopback port 11434. Generate project returns text files for approval, not an autonomous test-and-repair loop.

Optional Docker runner: use a trusted local Docker engine, preferably rootless, and pull node:22-alpine, python:3.12-alpine and alpine:3.21. Start with ORAHIDE_ENABLE_DOCKER=1 npm start. No network, read-only project snapshot, non-root, bounded execution. Do not expose publicly. Docker is not a complete hostile-tenant security boundary. Native Termux Docker is not assumed supported. Shell commands are one-shot, not interactive. HTML preview is single-document; server preview and persistent server filesystem are not implemented. Browser save and JSON export remain available. Codebuff CLI adapter requires an API key and should only run in a disposable isolated environment.
