# Bone Guard — Champion Branches

**Species:** Bone Guard (Tier I)
**Evolution rank:** Champion
**Design status:** Grave Bastion — approved visual design direction. Dread Executioner — in development, not approved.
**Implementation status:** Neither Champion branch is integrated into the Resource Pack or tested in Minecraft.

This document records the two permanent Champion doctrines selected for the Bone Guard. They are distinct evolved undead identities, not cosmetic loadouts.

## Shared evolution rules

- The Bone Guard reaches Champion after Standard, Advanced and Elite.
- Champion is a major species-specific evolution and uses an independently designed creature body and rig.
- The Champion is not a skeleton with more armour. Its evolved form is a fully realised undead combatant whose body is enclosed by purpose-built armour; its former skeletal anatomy is not exposed as the primary visual identity.
- Champion doctrine is chosen permanently by the player through the Grimoire. The choice carries into its corresponding Legendary branch.
- Both paths must be previewable before the choice, including role, projected statistics, abilities, combat behaviour, strengths, weaknesses, visual identity and Legendary destination.
- The two paths must be recognisably different in silhouette, equipment, movement, combat priorities, magical language and future Legendary evolution.
- The High-Fantasy Visual Quality Standard and Model Production Protocol are mandatory.
- No geometry or rig from a rejected Champion candidate is an approved baseline.

## Path A — Grave Bastion

**Status: Approved visual design direction.**

### Identity and role

A fully evolved defensive undead war-knight: a mobile frontline guardian who protects allies and holds formation through active interception, warding and powerful counterattacks. It is not an immobile tower or passive shield wall.

### Visual identity

- Fully enclosed armour and great-helm; only the eyes are visible.
- The eye glow uses **Warding Teal**, reserved for defensive magic.
- Its silhouette is broad, imposing and proportionate, with a deep armoured torso, powerful limbs and a composed, stable stance.
- Its creature body and rig are independently designed for Champion; it is not built by adding armour to the Standard Bone Guard skeleton.
- The armour material hierarchy is dark obsidian and cold gunmetal, with restrained pale-bone ornament, limited antique-metal trim and deep-violet cloth.
- Avoid muddy brown/mustard panels, random cyan armour plates, noisy surface patterns and excessive ornament.
- Its defensive magic is strongly present but controlled: eye glow, chest ward, focused armour/shield runes, protective aura and ability effects.

### Signature equipment

**Great Bulwark Shield**
- Large, broad, thick and immediately dominant in the defensive silhouette.
- A compact/mobile great-shield rather than an excessively tall tower shield.
- Angular, reinforced, layered construction with a central defensive emblem.
- Designed as a real held shield, not fused into the body.
- The rear grip is positioned around the hand's natural holding point and the shield's balance; the left hand must visibly meet and hold that central grip.
- Front, rear, side and assembled views must be inspected.

**Bastion Maul**
- A substantial one-handed blunt counterweapon.
- It must read unmistakably as a forged warhammer/maul, with a substantial head, distinct striking faces, credible socket, continuous haft, deliberate grip and pommel where appropriate.
- The head must face the verified creature-forward direction; the right hand must visibly grasp the haft.
- It must be animated as a heavy weapon with anticipation, acceleration, impact, follow-through and recovery—not as a rigid object translated without physical weight.

### Combat and animation identity

- Exceptional durability, protection and knockback resistance.
- Strong close-range counterattacks; low-to-moderate mobility and deliberate attack cadence.
- Mobile frontline guardian, not immobile wall.
- Planned animation set: composed heavy idle, weighty locomotion, shield raise/hold, interception, defensive counter, maul wind-up/strike/recovery, hit reaction and death.
- Planned magical presentation: persistent eye glow, pulsing chest ward, restrained armour runes, guardian aura, shield-block ward, interception burst, maul impact pulse and Legion Shelter protective field.
- Animation, particle effects, emissive presentation and gameplay triggers are separate implementation tasks and must be validated in-game.

