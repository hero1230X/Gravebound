# Resource Pack

This pack contains client entity definitions, geometry, textures, animations, render controllers, particles, sounds and language assets.

## Current test integration

- The Standard Bone Guard preview client entity points to the extracted creature geometry.
- Its client definition enables attachables and uses a dedicated render controller.
- The sword and shield each have independent geometry and attachable definitions.
- The model exposes rightItem and leftItem anchors for Bedrock item-slot model binding.

The 256x256 atlas source exists in the project Library as Bone_Guard_Tier_I_Texture.png, but has not yet been committed to this Resource Pack. The required runtime path is textures/entity/bone_guard/tier_i.png. No substitute texture is included.
