# Dread Executioner — Champion Production Brief

**Status:** Active development brief. The user-approved primary reference remains the first uploaded antlered warlord image. This document does not approve any generated concept render or geometry candidate.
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
- An assistant-generated visual exploration has been created to investigate the no-shield, paired-polearm arrangement. It is not a replacement for the user's reference and is not approved art.
- Initial geometry blockouts were visually inspected and rejected internally because the anatomy remained too boxy, the animal face lacked sufficient sculptural clarity, and the polearm heads/grips did not yet read convincingly. These candidates are not baselines and are not deliverables.
- No Dread Executioner Champion geometry, texture, rig, animation, Resource Pack integration or Minecraft runtime test is approved at this point.
- Continue from a clean, independent anatomy design. Do not promote the rejected blockouts.
