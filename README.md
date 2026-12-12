# Gravebound

A dark-fantasy necromancy RPG add-on for Minecraft Bedrock Edition.

**Project status:** Verified pack foundation — first in-game Android smoke test pending; gameplay systems have not started.

## Development target
- User-reported game build: Minecraft Bedrock `1.26.70.3`
- Official changelog line: `26.70`
- Platform: Android for in-game testing
- Stable Script API dependency: `@minecraft/server` `2.12.0`
- Manifest minimum engine version: `[1, 26, 70]`

The Script API module version is separate from the Minecraft game version. The `2.12.0` stable dependency is the version released in the Bedrock 26.70 changelog.

## Repository structure
- `Behavior_Pack/` — gameplay logic, entities, items, recipes and scripts.
- `Resource_Pack/` — models, textures, animations, sounds and language files.
- `docs/` — design, architecture, roadmap, testing and release records.
- `scripts/` — local validation and packaging helpers.
- `.github/workflows/` — automated CI validation and build artifact workflow.

## Current limitations
The manifests and script entry point establish a testable pack foundation. The current script only displays a diagnostic message when a player first joins. No Gravebound gameplay systems or custom creature assets are implemented yet.

## Automation
GitHub Actions validates JSON and JavaScript on pushes and pull requests. Once both pack manifests exist, it also creates a `.mcaddon` build artifact.

## Public repository and licensing
Making this repository public does not automatically grant others an open-source license. Choose a license deliberately before accepting outside contributions or allowing reuse.
