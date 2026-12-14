# Advanced Bone Guard — Separate Equipment Extraction

Status: extracted locally and packaged in the combined Standard + Advanced test add-on. The approved source geometry was not edited.

## Source
- Library source: `Gravebound_Bone_Guard_Advanced_Concept_11.geo.json`
- Geometry identifier: `geometry.gravebound.bone_guard_t1_advanced`
- Source structure: 45 bones, 286 cubes.
- Source equipment bones: `sword` (22 cubes, parent `right_hand`, pivot `[4.75, 9.8, -0.2]`, rotation `[56, 0, 17]`) and `shield` (22 cubes, parent `left_forearm`, pivot `[-4.95, 10.15, -0.55]`).

## Extraction
- Body geometry: sword and shield bones removed; non-rendering `rightItem` and `leftItem` locator anchors added at the original pivots.
- Remaining visible body: 242 cubes.
- Standalone sword: 22 cubes; UVs preserved; cube origins converted to sword-bone local coordinates; original bone rotation retained.
- Standalone shield: 22 cubes; UVs preserved; cube origins converted to shield-bone local coordinates.
- All non-equipment source bone objects compare equal to the original source.
- Attachables use item-slot bone binding, matching the Standard pipeline.

## Added preview integration in the combined test package
- `gravebound:bone_guard_advanced_preview`
- `gravebound:bone_guard_advanced_sword`
- `gravebound:bone_guard_advanced_shield`

## Validation performed
- All 23 JSON files in the combined test package parse.
- Source body preservation check passes.
- Extracted sword and shield cube counts match source.
- Advanced item identifiers match their attachable identifiers.
- ZIP integrity check passes.

## Explicit limitations
- The matching Advanced atlas is not yet independently confirmed against the original Advanced source in Minecraft. The test package uses the available 256x256 Bone Guard atlas at a separate Advanced path; visual material mapping must be checked.
- No Blockbench import or Minecraft runtime test has been performed.
- The preview entity is static and summon-only. It is not the production mob AI/progression implementation.
- Runtime equip-slot assignment, grip, off-hand rendering, combat, animations and mobile performance remain unverified.
