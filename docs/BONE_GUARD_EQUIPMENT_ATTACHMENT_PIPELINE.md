# Bone Guard equipment attachment pipeline

## Scope

This is the first extraction pass for the approved Standard Bone Guard model. The original source at `assets/models/bone_guard/tier_i.geo.json` is untouched. The Resource Pack copy is the working creature geometry, with its embedded sword and shield removed and replaced by item-slot anchor bones.

## Source and extraction

- Source commit asset: `assets/models/bone_guard/tier_i.geo.json`
- Source geometry identifier: `geometry.gravebound.bone_guard_t1`
- Original atlas dimensions: 256 × 256
- Source rig: 36 bones, 235 cubes
- Sword: 22 cubes; parent `right_hand`; pivot `[4.75,9.8,-0.2]`; rotation `[56,0,17]`
- Shield: 22 cubes; parent `left_forearm`; pivot `[-4.95,10.15,-0.55]`

## New Resource Pack geometry

`Resource_Pack/models/entity/bone_guard/tier_i.geo.json` retains the visible creature geometry and adds two non-rendering anchors:

- `rightItem`, parented to `right_hand`, at the existing sword pivot.
- `leftItem`, parented to `left_forearm`, at the existing shield pivot.

The two embedded equipment bones are removed. The working creature geometry therefore has 36 bones and 191 visible cubes. The visible body/armour geometry is unchanged from the approved source.

The standalone equipment geometries preserve the source cube definitions and UV coordinates. Cube origins and any cube pivots are translated into equipment-local space by subtracting the original equipment-bone pivot. Sword bone rotation is preserved. Both equipment geometry roots use Bedrock's item-slot binding expression:

`q.item_slot_to_bone_name(context.item_slot)`

That allows a main-hand item to bind to the entity's `rightItem` anchor and an off-hand item to bind to `leftItem`, following the documented Bedrock attachable model-binding approach.

## Attachment identifiers

- Sword item identifier reserved: `gravebound:bone_guard_standard_sword`
- Shield item identifier reserved: `gravebound:bone_guard_standard_shield`
- Shared atlas path expected by both attachables: `textures/entity/bone_guard/tier_i`

The attachable definitions and geometry files are authored, but the matching Behavior Pack item definitions and the atlas file are not yet present in the repository's runtime pack. The atlas source is the existing Library asset `Bone_Guard_Tier_I_Texture.png` (256 × 256); it must be copied to `Resource_Pack/textures/entity/bone_guard/tier_i.png` before runtime use. No placeholder texture is supplied.

## Reuse across the evolution line

Each Bone Guard descendant keeps its own body and equipment design. Its creature geometry should expose correctly positioned `rightItem` and `leftItem` anchor bones; its attachable weapon/shield assets can then be reused or replaced independently.

- Standard Bone Guard: sword + shield.
- Advanced Bone Guard: its own sword + shield designs.
- Elite Bone Guard: its own sword + shield designs.
- Dread Bastion: its champion equipment pair.
- Dread Executioner: two-handed halberd. The halberd is bound at the main hand; the offhand arm pose/animation must be authored to grip the shaft. This is a separate two-hand animation requirement, not a second sword attachment.

## Validation status

Structural checks performed on the generated JSON:
- Both equipment bones were found in the approved source.
- 22 sword cubes and 22 shield cubes were extracted; 44 equipment cubes in total.
- 191 creature cubes remain after extraction.
- The non-equipment source bones and cubes are carried over unchanged.
- Equipment UV definitions are preserved.
- All output JSON parses successfully.

Not yet tested: Blockbench import/viewport verification, Bedrock pack loading, mob equipment assignment, in-game attachment position, item-slot rendering, or combat animation. JSON validation does not establish any of those results. The Behavior Pack currently has no manifest/entity/equipment-table integration, so these files are an asset-and-attachment-definition stage, not a playable mob implementation.
