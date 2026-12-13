# Dread Executioner — Champion Production Brief

**Status:** Active development. Concept 27 is the current weapon-corrected geometry candidate for Blockbench review; it is not user-approved. The first user-uploaded antlered warlord image remains the Champion reference.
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

## 4. Signature equipment — paired long-shafted bladed weapons

The Champion wields one weapon in each hand. The current working family is paired war-glaives / long-shafted bladed polearms; the final name is not locked.

Each weapon must have:
- A substantial continuous haft with a visible grip section, ferrules and credible head socket.
- A large, distinctive blade/head with a clear cutting edge and pointed or hooked profile.
- A strong silhouette at gameplay distance; neither blade may be reduced to a tiny ornament.
- A matched-pair design language with deliberate, controlled differences if desired.
- A hand position that visibly grips the haft, with enough shaft extending above and below the hand to read as a real polearm.
- Correct orientation against the verified creature-forward axis.

Both weapons must be inspected from front, back, left, right, top and three-quarter views. Their full attack arcs must be planned together so the weapons do not clip the body, cross through each other unintentionally or detach from the hands.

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
- Both weapon heads and hafts.
- Hand/forearm attack trails.
- Ground impact and finisher effects.
- Torn cloth/mantle strips.

Champion-level effects should be clearly visible but less spectacular than Legendary. Candidate presentation:
- Low-intensity idle ember pulse around eyes and chest mark.
- Brief weapon-edge glow during attack anticipation.
- Directional trails following each weapon's actual movement.
- Armour-breaking impact burst on heavy hits.
- Strong paired finisher effect.
- Restrained residual embers that fade quickly.

Required animation plan:
- Predatory idle with subtle head/antler and cloth motion.
- Heavy forward locomotion and turns.
- Weapon-ready stance.
- Alternating left/right cuts.
- Paired cross-cut.
- Heavy committed finisher with anticipation, impact and recovery.
- Hit reaction, stagger and death.
- Cloth strips follow the body motion; both weapons remain physically attached to their hands throughout every animation.

These are design and rig requirements. No animation or runtime effect is claimed implemented until authored and tested in Bedrock.

## 7. Production and acceptance gates

1. Lock silhouette and animal-head proportions against the first user reference.
2. Build the independent body and rig from a blank foundation.
3. Model both weapons as independent assets and prove their grip/orientation before assembly.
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

- The first user reference is assigned to Champion; the second, more heavily reinforced concept is assigned to Legendary.
- Earlier Concept 04–24 geometry blockouts were inspected and rejected as construction baselines; they remain unapproved and must not be substituted for this candidate.
- **Concept 25** was the first hand-authored Champion candidate. The user imported it into Blockbench and reported that both weapons looked off, with the blade heads visually separated from their shafts/hands. Concept 25 remains unchanged as a historical, unaccepted candidate.
- **Concept 26** was an intermediate weapon-rebuild study. It used continuous hafts and removed custom cube pivots, but its blade heads still read too much like crosswise axe/hammer bars rather than long bladed polearms. It is superseded for review and is not approved.
- **Concept 27 is the current candidate for Blockbench re-review.** It retains Concept 25/26's independent creature body, animal head, antlers, armour, hands, cloth, texture atlas and 35-bone rig. Only the two polearm assemblies, the two blade locator pivots, the geometry identifier and visible bounds were changed relative to Concept 26.
- Each Concept 27 polearm now has one continuous haft aligned through the palm, a grip sleeve and ferrules centred on the hand pivot, a socket overlapping the haft end, and a long primary blade whose long axis follows the haft. The tapered end overlaps the blade core; the edge and spine are layered directly onto the core. Weapon components are grouped under their matching hand-parented polearm bone and use own-centre cube rotations only; arbitrary per-cube pivots have been removed.
- Both weapons remain one per hand, with no shield and no greatsword. The left weapon is carried low/outward and the right weapon high/outward, preserving the asymmetrical ready stance.
- Concept 27 exact-candidate diagnostic previews were generated for front, rear, left/right side, three-quarter, isolated weapon assembly, and close-ups of both grips and both blade/haft joins. These are custom diagnostics, not Blockbench or Minecraft rendering.
- Structural validation passed: JSON parse, unique bone names, parent references, finite positive cube dimensions, per-face UV bounds, correct polearm-to-hand parent links, shared hand/polearm pivots, removal of custom per-cube pivots on weapon assemblies, and a scope comparison confirming that the body/hand/armour/antler/cloth bones are unchanged from Concept 26.
- Concept 27 geometry: 35 bones, 434 cubes, 512×512 RGBA texture. Geometry SHA-256: `9732adba662a82a9ff669ac8e9f96b54360a60909513d35d25fa8bb128ac320a`; texture SHA-256: `da1895d0a7f3072427ab49e5348103792296cd00392c6ce4fa50e9b606d1d9e4`; package SHA-256: `36bf7279ef1c6045d06af6f23573e00d7837b59ce4a7d05ddd7c18dddc281a4c`.
- **Still unverified:** import of this exact Concept 27 geometry in Blockbench on Android, the appearance of the weapons in Blockbench's renderer, Minecraft Bedrock rendering, animations, particle effects, hitboxes, combat behaviour and Android performance. No animation or runtime effect implementation is claimed complete.
- Concept 27 is not yet user-approved or an accepted project asset. Preserve all earlier approved Standard, Advanced and Elite models; do not promote Concept 27 until the user reviews the exact file and the required editor/runtime gates are completed.
