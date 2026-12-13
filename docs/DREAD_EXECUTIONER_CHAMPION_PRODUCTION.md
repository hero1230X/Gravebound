# Dread Executioner — Champion Production Brief

**Status:** Active development. Concept 29 is the current two-handed-halberd candidate for Blockbench review; it is not user-approved. The first user-uploaded antlered warlord image remains the Champion reference.
**Species:** Bone Guard, Tier I.
**Evolution rank:** Champion.
**Branch:** Dread Executioner.
**Next evolution:** Legendary, assigned to the second, more heavily reinforced concept reference.

## 1. Design target

Create a completely new animal-headed, antler-crowned, armoured execution brute. It must feel like the creature's own evolved bestial form, not a human knight wearing a closed helmet and not a Standard Bone Guard skeleton covered in armour.

The Champion should retain the first reference's primal, scarred, predatory presence, antler crown, long enclosed animal muzzle, dark layered armour and torn hanging cloth. It should be formidable and fully armoured, but visibly less reinforced than its Legendary successor.

## 2. Non-negotiable exclusions

- No shield.
- No greatsword.
- No exposed Standard Bone Guard skull, neck, ribcage or limbs.
- No Standard/Advanced/Elite body or rig reuse.
- No Grave Bastion anatomy, armour layout or defensive visual identity.
- No closed human greathelm, featureless visor or simple faceplate.
- No weapons that appear as sticks, tiny blades, detached heads, sideways bars or props not visibly held by the hands.
- No unreviewed geometry candidate may be called approved or final.

## 3. Creature anatomy and silhouette

### Overall proportions
- Forward-driving, predatory stance with a strong centre of mass.
- Broad upper torso and shoulders, deep chest, powerful back, tapered but substantial waist.
- Thick, muscular upper arms and forearms; articulated elbows and wrists.
- Powerful thighs, sturdy lower legs and broad clawed/armoured feet.
- Brute mass and imposing presence without becoming a rectangular giant or losing mobility.
- Distinct head-to-shoulder and torso-to-waist transitions; avoid one continuous box-shaped body.

### Animal head
The enclosed head is the creature's own evolved anatomy:
- Cervid/stag-predator influence, not a human helmet.
- Clearly elongated muzzle with a defined nasal bridge, nose cap, lower jaw and cheek structure.
- Distinct brow and recessed narrow eye apertures.
- Antlers integrated into the skull/crown silhouette, with branching tines and a natural swept growth pattern.
- Eye glow and any facial magic are runtime presentation layers; do not rely on flat red pixels to make the face readable.
- Head silhouette must remain recognizable from front, profile and three-quarter views.

### Armour and cloth
- Dark forged armour in layered, overlapping plates shaped around the anatomy.
- Sculpted chest and shoulder construction, articulated forearm protection, shaped knee/shin guards and integrated foot armour.
- Flexible segmented neck protection that follows the animal head's movement.
- Restrained pale-metal edge details and antler/bone-like natural accents.
- Long, torn dark cloth panels and split rear mantle, each assigned to suitable bones for later motion.
- Deliberate asymmetry is allowed, but both sides must retain balanced combat function and weapon clearance.

## 4. Signature equipment — single two-handed execution halberd

The Champion now wields one substantial halberd with both hands on the same continuous haft. This replaces the previous paired-polearm direction for Champion; Concepts 25–28 remain preserved as historical, unaccepted candidates.

Required construction and pose:
- A long, continuous, robust haft with a visible lower butt cap, two separate grip zones, leather wrapping and deliberate ferrules.
- Both hands visibly grasp the same shaft at separate positions. The haft must pass through both palms; neither hand may merely hover beside it or be hidden behind the shaft.
- A broad forged axe blade with a clearly readable cutting edge, plus a top thrusting spike and rear hook/spike. A plain rectangular block is not an acceptable blade profile.
- A credible socket/collar physically connecting the head to the haft, with no detached or floating head pieces.
- The weapon is carried diagonally across the front of the torso in a ready guard. Its head and cutting face must face the verified creature-forward direction (model forward is -Z); it must not sit behind the torso or clip through the body.
- Preserve an imposing full-length weapon. Do not shorten the haft or head to make attachment easier.
- Check both hand contacts and the weapon's front/back depth placement in front, rear, side, top and three-quarter views.

The halberd is one rigid assembly on its own weapon bone. For future attacks, animate that weapon bone together with both arm chains, shoulders and torso so both hands retain their grip through the full motion.

## 5. Working material and colour exploration (not yet locked)

