# Gravebound — Species Palette Register

**Purpose:** Define a separate material identity for every undead species while applying the Abyssal Legion world aesthetic and the eight fixed Soul Lineage magical signatures.

**Current status:** Bone Guard is the first species palette draft. All other species require individual palette design. The initial-release target is 10, but the exact ten-member selection is not yet confirmed in the repository's roster decision record. Do not guess which ten are selected.

## 1. Design rules

- Species palette = anatomy, armour, equipment, cloth, hide, stone, metal and species-specific surface identity.
- Soul Lineage = magical energy identity only, using the canonical swatches in [Abyssal Legion Colour Standard](COLOUR_STANDARD.md).
- Mutations = a separate visual overlay; do not assign mutation colours before their visual designs are specified.
- Evolution and Champion doctrine = visible design development, not simple recolouring.
- Every palette needs a neutral/no-lineage version so the species identity is defined before magical overlays are applied.
- Palette entries marked **DRAFT** are proposals for visual review, not final approved model textures.

## 2. Bone Guard — Tier I

**Original roster mapping:** Skeletal Thrall (renamed by user to Bone Guard)  
**Species Tier:** I (confirmed)  
**Role/art identity:** Armoured skeletal infantry guard. Disciplined, defensive military presence.  
**Palette status:** **DRAFT — first species palette proposal; not yet approved through an in-view model review.**

### Palette concept: Cold Ash / Obsidian Watch

Bone Guard should read as an ancient skeletal infantryman in dark, carefully maintained grave-forged armour. Its cold grey-lilac bone contrasts against deep obsidian armour, with a restrained muted violet textile identity. It must not look like the whole roster's default template.

| Material region | Role | Hex |
|---|---|---|
| Bone | Main exposed bone | `#C4BAC8` |
| Bone | Bone highlight | `#E2DCE7` |
| Bone | Bone midtone | `#A39AAE` |
| Bone | Bone shadow | `#665F70` |
| Bone | Deep joint/crevice shadow | `#3C3746` |
| Armour | Deep obsidian shadow | `#121018` |
| Armour | Main obsidian plate | `#211E29` |
| Armour | Secondary plate | `#34303F` |
| Armour | Edge bevel/highlight | `#5C5568` |
| Metal | Dark gunmetal | `#454451` |
| Metal | Worn steel | `#747181` |
| Metal | Restrained edge glint | `#A09BAE` |
| Cloth | Deep violet underside | `#2A203C` |
| Cloth | Main muted violet | `#44345E` |
| Cloth | Fold/edge highlight | `#725B8A` |
| Leather | Deep leather | `#332D37` |
| Leather | Worn leather | `#51434D` |
| Engraving | Muted pewter detail | `#8A8297` |

### Application guidance

- Keep exposed bone clearly readable against armour. The bone should not be pure white or uniformly lavender.
- Armour is the dominant dark structural material. Use bevel highlights to explain plate thickness and overlap; do not outline every edge equally.
- Violet belongs primarily to limited cloth, trim and heraldic details. It is not a permanent magical glow.
- Use leather only where straps, grips, joints or equipment attachments require it.
- Steel highlights should be narrow and material-specific; avoid a chrome appearance.
- Keep eye sockets dark in the neutral/no-lineage form. Apply a lineage's canonical magical colour only when the undead's actual soul data calls for it.
- The shield and sword may share the species' obsidian/gunmetal/pewter language but need their own material wear and construction details.
- Do not apply this palette automatically to Bone Archer, Grave Knight or any other skeletal species. Those require separate palette decisions.

### Suggested surface distribution

These are composition targets for the Standard form, not hard-coded texture coverage:
- 35–45% exposed bone and anatomical structure.
- 35–45% dark armour and protective metal.
- 8–15% cloth and leather combined.
- Remaining area for hardware, insignia, edge highlights and restrained ornament.

Tune these values to the final silhouette and armour coverage. Do not hide the skeletal anatomy under an uninterrupted wall of armour.

### Evolution treatment

