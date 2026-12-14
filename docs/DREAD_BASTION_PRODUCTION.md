# Dread Bastion — Approved Body & Equipment Production

**Species:** Bone Guard (Tier I)  
**Rank:** Champion — defensive branch  
**Body status:** User-approved visual baseline — Refinement 11  
**Equipment status:** Separate meshes and preview integration authored; runtime fit validation pending.

## Approved body baseline

The user's approval applies to the exact Dread Bastion Refinement 11 body. Preserve its proportions, broad imposing silhouette, 44.0475-unit height, crown/helm, Warding Teal eye channel and chest ward, obsidian/cold-gunmetal armour, bronze restraint, violet cloth and split rear cloak. Do not remodel the body while fitting equipment unless the user explicitly requests it.

- Rig: 27 original body bones; equipment-ready geometry adds two locator bones.
- Body geometry: 401 cubes.
- Atlas: 512×512.
- Geometry identifier: `geometry.gravebound.dread_bastion_base`.
- Equipment anchors: `rightItem` parented to `bastion_right_gauntlet`; `leftItem` parented to `bastion_left_gauntlet`.

## Equipment architecture and authored assets

Equipment remains independent from the creature geometry and uses Bedrock attachables/item-slot binding.

### Bastion Maul — right hand

- Item ID: `gravebound:dread_bastion_maul`.
- Geometry ID: `geometry.gravebound.dread_bastion_maul`.
- Large, one-handed war maul with a broad forged head, distinct striking faces, reinforced head bands and cheek blocks, credible continuous haft, pommel, bronze socket details, violet grip wraps and a Warding Teal ward inset.
- Materials: near-black obsidian, cold gunmetal, restrained bronze, violet grip wrap and Warding Teal focal accent.

### Great Bulwark Shield — left hand

- Item ID: `gravebound:dread_bastion_bulwark_shield`.
- Geometry ID: `geometry.gravebound.dread_bastion_bulwark_shield`.
- Broad, thick, compact/mobile angular shield with layered face plates, reinforced metal rim, side flanges, central defensive emblem, and a rear grip/strap assembly intended to meet the left palm.
- It must read as a held shield, not a body attachment or excessively tall tower shield.

## Preview integration

- Preview entity: `gravebound:dread_bastion_base_preview`.
- Summon: `/summon gravebound:dread_bastion_base_preview`.
- Equipment table assigns the maul to main hand and shield to off hand.
- Attachables use `q.item_slot_to_bone_name(context.item_slot)` and the body's `rightItem` / `leftItem` locators.

## Validation boundary

Passed offline: JSON parsing, geometry identifier matching, texture path inclusion, BP/RP manifest dependency check, and ZIP integrity. This is not a Minecraft runtime test. Still required on Android/Bedrock: pack import, content-log review, correct hand-slot assignment, visible palm-to-grip contact, maul head facing, shield front/rear orientation, scale, off-hand rendering, animation clearance, and performance. Equipment approval is not complete until those checks are reviewed.

## Source files

The complete editable source and installable preview package are archived in the project Library under `/Gravebound/Dread Bastion/Approved/Equipment_01/`. The R11 body-only source is preserved alongside the equipment-ready working geometry, standalone maul/shield geometry, attachables, custom item definitions, atlas, screenshots and combined `.mcaddon`.
