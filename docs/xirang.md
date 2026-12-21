# Xirang Stage Skills

Xirang's managed stage surface is skills-only.

## Surface

- `xirang-propose`
- `xirang-explore`
- `xirang-apply-change`
- `xirang-archive-change`
- `xirang-build`
- `xirang-snack`

The shared `xirang-common` skill provides the common foundation and stage selection; setup installs it alongside the stage skills.

The `xirang-archive-change` skill guides authorized delivery through `xirang archive`, which checks and applies the Semantic Delta and archives the Change in one call. Explicit abandonment preserves the Change without applying the Delta.

## Notes

Setup and update do not generate stage command files. Updates can remove explicitly listed legacy files when they identify them as Xirang-managed; user files are preserved.