- Standard: restrained Cold Ash / Obsidian Watch baseline.
- Advanced: improved plate construction, additional edge wear control and clearer heraldic details; preserve the same core hues.
- Elite: more complex armour layering and species-specific ornament; maintain exposed anatomy and the base identity.
- Champion A/B: the two still-to-be-designed doctrines must have distinct equipment/silhouette treatments, not just different cloth colours.
- Legendary A/B: the chosen branch receives a recognisable final material treatment and unique construction language while remaining visibly Bone Guard.
- Do not add Champion/Legendary ornaments or abilities to the Standard model.

### Lineage overlay examples

The following are examples of the *separate magic layer*, not changes to the Bone Guard material palette:
- Hollow: spectral cyan in soul-facing features/effects.
- Feral: savage amber in soul-facing features/effects.
- Warbound: war ember in soul-facing features/effects.
- Arcanist: arcane violet in soul-facing features/effects.
- Elder: elder teal in soul-facing features/effects.
- Sovereign: royal gold in soul-facing features/effects.
- Umbral: void indigo in soul-facing features/effects.
- Transmuted: transmutation rose in soul-facing features/effects.

The full canonical values and effect rules are in [COLOUR_STANDARD.md](COLOUR_STANDARD.md). These overlays must remain localised and must never repaint the armour or exposed bone wholesale.

## 3. Species palette status ledger

The complete original roster is preserved here so palette work cannot accidentally erase a creature. The initial-release ten are not inferred by this table.

| Original roster archetype | Current approved name | Palette status |
|---|---|---|
| Skeletal Thrall | Bone Guard | Draft created |
| Bone Archer | Bone Archer | Pending |
| Grave Knight | Grave Knight | Pending |
| Wraith | Wraith | Pending |
| Crypt Guardian | Acolyte of Death | Pending |
| Death Knight | Death Knight | Pending |
| Soul Colossus | Soul Colossus | Pending |
| Dread Cavalier | Dread Cavalier | Pending |
| Grave Lancer | Grave Lancer | Pending |
| Grave Arcanist | Grave Arcanist | Pending |
| Soulweaver | Soulweaver | Pending |
| Soul Reaver | Soul Reaver | Pending |
| Crypt Chariot | Crypt Chariot | Pending |
| Plague Hierophant | Plague Hierophant | Pending |
| Archlich | Archlich | Pending |
| Eclipse Abomination | Eclipse Abomination | Pending |
| Grave Seraph | Grave Seraph | Pending |
| Crypt King | Crypt King | Pending |
| Hollow King | Hollow King | Pending |
| Abyssal Colossus | Abyssal Colossus | Pending |
| Ashen Revenant | Ashen Revenant | Pending |
| Crypt Stalker | Crypt Stalker | Pending |
| Soul Devourer | Soul Devourer | Pending |
| Void Revenant | Void Revenant | Pending |

## 4. Per-species palette acceptance checklist

Before a palette is approved, document and review:
- [ ] Species lore, anatomy and battlefield role are consistent with the Master Design.
- [ ] Palette is visibly distinct from the other roster species.
- [ ] Base/no-lineage appearance works without magical colour.
- [ ] All major materials have shadow, midtone and highlight values.
- [ ] Soul Lineage colour remains a separate overlay.
- [ ] Mutation appearance is kept separate until its own design is approved.
- [ ] Standard-rank design does not borrow Champion/Legendary ornament.
- [ ] Front, side, rear and three-quarter views remain readable.
- [ ] Palette works at normal Minecraft gameplay distance and on Android.
- [ ] Final texture is inspected in Blockbench and later in-game before approval.

## 5. Change control

When a user-approved species palette changes:
1. Update this register.
2. Update the relevant species art/model specification.
3. Update [DESIGN_DECISIONS.md](DESIGN_DECISIONS.md) only when the change is a project-level accepted decision.
4. Record superseded values rather than silently overwriting a previously approved palette.
5. Never infer that a palette change authorises a geometry or model change.
