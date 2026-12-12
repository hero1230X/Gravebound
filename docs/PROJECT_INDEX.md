# Gravebound — Project Index

This repository is the durable source of truth for Gravebound. Use this index at the start of every development session before changing design or code.

## Read first
1. [Master Design](MASTER_DESIGN.md) — project vision and complete scope registry.
2. [Recovered Original Scope & Name Registry](ORIGINAL_SCOPE_REGISTRY.md) — original names, counts and established systems.
3. [Design Decisions](DESIGN_DECISIONS.md) — accepted decisions and change-control history.
4. [Roadmap](ROADMAP.md) — implementation status and next milestones.
5. [Architecture](ARCHITECTURE.md) — pack boundaries and technical constraints.
6. [File and Build Policy](FILE_AND_BUILD_POLICY.md) — source, assets, documentation and packaged builds.

## System specifications
- [Undead Evolution](UNDEAD_EVOLUTION.md) — ranks, Champion path selection, Legendary branches, mutations and individuality.
- [Undead Tier Classification](UNDEAD_TIERS.md) — independent species tiers, starting stats and natural potential.
- [Creature Art Direction](CREATURE_ART_DIRECTION.md) — high-fantasy modelling and animation quality bar.
- [Undead Roster](UNDEAD_ROSTER.md) — all 24 original archetypes, initial-release scope and approved name changes.

## Visual identity specifications

- [Abyssal Legion Colour Standard](COLOUR_STANDARD.md) — accepted world aesthetic, independent species palette rules and eight canonical Soul Lineage magical colour signatures.
- [Species Palette Register](SPECIES_PALETTES.md) — per-species palette work, first Bone Guard draft and status of the preserved 24-archetype roster.

## Source and build locations
- `Behavior_Pack/` — authoritative gameplay and Script API source.
- `Resource_Pack/` — entity client definitions, geometry, textures, animations, render controllers, particles, sounds and localization.
- `scripts/` — validation and packaging automation.
- `.github/workflows/` — CI and reproducible build workflows.
- GitHub Actions artifacts / GitHub Releases — generated distributable ZIP and `.mcaddon` packages. These are build outputs, not editable source.

## Project record rules
- Record each approved decision in the decision register and relevant specification.
- Mark proposals as proposals; never present them as approved.
- Preserve superseded decisions and original names for traceability.
- Update the roadmap only when implementation status actually changes.
- Never claim a feature is implemented because its design document exists.
- At the start of a new session, read this index and the linked authoritative documents instead of relying on chat history.
