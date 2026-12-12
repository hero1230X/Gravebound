# Gravebound — Creature Art Direction

**Status:** Direction C approved — maximum practical high-fantasy ambition within Bedrock's technical and performance limits.

## 1. Creative target

Gravebound should feel like a high-fantasy RPG creature collection that exists inside Minecraft, not a collection of vanilla mobs with necromancy skins.

The target is custom-built, polished, imposing and genuinely memorable undead. The visual ambition should evoke the craftsmanship of elaborate fantasy game creatures, including creatures with the design presence of dragons and major RPG bosses, while respecting Bedrock's actual rendering and mobile performance constraints.

## 2. Non-negotiable quality bar

- No vanilla mob reskins presented as finished custom creatures.
- No generic humanoid body reused across the roster with different helmets or weapons.
- No weak, flat or low-detail textures.
- No interchangeable silhouettes or poor proportions.
- No armour that appears pasted or floated onto the body; equipment must be designed around the anatomy and rig.
- No recycled movement that makes distinct creatures feel identical.
- No creature that lacks a clear species identity or fails to read as frightening, imposing or fantastical where its role requires it.
- No claim of finished quality based only on a static front-facing render.

## 3. Every species needs its own design

Each species must have its own:
- Silhouette and body proportions.
- Anatomy, head, limbs and locomotion design.
- Armour and equipment language, integrated with the body.
- Material and texture treatment.
- Rank-specific geometry and visual progression.
- Champion branch designs and Legendary outcomes.
- Idle, locomotion, attack, ability, hit reaction and death animations appropriate to its anatomy.

Archers remain recognisable as evolving archers; knights as knights; mages as mages; cavalry as cavalry. Species-specific evolution must not be reduced to recolouring or generic equipment swaps.

## 4. Evolution must be visible

Each rank must communicate increased development:
- Standard: foundational species identity.
- Advanced: clear refinement or reinforcement.
- Elite: substantial silhouette, anatomy or equipment progression.
- Champion: distinct doctrine-specific design.
- Legendary: unmistakable final form for that doctrine branch.

With two Champion doctrines, each species plans for seven visual states: Standard, Advanced, Elite, Champion A/B and Legendary A/B.

Mutations add compatible visual characteristics while preserving the base species identity.

## 5. Material and texture direction

Textures should communicate material differences rather than applying one generic surface everywhere. Relevant materials may include aged bone, cracked bone, preserved or decayed flesh, corroded metal, forged armour, cloth, leather, stone, spectral energy and necromantic effects.

Use intentional surface detail, controlled contrast, readable forms and coherent palettes. Detail must remain legible at normal Minecraft gameplay distance and on Android screens.

## 6. Animation and physicality

Movement must match anatomy, mass and role. A heavy guardian should not move like a nimble archer; a spectral creature should not move like a mounted knight. Attacks must have readable anticipation, action and recovery. Special abilities need distinct visual communication.

## 7. Bedrock and performance reality

Maximum ambition means maximum practical quality, not unlimited geometry or effects. Every design must be feasible in Bedrock's entity geometry, animation, render-controller, texture and particle systems and must remain performant in a real world with multiple undead active.

Use efficient geometry, sensible texture budgets, bounded particle effects and animation complexity. Validate on Android. Do not promise AAA rendering or capabilities the engine does not provide.

## 8. Creature production pipeline

1. Species identity, lore and battlefield role.
2. Silhouette exploration and proportion approval.
3. Anatomy and integrated equipment design.
4. Standard-rank model and material language.
5. Advanced and Elite visual progression.
6. Two Champion branch designs.
7. Two Legendary branch designs.
8. Species-specific animation set.
9. Mutation visual integration.
10. Bedrock implementation and in-game inspection.
11. Performance and mobile review.
12. Acceptance against the quality checklist.

Do not mass-produce the roster before one complete species establishes the approved quality benchmark.

## 9. Acceptance review

Review each creature from front, side, back, three-quarter and gameplay-distance views, both static and animated. Check silhouette, anatomy, armour integration, texture readability, animation quality, visual identity, rank progression, mutation compatibility and mobile performance.

A placeholder is a placeholder. Never describe one as final.

## 10. Colour identity system — Abyssal Legion

The accepted world direction is **Abyssal Legion**. It establishes a dark, cold, arcane visual language, but it does not prescribe one shared palette for every species.

- Every undead species has its own independently designed body, armour, textile, material and equipment palette.
- The eight Soul Lineages have distinct canonical magical signatures. These signatures belong to soul-facing visual effects (such as eyes, cores, runes, ability effects and particles), not to wholesale recolouring of the species.
- Mutations form a separate visual layer. Do not conflate mutation appearance with species material identity or Soul Lineage hue.
- Evolution and Champion doctrine must develop materials, silhouette and construction; avoid simple hue shifts or brightness-only upgrades.
- Use both colour and effect shape/motion for lineage readability. Keep effects controlled and legible at gameplay distance.

See [COLOUR_STANDARD.md](COLOUR_STANDARD.md) for exact lineage swatches, production rules and [SPECIES_PALETTES.md](SPECIES_PALETTES.md) for individual species palette status.

## 11. Bone Guard palette and rejected draft history

- Bone Guard is Tier I and is the first species palette being designed.
- Its current Cold Ash / Obsidian Watch palette in [SPECIES_PALETTES.md](SPECIES_PALETTES.md) is a **draft for review**, not a final texture approval.
- The prior generated Blockbench geometry drafts were rejected by the user. They are not accepted assets and must not be patched or used as the foundation of the new production model.
- The next Bone Guard model must begin from a verified blank Bedrock geometry project. Do not ask the user to debug an unreviewed model or treat a file opening as visual acceptance.

