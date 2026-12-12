# Gravebound — Master Design

## Vision
A comprehensive dark-fantasy necromancy RPG add-on for Minecraft Bedrock Edition. The project must be integrated, persistent, stable, performant and usable on Android/mobile controls.

## Non-negotiable design rules
1. Preserve the established creature roster, names and archetypes. Do not invent replacements or silently remove features.
2. Individual undead must retain persistent identity and progression.
3. Systems must integrate through documented shared identifiers and APIs.
4. Do not label a feature complete until its gameplay, persistence, UI and tests are implemented.
5. Prefer stable Script APIs; experimental APIs require explicit design approval and clear world-experiment requirements.
6. No generic placeholder creature models in a claimed release.
7. Protect player/world data and provide migration and backup strategies.
8. The repository is the durable source of truth. Record approved decisions and specifications in version-controlled documents; do not rely on chat history alone.

## Established scope registry

### Necromancer and soul systems
- Seven Necromancer ranks.
- Eight soul lineages.
- Eight mutation strains.
- Four Soul Resonances.

### Undead roster and progression
- Original established roster: 24 archetypes (15 standard, 2 unique ritual summons, 3 boss-class, 4 hostile). Preserve the complete original roster; the first release targets 10 archetypes, with the exact ten-member selection still awaiting approval.
- Persistent individual identity.
- Five-rank primary evolution ladder: Standard → Advanced → Elite → Champion → Legendary.
- Independent species Tier classification, separate from individual Evolution Rank.
- Two permanent Champion doctrine paths per species, selected by the player through a mandatory Grimoire decision before Champion evolution.
- Two corresponding Legendary branches per species.
- Up to two permanent inherited Soul Mutations per individual.
- The original brief also records three evolution stages, three legacies, five instincts, four temperaments and twelve ascension doctrines. Their exact relationship to the newly specified five-rank evolution and Champion doctrine system must be reconciled in the relevant specifications before implementation; do not silently delete them.

### Legion command
- War Table.
- Four squads and generals.
- Formations, doctrines, manoeuvres and orders.
- Twenty permanent legion slots plus four temporary slots.
- Hunting parties.

### Magic and rituals
- Nine spells.
- Four independent ritual tiers.

### World and structures
- Five functional Graveworks.
- Three-wave trials.
- Three crypt architectural orders.
- Hostile encounters and exploration systems.

### Endgame
- Lichdom.
- Crown of the Undying.
- Phylactery.

### Interface
- Nine Grimoire interface families.
- Mobile-friendly navigation and controls, including individual undead profiles and mandatory Champion path previews.

## Current approved creature decisions
- Skeletal Thrall is renamed **Bone Guard**.
- Crypt Guardian is renamed **Acolyte of Death**. It is a sideline/backline support unit focused on buffing other undead and defensively supporting the player.
- Bone Guard is confirmed as an example of a **Tier I** species.
- Creature art direction is **maximum practical high-fantasy ambition** within Bedrock's technical and mobile performance limits. No vanilla reskins, generic placeholder bodies or pasted-on armour.
- Initial release roster target: 10. This does not delete the remaining original roster.

## Detail authority
The user's original Gravebound Master Development Brief remains the source of truth for exact names, behaviours, costs, progression values, creature identities and detailed requirements, except where a later user-approved decision is recorded in [Design Decisions](DESIGN_DECISIONS.md) and its relevant system specification.

## Specification index
Start with [Project Index](PROJECT_INDEX.md). Key specifications:
- [Design Decisions](DESIGN_DECISIONS.md)
- [Undead Evolution](UNDEAD_EVOLUTION.md)
- [Undead Tier Classification](UNDEAD_TIERS.md)
- [Creature Art Direction](CREATURE_ART_DIRECTION.md)
- [Undead Roster](UNDEAD_ROSTER.md)
- [File and Build Policy](FILE_AND_BUILD_POLICY.md)

Do not treat a design document as evidence that its feature has been implemented. Implementation status is tracked separately in [Roadmap](ROADMAP.md).
