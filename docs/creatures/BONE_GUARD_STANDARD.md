# Bone Guard — Standard Form Model Draft

**Asset status:** First custom geometry and texture draft; awaiting visual review.  
**Species Tier:** Tier I (approved).  
**Evolution Rank:** Standard.  
**Combat identity:** General-purpose frontline soldier; no Champion specialisation.  
**Entity identifier reserved for integration:** `gravebound:bone_guard`.

## Design intent

The Standard Bone Guard is the foundational skeletal soldier of Gravebound's legion. It is a balanced, dependable frontline combatant. It is not yet a Bulwark, Executioner or any other Champion path.

Its silhouette is intentionally distinct from a vanilla skeleton: a slightly taller and broader rib cage, articulated paired forearm bones, a shaped skull with cheek structure and jaw, a narrow pelvis, and restrained soldier equipment integrated into the body.

## Current visual draft

- Warm aged-bone anatomy with visible ribs and separate limb shafts.
- Stepped skull silhouette, recessed dark eye sockets and subdued amber eye details.
- Modest weathered-metal chest pieces, a small asymmetric shoulder kit, bracer and knee protection.
- Dark leather harness and belt, muted dark cloth waist panels.
- A straight one-handed service sword and medium kite shield are included as **provisional standard field equipment**. They do not represent a defensive Champion doctrine.
- No horns, oversized executioner weapon, magical aura, spikes, wings or doctrine-specific features.

## Important separation

- Species Tier I is a fixed species classification and starting-potential category.
- Evolution Rank is Standard → Advanced → Elite → Champion → Legendary.
- Champion doctrine is selected only when the individual reaches Champion eligibility; the player must inspect both complete previews before selecting.
- Up to two permanent inherited Soul Mutations remain separate from both Tier and Rank.

The Standard form contains no Champion doctrine and must not inherit either Champion branch's signature equipment or abilities.

## Model asset contents

- `Resource_Pack/models/entity/bone_guard.geo.json`: Bedrock geometry draft.
- `Resource_Pack/textures/entity/bone_guard.png`: 256×128 material atlas.
- `Resource_Pack/animations/bone_guard.animation.json`: initial idle and locomotion animation draft.
- `Resource_Pack/animation_controllers/bone_guard.animation_controllers.json`: idle/walk controller.
- `Resource_Pack/entity/bone_guard.entity.json`: client-side visual binding.
- `Resource_Pack/render_controllers/bone_guard.render_controllers.json`: default entity rendering.

This is a visual asset draft only. No Behavior Pack entity, combat AI, spawning, weapon mechanics, evolution logic or in-game acceptance test is included yet.

## Blockbench editing

Open Blockbench, use a Bedrock Entity project, import the Bedrock geometry from `models/entity`, then load `textures/entity/bone_guard.png` as its texture. The geometry and PNG are editable model inputs; this repository remains the canonical source.

## Review checklist

Inspect front, back, side and three-quarter views; check proportions and silhouette at gameplay distance; verify the sword and shield read as ordinary standard equipment; inspect texture sharpness; test idle and walking movement; confirm the model remains recognisably a Bone Guard without either Champion path; and test on Android.

## Known limitations

- Geometry is a first-pass blockout with custom anatomy and kit, not the final polished model.
- The texture atlas establishes material language; it is not final hand-painted per-part texturing.
- Idle and walk are initial motion tests, not the complete combat animation set.
- The entity is not summonable until a matching Behavior Pack entity definition and gameplay components are implemented.
- Bedrock runtime rendering and animation still require testing in the target game build.
