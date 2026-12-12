# Gravebound

A dark-fantasy necromancy RPG add-on for Minecraft Bedrock Edition.

**Project status:** Foundation setup — gameplay implementation has not started.

## Development target
- User-reported game build: Minecraft Bedrock `1.26.70.3`
- Official changelog line: `26.70`
- Platform: Android for in-game testing
- API dependency: intentionally not pinned yet; it must be verified against the target installation and the current stable Script API.

## Repository structure
- `Behavior_Pack/` — gameplay logic, entities, items, recipes and scripts.
- `Resource_Pack/` — models, textures, animations, sounds and language files.
- `docs/` — design, architecture, roadmap, testing and release records.
- `scripts/` — local validation and packaging helpers.
- `.github/workflows/` — automated CI validation and build artifact workflow.

## Current limitations
This is a clean project scaffold, not a playable add-on. The pack manifests and API dependency are deliberately withheld until compatibility is verified. Do not import this scaffold into Minecraft as a finished add-on.

## Automation
GitHub Actions validates JSON and JavaScript on pushes and pull requests. Once both pack manifests exist, it also creates a `.mcaddon` build artifact.

## Public repository and licensing
Making this repository public does not automatically grant others an open-source license. Choose a license deliberately before accepting outside contributions or allowing reuse.
