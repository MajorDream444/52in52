# Shopify CLI Skill

## Version
- Current: 3.50.0
- Update available: 3.51.0

## Install
```bash
npm install -g @shopify/cli@latest
```

## Purpose
Manage Shopify store operations via CLI.

## Capabilities
- product listing and updates
- theme deployment
- store queries
- automation of drops

## Workflow
1. Authenticate store.
2. Run CLI commands.
3. Update products or themes.
4. Push changes.
5. Log results in HANDOFF.md.

## Commands
- shopify store execute
- shopify theme push
- shopify app dev

## Rule
Never break live theme without backup.

## Codex Instruction
Always confirm store context before running commands. If multiple stores exist, ask or verify correct store.
