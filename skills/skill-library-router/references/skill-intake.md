# Register a personal Skill

Use for a new personal Skill from any source, or when an existing Skill changes purpose.

1. Read SKILL.md and any dependency or reference that changes what it can deliver. Check whether a current Skill already owns the same action and outcome. Prefer extending an existing owner when it adds the same capability.
2. Write the local frontmatter description in your own words. In one or two short sentences state when to select it, what it produces, and a boundary if a nearby Skill could be mistaken for it. Use the user's task language where it improves discovery. Avoid copying a promotional summary, keyword lists, or promises unsupported by the procedure. Preserve domain instructions, assets, upstream attribution and licenses. Review and edit only the approved personal copy.
3. Choose its actual discipline and family. In the matching entry in routing-profile.json under skillOverrides set those fields and add an intake object with the exact final description and sha256 for the reviewed SKILL.md. Compute SHA-256 after writing the description, using Get-FileHash in PowerShell 7 or Python hashlib. Do this before promoting a new Skill to a directly visible personal directory or registering it in the library catalog.
4. Build the catalog using build-catalog.ps1. For a new name, the builder compares the summary and hash against the exact file and requires explicit classification. Verify the accepted entry can be found in its family and that the description distinguishes it from the nearest sibling. Keep separate sourced records for external material when applicable.

The gate applies to registration in this personal catalog against its existing baseline. A matching record provides traceability, while the model doing the intake is responsible for the quality of the summary. Existing entries do not need new intake records just to rebuild the index.

Use routing-profile.json for an intentional classification change. Editing a summary alone preserves an existing discipline and family. An existing linked upstream entry may use catalogDescription in its override to provide a local summary while leaving the source file alone. The catalog's optional searchDescription retains old lexical coverage for reviewed existing entries; refresh or remove it when the skill's actual purpose changes.
