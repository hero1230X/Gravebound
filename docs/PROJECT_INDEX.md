# Gravebound — Project Index

This repository is the durable source of truth for Gravebound. Use this index at the start of every development session before changing design or code.

## Read first
1. [Master Design](MASTER_DESIGN.md) — project vision, full scope registry and non-negotiable rules.
2. [Design Decisions](DESIGN_DECISIONS.md) — accepted decisions and change-control history.
3. [Roadmap](ROADMAP.md) — implementation status and next milestones.
4. [Architecture](ARCHITECTURE.md) — pack boundaries and technical constraints.
5. [File and Build Policy](FILE_AND_BUILD_POLICY.md) — where source, assets, documentation and packaged builds belong.

## System specifications
- [Undead Evolution](UNDEAD_EVOLUTION.md) — ranks, Champion path selection, Legendary branches, mutations and individuality.
- [Undead Tier Classification](UNDEAD_TIERS.md) — independent species tiers, starting stats and natural potential.
- [Creature Art Direction](CREATURE_ART_DIRECTION.md) — high-fantasy modelling and animation quality bar.
- [Undead Roster](UNDEAD_ROSTER.md) — initial-release scope, approved name changes and roster status.

## Source and build locations
- `Behavior_Pack/` — authoritative gameplay and Script API source.
- `Resource_Pack/` — entity client definitions, geometry, textures, animations, render controllers, particles, sounds and localization.
- `scripts/` — validation and packaging automation.
- `.github/workflows/` — CI and reproducible build workflows.
- GitHub Actions artifacts / GitHub Releases — generated distributable ZIP and `.mcaddon` packages. These are build outputs, not editable source.

## Project record rules
- Record a decision here and in the relevant system specification when the user approves it.
- Mark proposals as proposals; never present them as approved.
- Preserve superseded decisions in the decision log with their replacement.
- Update the roadmap only when implementation status actually changes.
- Never claim a feature is implemented because its design document exists.
- At the start of a new session, read this index and the linked authoritative documents instead of relying on chat history.
