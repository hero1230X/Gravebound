# Gravebound

A high-fantasy dark-necromancy RPG add-on for Minecraft Bedrock Edition.

**Project status:** Verified pack foundation; the approved Bone Guard Tier I model is the first accepted creature design asset. A summon-only visual preview entity, client render setup and independent sword/shield attachable definitions are now authored on the equipment-refactor branch. Android in-game testing remains pending.

## Start here
- [Project Index](docs/PROJECT_INDEX.md) — navigation for the permanent project archive.
- [Master Design](docs/MASTER_DESIGN.md) — vision and complete scope registry.
- [Recovered Original Scope Registry](docs/ORIGINAL_SCOPE_REGISTRY.md) — original creature names, soul systems, spells, War Table, Graveworks, rituals and Grimoire families.
- [Accepted Design Decisions](docs/DESIGN_DECISIONS.md) — user-approved decisions.
- [Undead Evolution](docs/UNDEAD_EVOLUTION.md) — ranks, Champion selection, Legendary branches and mutations.
- [Undead Tiers](docs/UNDEAD_TIERS.md) — species classification separate from rank.
- [Creature Art Direction](docs/CREATURE_ART_DIRECTION.md) — maximum practical high-fantasy modelling standard.
- [High-Fantasy Visual Quality Standard](docs/HIGH_FANTASY_VISUAL_QUALITY_STANDARD.md) — premium dark-fantasy ambition, blank-sheet Champion/Legendary design, equipment, magic, animation and acceptance requirements.
- [3D Model Production & Validation Protocol](docs/MODEL_PRODUCTION_PROTOCOL.md) — mandatory modelling, orientation, inspection and validation rules.
- [Undead Roster](docs/UNDEAD_ROSTER.md) — 10-creature initial-release target and approved name changes.
- [File and Build Policy](docs/FILE_AND_BUILD_POLICY.md) — source versus generated packages.

## Development target
- User-reported game build: Minecraft Bedrock 1.26.70.3
- Official changelog line: 26.70
- Platform: Android for in-game testing
- Stable Script API dependency: @minecraft/server 2.12.0
- Manifest minimum engine version: [1, 26, 70]

The Script API module version is separate from the Minecraft game version.

## Repository structure
- Behavior_Pack/ — editable gameplay logic, entities, items, loot and equipment tables.
- Resource_Pack/ — editable client entities, geometry, textures, animations, render controllers and effects.
- assets/models/ — approved source creature geometry; the Bone Guard Tier I design is at assets/models/bone_guard/tier_i.geo.json.
- docs/ — permanent design archive, decisions, specifications, architecture, roadmap and testing.
- scripts/ — validation and packaging helpers.
- .github/workflows/ — automated CI and reproducible build workflows.
- GitHub Actions artifacts — downloadable test-build ZIPs.
- GitHub Releases — versioned distributable .mcaddon packages when release criteria are met.

## Current limitations
The preview entity is a static visual harness, not the finished summon. The production Bone Guard still needs its approved behavior, ownership, persistence, combat, animations and progression integration. The original 256x256 texture atlas is available in the project Library but is not yet committed at the Resource Pack texture path. The item/attachable pipeline has not been tested in Blockbench or in Minecraft; in-game grip, orientation, off-hand rendering and combat animation therefore remain unverified.

## Automation
GitHub Actions validates source and creates test build artifacts. CI success proves automated validation/package creation only; it is not an in-game acceptance test.

## Public repository and licensing
Making this repository public does not automatically grant others an open-source license. Choose a license deliberately before accepting outside contributions or allowing reuse.
