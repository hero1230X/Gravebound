# Behavior Pack

This pack contains server-side entities, custom items, loot/equipment tables and Script API gameplay systems.

## Current test integration

- items/bone_guard_standard_sword.json and items/bone_guard_standard_shield.json register the independent Standard Bone Guard equipment items.
- entities/bone_guard_standard_preview.json defines a summon-only, static visual test entity.
- loot_tables/entities/bone_guard_standard_equipment.json supplies both equipment items through the entity equipment table.
- The preview entity deliberately has no combat AI, ownership, squad logic or final summon behavior. It is an integration harness, not the final Bone Guard implementation.

Summon it in a test world with:

    /summon gravebound:bone_guard_standard_preview

The pack manifest and stable Script API dependency are present. The current scripts/main.js remains a foundation diagnostic only; gameplay systems are not yet implemented.