### Legendary destination

The Grave Bastion evolves into its own final defensive Legendary form. Its exact name, anatomy, abilities and spectacle remain to be designed; do not assume a provisional name is approved.

## Path B — Dread Executioner

**Status: In development. The following is the approved working direction for design exploration, not a final approved model or ability kit.**

### Identity and role

An aggressive frontline execution specialist. Unlike the Grave Bastion, it does not protect a formation by absorbing pressure; it breaks enemy lines, hunts dangerous targets and finishes weakened or heavily armoured foes. It should feel like a relentless, armoured executioner rather than a generic berserker.

### Distinct visual direction

- A separate blank-sheet Champion creature design and rig; do not reuse the Grave Bastion body, armour layout, helmet, proportions or rig.
- Fully evolved and visibly armoured. Do not return to an exposed skeleton body.
- Its silhouette should be more forward-driving and predatory than the Grave Bastion: a strong executioner's posture, deliberate asymmetry and a distinctive head/shoulder profile.
- Armour should communicate offensive purpose: reinforced striking-side protection, articulated movement zones, brutal but crafted plate shapes and clear negative spaces. It must not simply be the Bastion's armour recoloured.
- Keep the Abyssal Legion dark-fantasy material quality, but give this branch its own material hierarchy and combat magic colour treatment. Do not reuse Warding Teal as a generic glow.
- Avoid excessive spikes, random blades, oversized shoulder blocks or decoration that interferes with the silhouette and animation.

### Signature equipment direction

**Executioner's Greatsword** (working equipment direction)
- A large, heavy two-handed execution weapon with a broad, deliberate blade profile.
- It must read as a greatsword, not a short saber, slab or oversized knife.
- The blade, guard, grip and pommel must form a coherent weapon with believable balance and clear hand placement.
- Its cutting edge and point must be visibly oriented forward relative to the verified creature axis.
- Both hands must visibly grasp the handle at deliberate positions; the sword must remain clear of the body through wind-up, swing, impact and recovery.
- Weapon scale and attack arc must feel powerful but remain practical for Bedrock animation and combat.

### Combat direction

- Primary role: aggressive frontline damage and dangerous-target elimination.
- Strengths: high attack power, armour-breaking pressure, powerful finishing attacks and threat focus.
- Trade-offs: lower protection and less ally shielding than Grave Bastion; deliberate commitment and recovery windows prevent it becoming a faster, better Bastion.
- Candidate combat behaviours: prioritise high-threat or weakened enemies, close distance decisively, commit to heavy attacks, exploit openings and perform a finisher when conditions are met.
- These behaviours are design proposals; exact targeting rules, abilities, statistics and costs remain unapproved.

### Animation and magical identity

- Planned physicality: executioner's ready stance, deliberate two-handed wind-up, committed sweeping or descending strike, impact recoil, recovery, target finisher and heavy locomotion.
- The sword must move with the arms, shoulders and torso as a connected two-handed weapon. It must not remain rigidly fixed in world space or clip through the creature.
- Planned effects: restrained weapon-edge energy, attack trail, armour-breaking impact burst and finisher effect. Exact colour, particles, emissive rendering and abilities remain open for design.
- All visual effects must communicate combat timing and remain performant on Android.

### Legendary destination

A separate Legendary execution branch will evolve from Dread Executioner. Its name, final silhouette, weapon evolution, abilities and magical escalation remain open.

## Required next design work for Dread Executioner

1. Approve a distinct silhouette and anatomy direction before detailed modelling.
2. Design and inspect the two-handed Executioner's Greatsword independently.
3. Establish the branch-specific material and magic palette.
4. Define Champion abilities, passive effects, targeting and combat trade-offs.
5. Design its corresponding Legendary evolution.
6. Only then build the model, rig, texture and animation set under the production protocol.

