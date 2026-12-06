# OrahIDE platform roadmap
Target: independent open-source alternative to the supplied Replit feature audit. Free self-hosting; hosted compute and third-party services may cost money. No Replit dependency.
## Acceptance matrix
- [ ] IDE: Monaco tabs, split panes, search/replace, completion, file tree, themes, package management, workflows, port management.
- [ ] AI: Freebuff adapter, Ollama, planning, model selection, effort controls, autonomous build/test/repair, checkpoints, parallel agents, MCP, skills, project memory, research, voice and asset tools.
- [ ] Design: canvas, responsive component editor, design tokens, DESIGN.md, asset generation and import.
- [ ] Runtime: persistent per-project filesystem, interactive terminal, Linux language environments, package installation, isolated preview origins, resource quotas.
- [ ] Git: import, clone, diff, branch, commit, push, pull, PR, review, rollback; credentials outside sandbox.
- [ ] Data: PostgreSQL and SQLite, SQL editor, migrations, backups, restore, object storage and access controls.
- [ ] Identity: authentication, sessions, passkeys, OAuth, RBAC, team invitations, optional enterprise identity.
- [ ] Deployment: static, persistent server, autoscale and scheduled jobs, domains, TLS, logs, health and rollback.
- [ ] Networking: HTTP, WebSocket, port routing, authenticated tunnels and controlled egress.
- [ ] Integrations: MCP registry, scoped credentials, webhooks and external API adapters.
- [ ] Mobile (audit section 13): React Native/Expo templates, device previews, Android APK/AAB, iOS builds, signing, store release workflows, icons/screenshots, camera, contacts, haptics, notifications, deep links and passkeys. Apple builds require macOS and store distribution may require paid developer accounts. Never store signing keys in Git.
- [ ] Security: tenant isolation, secrets, dependency scans, least privilege, audit logs, abuse controls, backup and recovery tests.
- [ ] QA: unit, integration, browser E2E, API, database, mobile, load and security tests.
- [ ] Collaboration: Yjs editing, permissions, teams, activity board and shared instructions.
- [ ] Operations: usage quotas, monitoring, analytics, scheduled routines, missions, admin dashboard.
## Release gates
Each feature requires implementation, automated tests and documented limitations. A successful build is not proof of functional parity. Public execution remains disabled until isolation and authentication are independently reviewed. Preserve upstream licenses and OrahDEX production.
