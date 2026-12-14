# Bone Guard equipment attachment pipeline

## Scope

This is the first extraction pass for the approved Standard Bone Guard model. The original source at assets/models/bone_guard/tier_i.geo.json is untouched. The Resource Pack copy is the working creature geometry, with its embedded sword and shield removed and replaced by item-slot anchor bones.

## Source and extraction

- Source geometry: assets/models/bone_guard/tier_i.geo.json
- Source geometry identifier: geometry.gravebound.bone_guard_t1
- Original atlas dimensions: 256 x 256
- Source rig: 36 bones, 235 cubes
- Sword: 22 cubes; parent right_hand; pivot [4.75,9.8,-0.2]; rotation [56,0,17]
- Shield: 22 cubes; parent left_forearm; pivot [-4.95,10.15,-0.55]

## New Resource Pack geometry

Resource_Pack/models/entity/bone_guard/tier_i.geo.json retains the visible creature geometry and adds two non-rendering anchors:

- rightItem, parented to right_hand, at the original sword pivot.
- leftItem, parented to left_forearm, at the original shield pivot.

The two embedded equipment bones are removed. Two anchor bones replace them, so the working geometry retains 36 bones and 191 visible cubes. The visible body/armour geometry is unchanged from the approved source.

The standalone equipment geometries preserve the source cube definitions and UV coordinates. Cube origins and any cube pivots are translated into equipment-local space by subtracting the original equipment-bone pivot. Sword bone rotation is preserved. Both equipment geometry roots use Bedrock's item-slot binding expression:

    q.item_slot_to_bone_name(context.item_slot)

This maps main-hand and off-hand attachables to the holder model's rightItem and leftItem anchors. The preferred model-binding approach and anchor naming are documented by Microsoft Learn: https://learn.microsoft.com/en-us/minecraft/creator/documents/attachables?view=minecraft-bedrock-stable.

## Independent equipment assets

- Sword item identifier: gravebound:bone_guard_standard_sword
- Shield item identifier: gravebound:bone_guard_standard_shield
- Each attachable description.identifier matches its Behavior Pack custom item identifier.
- Sword item definition: Behavior_Pack/items/bone_guard_standard_sword.json (minecraft:hand_equipped, max stack size 1).
- Shield item definition: Behavior_Pack/items/bone_guard_standard_shield.json (minecraft:allow_off_hand, max stack size 1).
- Both attachables reference textures/entity/bone_guard/tier_i.
- The source atlas exists in the project Library as Bone_Guard_Tier_I_Texture.png (256 x 256), but it has not yet been committed to Resource_Pack/textures/entity/bone_guard/tier_i.png.

## Preview entity integration

A static integration harness has been added:

- Behavior entity: Behavior_Pack/entities/bone_guard_standard_preview.json
- Equipment table: Behavior_Pack/loot_tables/entities/bone_guard_standard_equipment.json
- Client entity: Resource_Pack/entity/bone_guard_standard_preview.entity.json
- Render controller: Resource_Pack/render_controllers/bone_guard.render_controllers.json

In a test world, use:

    /summon gravebound:bone_guard_standard_preview

The preview entity is intentionally summon-only and has no final AI, attack behavior, ownership, command system, squad integration or progression. It is not the production Bone Guard. Its purpose is to exercise entity geometry, equipment-table handoff, client render setup and attachable rendering independently of unfinished gameplay systems.

## Reuse across the evolution line

Each Bone Guard descendant keeps its own body and equipment design. Its creature geometry should expose correctly positioned rightItem and leftItem anchor bones; its attachable equipment can then be reused or replaced independently.

- Standard Bone Guard: sword + shield.
- Advanced Bone Guard: its own sword + shield designs.
- Elite Bone Guard: its own sword + shield designs.
- Dread Bastion: its champion equipment pair.
- Dread Executioner: one two-handed halberd. The halberd binds at the main hand; the off-hand arm pose/animation must be authored to grip the shaft. This is a two-hand animation requirement, not a second sword attachment.

## Validation status

Structural checks performed on the extracted JSON:
- 22 sword cubes and 22 shield cubes were extracted; 44 equipment cubes in total.
- 191 creature cubes remain after extraction.
- The non-equipment source bones and cubes are carried over unchanged.
- Equipment UV definitions are preserved.
- All JSON files authored for this extraction parse successfully.
- The attachable identifiers match the two custom item identifiers.

Not yet tested:
- Blockbench import and viewport inspection.
- Bedrock pack loading and content-log review.
- Whether the equipment table assigns both custom items to the intended hand slots on this custom entity.
- Actual main-hand/off-hand attachable rendering, hand grip, orientation and animation in-game.
- Android world testing.

The source texture atlas has not yet been copied to the Resource Pack, so the current preview is not visually complete until that file is included. JSON validation does not establish runtime compatibility or visual correctness.