- Primary: near-black forged steel / obsidian iron.
- Secondary: cold gunmetal and restrained bright steel edge highlights.
- Natural accent: muted antler/bone tones.
- Cloth: deep black-violet / plum.
- Combat magic exploration: ember crimson / blood-orange, distinct from Grave Bastion's Warding Teal.
- Keep red-orange energy primarily on eyes, weapon channels, attack trails and impact bursts; do not recolour the entire armour.
- This palette is a working exploration only until reviewed against the final textured model.

## 6. Magic and animation preparation

Plan locators/attachment points during rig construction for:
- Eye apertures and antler/crown accents.
- Chest insignia or internal core.
- The halberd head, haft, both grip zones and the main shaft.
- Hand/forearm attack trails.
- Ground impact and finisher effects.
- Torn cloth/mantle strips.

Champion-level effects should be clearly visible but less spectacular than Legendary. Candidate presentation:
- Low-intensity idle ember pulse around eyes and chest mark.
- Brief halberd-edge glow during attack anticipation.
- A directional trail following the halberd's actual movement.
- Armour-breaking impact burst on heavy hits.
- A strong two-handed execution finisher effect.
- Restrained residual embers that fade quickly.

Required animation plan:
- Predatory idle with subtle head/antler and cloth motion.
- Heavy forward locomotion and turns.
- Weapon-ready stance.
- Two-handed halberd guard and ready transitions.
- Heavy overhead or diagonal cleave with anticipation, acceleration, impact, follow-through and recovery.
- A committed execution finisher with the halberd kept in both hands.
- Thrust/hook action as a later attack option, subject to combat design.
- Hit reaction, stagger and death.
- Cloth strips follow the body motion; both hands remain correctly attached to the halberd throughout every animation.

These are design and rig requirements. No animation or runtime effect is claimed implemented until authored and tested in Bedrock.

## 7. Production and acceptance gates

1. Lock silhouette and animal-head proportions against the first user reference.
2. Build the independent body and rig from a blank foundation.
3. Model the halberd independently and prove its head construction, forward orientation and two-hand grip before assembly.
4. Integrate armour and cloth with the new anatomy.
5. Create and inspect the actual texture atlas and UVs.
6. Add locators and implement the animation/effect set.
7. Validate JSON, bone hierarchy, pivots, cube dimensions, UV bounds and attachment transforms.
8. Render the exact candidate from front, back, both sides, top and three-quarter views.
9. Open the exact candidate in Blockbench and record import warnings.
10. Test in Minecraft Bedrock on Android; record rendering, animation and performance status.
11. User approves the actual candidate before it becomes an approved asset.

A custom preview is not a Blockbench import. A Blockbench import is not a Minecraft runtime test. Structural validity is not visual acceptance.

## 8. Current development record

- **Concept 29 — Two-Handed Halberd** is the current unapproved Champion review candidate. It starts from Concept 28, removes both separate polearm bones, adds one root-attached halberd assembly and repurposes the two former blade-effect locators as halberd-head and grip locators. The torso, head, antlers, cloth, non-armature geometry and 512×512 texture are preserved. The two complete shoulder-to-hand chains are repositioned inward in graduated offsets (shoulders 1.5, upper arms 3.5, forearms/hands 6.3 model units) and forward by 1.0 unit; their cube dimensions and internal geometry are unchanged.
- The left and right hands now sit at model pivots `[-1.95, 12.9, -3.72]` and `[1.85, 19.2, -3.72]`, with 7.357 units between grip centres. One continuous 25.357-unit haft passes through both grip centres. The weapon is carried diagonally across the front of the torso; its blade face points toward verified model-forward (-Z). It has a broad swept axe blade, cutting edges, top spike, rear hook, socket collars and reinforced butt cap.
- Exact transformed weapon depth is Z=-5.690 to -3.725, entirely ahead of the torso front plane Z=-3.720; the lowest point is Y=3.192 above the ground plane Y=0. The handle/hand meshes and grip sleeves overlap in 3D; both arm chains retain positive shoulder-to-upper-arm, upper-arm-to-forearm and forearm-to-hand overlap. Shaft/socket/blade/hook/butt/spike joins have explicit 3D overlap checks.
- Exact-candidate custom previews were inspected in front, rear, both side profiles, top, three-quarter, isolated-weapon and two-hand-grip views. Structural checks cover JSON, hierarchy, UV bounds, weapon assembly joins, hand contact, ground clearance, forward depth and non-equipment regression.
- Concept 29 geometry has 34 bones and 440 cubes. Geometry SHA-256: `b145cf4cbd67848523e10e70f0dc93822c2efc696898f76c9b41b2daed32570c`; texture SHA-256: `da1895d0a7f3072427ab49e5348103792296cd00392c6ce4fa50e9b606d1d9e4`; package SHA-256: `2d83ad00bfbbe7da5e054a90dd0302fe365ef7a367d9f4c2e0bf719332a95a8d`.
- **Still unverified:** Blockbench import/render of the exact Concept 29 file on Android, Minecraft rendering, two-hand attack animation, particles, hitboxes, combat and mobile performance. The custom preview is not Blockbench's renderer; Concept 29 is not user-approved.

