# Grave Bastion — Equipment Separation and Repair Plan

**Status:** Active development plan. No asset in this document is approved or runtime-tested.
**Scope:** Fix the Grave Bastion first. The Dread Executioner and other undead remain on hold until this work reaches an accepted milestone.

## Locked visual direction

- Massive, broad, fully armoured defensive undead war-knight.
- Enclosed crowned great-helm; only narrow Warding Teal eye slits visible.
- Obsidian, cold gunmetal, restrained pale-bone ornament, limited antique-metal trim and deep-violet cloth.
- No exposed skeletal ribcage, thin bone limbs, exposed skull face, or skeleton-with-extra-plates silhouette.
- Mobile frontline guardian, not an immobile tower.

## Equipment direction

- Great Bulwark Shield: broad, thick, angular, layered mobile great-shield; independent asset.
- Bastion Maul: substantial forged one-handed maul with clear striking faces, socket, continuous haft, deliberate grip and pommel; independent asset.
- Equipment must not be baked into the creature body geometry as permanent body cubes.
- The creature keeps stable hand/forearm attachment bones and documented attachment transforms.
- Shield and maul are rendered/equipped as separate Bedrock item/attachable assets where the entity equipment/render pipeline supports it. Validate actual Bedrock behavior rather than assuming attachables work identically for both hand slots.

## Source discovered

The most complete hand-authored candidate currently found in the Library is:
- `Gravebound_Grave_Bastion_Champion_HandAuthored_Concept_16.geo.json`
- Geometry identifier: `geometry.gravebound.grave_bastion_champion_hand_authored`
- Bedrock geometry format 1.12.0; 512x512 atlas; 29 bones; 272 cubes.
- Current geometry has `great_bulwark` (33 cubes) parented to `bastion_left_gauntlet` and `bastion_maul` (40 cubes) parented to `bastion_right_gauntlet`.
- Its validation record describes a fully armoured blank-sheet body, enclosed great-helm, Warding Teal eye slits, broad torso, powerful limbs, obsidian/gunmetal/pale-bone/brass/violet palette.
- This is a development candidate, not a user-approved final and not Blockbench/Minecraft tested.

## Required repair sequence

1. Freeze Concept 16 as an immutable source; never overwrite it.
2. Audit the exact source geometry, texture, bone hierarchy, pivots, coordinate axes, UVs, shield and maul cube membership, and actual hand contact.
3. Create a creature-only geometry variant by removing only the shield and maul geometry from the creature file. Preserve the body, gauntlets, rig, texture and all unrelated identifiers/UV assignments unless a documented format requirement forces a change.
4. Export the Great Bulwark Shield and Bastion Maul as independent geometry/texture assets. Keep their own pivots and attachment origins; do not approximate the old hand overlap with AABB-only tests.
5. Define entity hand attachment points and item/attachable definitions. Test left/off-hand shield and right/main-hand maul separately, then together, in a real Bedrock test entity.
6. Verify the actual held pose from front, rear, both sides and three-quarter views. Confirm shield rear grip is behind the shield and held by the left gauntlet; confirm maul haft sits inside the right gauntlet and its head faces forward.
7. Add coordinated defensive idle, walk, shield guard/intercept, maul wind-up/strike/recovery animations only after the attachment pose is stable.
8. Package the resource/behavior integration and test in Minecraft Bedrock, including Android performance.

## Evidence and acceptance gates

- Structural JSON/UV checks are necessary but insufficient.
- A custom diagnostic render is not a Blockbench screenshot.
- Blockbench opening is not Minecraft runtime proof.
- Do not claim the attachable system works for both pieces until the exact test entity renders both correctly in Bedrock.
- Do not change the creature's body design as a workaround for equipment placement.
- Do not create serial cosmetic concept numbers. Each candidate must answer a diagnosed defect and pass the previous gate.
- User acceptance is required before marking the Bastion model approved.

## Out of scope until Bastion acceptance

- Dread Executioner weapon repair.
- Other undead production.
- Legendary Bastion evolution.
