# Gravebound

A high-fantasy dark-necromancy RPG add-on for Minecraft Bedrock Edition.

**Project status:** Verified pack foundation; Android in-game smoke test pending. Gameplay systems and final creature assets have not started.

## Start here
- [Project Index](docs/PROJECT_INDEX.md) — navigation for the permanent project archive.
- [Master Design](docs/MASTER_DESIGN.md) — vision and complete scope registry.
- [Recovered Original Scope Registry](docs/ORIGINAL_SCOPE_REGISTRY.md) — original creature names, soul systems, spells, War Table, Graveworks, rituals and Grimoire families.
- [Accepted Design Decisions](docs/DESIGN_DECISIONS.md) — user-approved decisions.
- [Undead Evolution](docs/UNDEAD_EVOLUTION.md) — ranks, Champion selection, Legendary branches and mutations.
- [Undead Tiers](docs/UNDEAD_TIERS.md) — species classification separate from rank.
- [Creature Art Direction](docs/CREATURE_ART_DIRECTION.md) — maximum practical high-fantasy modelling standard.
- [Undead Roster](docs/UNDEAD_ROSTER.md) — 10-creature initial-release target and approved name changes.
- [File and Build Policy](docs/FILE_AND_BUILD_POLICY.md) — source versus generated packages.

- [Abyssal Legion Colour Standard](docs/COLOUR_STANDARD.md) — world aesthetic, species palette separation and Soul Lineage magic colours.
- [Species Palette Register](docs/SPECIES_PALETTES.md) — independent palettes for each undead species and current design status.

## Development target
- User-reported game build: Minecraft Bedrock `1.26.70.3`
- Official changelog line: `26.70`
- Platform: Android for in-game testing
- Stable Script API dependency: `@minecraft/server` `2.12.0`
- Manifest minimum engine version: `[1, 26, 70]`

The Script API module version is separate from the Minecraft game version.

## Repository structure
- `Behavior_Pack/` — editable gameplay logic and Behavior Pack source.
- `Resource_Pack/` — editable geometry, textures, animations and Resource Pack source.
- `docs/` — permanent design archive, decisions, specifications, architecture, roadmap and testing.
- `scripts/` — validation and packaging helpers.
- `.github/workflows/` — automated CI and reproducible build workflows.
- GitHub Actions artifacts — downloadable test-build ZIPs.
- GitHub Releases — versioned distributable `.mcaddon` packages when release criteria are met.

## Current limitations
The manifests and script entry point establish a testable pack foundation. The current script only displays a diagnostic message when a player first joins. No Gravebound gameplay systems or final custom creature assets are implemented yet.

## Automation
GitHub Actions validates source and creates test build artifacts. CI success proves automated validation/package creation only; it is not an in-game acceptance test.

## Public repository and licensing
Making this repository public does not automatically grant others an open-source license. Choose a license deliberately before accepting outside contributions or allowing reuse.
