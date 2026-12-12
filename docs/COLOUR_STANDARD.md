# Gravebound — Abyssal Legion Colour Standard

**Status:** Core visual direction approved by the user on 2026-12-12. The eight lineage hue assignments below are the canonical starting swatches for production. Individual species material palettes are independent and documented separately. Hex values are sRGB design swatches, subject to small texture/render calibration without changing the lineage identity.

## 1. Accepted project-wide colour decisions

- Overall undead aesthetic: **Option 2 — The Abyssal Legion**.
- Each undead species has its **own independent material and identity palette**. Do not force every creature into one shared black-and-purple colour scheme.
- Soul-lineage magical effects use **different, consistent colours for each of the eight Soul Lineages**.
- The dark-fantasy world identity is maintained through material treatment, lighting, contrast, design language and restrained use of colour—not by making every species look alike.
- Species materials and lineage magic are separate visual layers. A creature must remain recognisable as its species when its lineage changes.
- This standard applies across the full preserved 24-archetype roster and the 10-archetype initial-release target. The final membership of those first ten remains unconfirmed in the roster record.

## 2. Shared world aesthetic: Abyssal Legion

These are world-level art-direction anchors, not mandatory colours for every species.

| Role | Name | Hex |
|---|---|---|
| Deep shadow | Blackened violet | `#17151F` |
| Secondary shadow | Deep violet charcoal | `#211C2D` |
| Cold neutral bone reference | Grey-white | `#B9B4C5` |
| Dark metal reference | Gunmetal | `#343440` |
| World textile reference | Funeral violet | `#492B70` |
| World arcane accent reference | Amethyst | `#9876C7` |

The world palette is a visual vocabulary. A species may use none, some or carefully modified versions of these materials. The Amethyst world accent is not a substitute for the Arcane Soul lineage signature.

## 3. Eight canonical Soul Lineage magical signatures

Lineage colours belong primarily to soul-energy presentation: controlled eye/core glow, ability effects, lineage particles, spell accents, ritual indicators and relevant interface markers. Each lineage has a main colour and a brighter highlight.

| Soul Lineage | Associated name | Main colour | Highlight | Hex pair |
|---|---|---|---|---|
| Raw Soul | Hollow | Spectral Cyan | Pale Soul-Cyan | `#8DDCE8` / `#C8F5F5` |
| Beast Soul | Feral | Savage Amber | Sunlit Amber | `#C3A34B` / `#F0D47A` |
| Warrior Soul | Warbound | War Ember | Heated Ember | `#E05245` / `#FF9872` |
| Arcane Soul | Arcanist | Arcane Violet | Arcane Lilac | `#A66BFF` / `#D3B4FF` |
| Ancient Soul | Elder | Elder Teal | Memory-Mist Teal | `#58BFA8` / `#A2E4CE` |
| Sovereign Soul | Sovereign | Royal Gold | Crownlight | `#E4BD68` / `#FFF0B0` |
| Void Soul | Umbral | Void Indigo | Riftlight Indigo | `#5365C9` / `#9AA8FF` |
| Refined Soul | Transmuted | Transmutation Rose | Refined Rose-Light | `#D36CA8` / `#F2B5DC` |

### Lineage FX treatment

- Use the main colour for the readable body of the effect and the highlight sparingly for the brightest core, edge or particle centre.
- Give each lineage a characteristic motion/shape language as well as a hue. Colour alone must not carry all recognition.
- Do not flood an entire model with lineage colour. Keep it concentrated in eyes, soul cavities, runes, veins, cracks, weapon channels, particles or ability effects appropriate to the species.
- Keep effects readable against both dark and light species materials and at normal Minecraft gameplay distance.
- Soul-lineage colour must not overwrite the creature's species palette.
- When an undead has no assigned lineage, do not invent a lineage glow. Use the species' approved neutral/default state.
- Where multiple lineages or mutations interact, preserve the actual mechanics' visual priority. Do not blend colours arbitrarily or imply a hybrid lineage unless the game system defines one.

## 4. Species palette architecture

Each species receives its own palette specification with:
1. Dominant body/anatomy material.
2. Secondary body material or exposed understructure.
3. Armour, shell, carapace or external protection.
4. Cloth, hide, organic trim or other soft material, where appropriate.
5. Metal, stone, bone ornament or hardware, where appropriate.
6. Shadow, midtone and highlight values for every major material.
7. A restrained identity accent that does not impersonate another Soul Lineage.
8. Neutral/no-lineage presentation.
9. Notes for lineage overlay, mutation overlay and each evolution rank.

Species palettes must be designed from the creature's anatomy, origin, battlefield role, silhouette and lore. Do not assign a generic black-metal/purple-cloth kit to every humanoid, and do not assume every undead has bone anatomy or armour.

## 5. Mutations, evolution and specialisation

- Soul Mutations are a separate visual layer from species identity and Soul Lineage. The eight established mutation names remain: Gravefire, Feral Blood, Cryptsteel, Voidglass, Sovereign Heart, Wraithsong, Soulweft and Hollow Crown.
- Do not assign definitive mutation hex colours or effects until each mutation's function and appearance are specified. Mutation visuals must not accidentally impersonate a lineage.
- Standard → Advanced → Elite → Champion → Legendary progression should develop material quality, silhouette, surface detail, construction and controlled accents. Do not make evolution a simple brightness increase or recolour.
- The two Champion doctrines must have distinguishable visual identities while retaining the underlying species palette and lineage readability.
- Legendary branches may use more elaborate materials and effects, but must remain identifiable as the same species and chosen Champion path.

## 6. Texture, rendering and readability rules

- Hex values are sRGB art-direction swatches, not guarantees of identical on-screen appearance on every device.
- Texture artists may tune local values for Minecraft lighting, atlas compression and mobile display, but must preserve the intended hue relationships and contrast.
- Distinguish bone, flesh, hide, cloth, leather, stone, forged metal, corroded metal and spectral energy through both value and surface treatment. Colour alone is insufficient.
- Use deliberate highlights and shadows that describe form. Avoid flat single-colour surfaces, random noise, excessive saturation, muddy midtones and uncontrolled glow.
- Preserve silhouette and material readability at normal gameplay distance and on Android screens.
- Provide shape, pattern, animation or particle-language cues where two colours could be difficult to distinguish.
- Emissive or particle-heavy elements must be bounded for mobile performance. Visual intensity is not permission for unbounded effects.

## 7. Interface and presentation

- Grimoire lineage markers should use the same canonical lineage colours as in-world effects.
- Species identity markers should use each species' own palette/accent, not the lineage colour.
- If species and lineage are shown together, present them as two distinct visual labels.
- The player's UI must not imply that a creature's species changed merely because its soul lineage or mutation changed.

## 8. Production and approval status

- The Abyssal Legion world direction, independent species palettes and lineage-specific magic policy are approved.
- The eight lineage colour pairs are the current canonical production swatches.
- Bone Guard is the first species palette entry and is documented as a **design draft**, not a model/texture approval.
- Other species palettes remain pending individual design.
- The exact ten members of the initial-release roster remain unresolved; see [Undead Roster](UNDEAD_ROSTER.md).
- No rejected Bone Guard geometry draft is approved for reuse. The previous Blockbench drafts were rejected by the user; start the next model from a verified blank Bedrock geometry project only after its visual design is approved.
- A written specification is not proof of a finished texture, model, in-game effect or implemented feature.