- The first user reference is assigned to Champion; the second, more heavily reinforced concept is assigned to Legendary.
- Earlier Concept 04–24 geometry blockouts were inspected and rejected as construction baselines; they remain unapproved.
- **Concept 25** was the first hand-authored Champion candidate. The user imported it into Blockbench and reported that both weapons looked displaced and detached from their hands. It remains unchanged as a historical, failed candidate.
- **Concept 26** was an intermediate weapon-rebuild study; it was not an accepted solution.
- **Concept 27** was delivered as a weapon correction, but the user reported that it still had weapon parts displaced around the model, including near the ground. It is therefore a failed, unaccepted candidate and remains preserved unchanged.
- The Concept 27 geometry inspection showed that the polearm cubes had no shared cube pivot. In Bedrock geometry, cube origins and pivots are model-space values, and a cube with a rotation but no explicit pivot rotates around its own centre. The head, socket, edge and shaft sections therefore did not share one rigid rotation centre. The lower/negative-side weapon also had its blade segments laid out with incorrect mirrored axial origins, so the socket/core overlap was not symmetrical. The previous conversational diagnosis that the cubes simply needed to be converted from world-space into local-space was incomplete and incorrect.
- **Concept 28** was the final paired-polearm candidate and remains preserved unchanged as an unaccepted historical revision. Its body, head, antlers, armour, hands and cloth form the source for Concept 29.
- Each Concept 28 polearm remains parented to its matching hand. Its 20 cubes all use the corresponding hand's model-space pivot as a shared cube pivot, and all components use the same -35 degree Z rotation. The haft, grip, ferrules, socket, blade shoulder, blade core, narrowing section, tip, bevels and reinforcing pieces therefore rotate as one rigid assembly around the palm.
- The left blade components are now correctly mirrored into outward negative-Y intervals; the right blade components occupy outward positive-Y intervals. The left weapon is carried low/outward and the right weapon high/outward, with no shield or greatsword.
- Both shaft centre lines pass through their hand pivots. The exact rotated model-space bounds show the lowest point of the left polearm at Y=4.721; the right polearm's lowest point is Y=13.294. The ground plane is Y=0, so neither weapon reaches or intersects the ground in the candidate's rest pose.
- AABB overlap checks after applying the exact shared cube pivots confirm continuous intersection through shaft → socket → blade shoulder/core → narrowing section → terminal tip for each weapon, with positive overlap in all three axes. All 20 components of each weapon share one pivot and one rotation. Blade locators were updated to the transformed blade-tip positions.
- Concept 28 diagnostic renders were produced from the exact JSON using a renderer that applies each cube's explicit pivot and rotation. Front, rear, profile, three-quarter and isolated-weapon views were visually inspected. These are exact-candidate transform diagnostics, not Blockbench or Minecraft renders.
- Structural validation passed: JSON parse, 35 unique bones, all parent references resolve, positive finite cube sizes, per-face UV bounds within the 512×512 atlas, matching hand/polearm pivots, weapon cube shared pivots/rotations, blade locator placements, exact transformed ground clearance, overlap checks, texture decoding, and a regression comparison confirming all non-weapon creature bones/cubes are identical to Concept 27.
- Concept 28 geometry: 35 bones, 450 cubes, 512×512 RGBA texture. Geometry SHA-256: `9d25444785afcb0ce7daa4fbcd1a42009b1e5e792124435d707ae7ae21908fc8`; texture SHA-256: `da1895d0a7f3072427ab49e5348103792296cd00392c6ce4fa50e9b606d1d9e4`; package SHA-256: `36495e38793b40cde6a84ecb9b3874c45353085e3c282267379de71d15d26fc4`.
- **Still unverified:** import and visual inspection of this exact Concept 28 file in Blockbench on Android; Minecraft Bedrock rendering; hand/weapon animation; particle effects; hitboxes; combat behaviour; and Android performance. No animation or runtime effect implementation is claimed complete.
- Concept 28 is a review candidate, not an approved project asset. Preserve all earlier approved Standard, Advanced and Elite models. Do not promote Concept 28 until the user confirms the exact Blockbench result and subsequent required runtime checks are completed.
