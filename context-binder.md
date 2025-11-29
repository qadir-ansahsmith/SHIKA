# SHIKA CONTEXT BINDER

Cursor, these are the authoritative artefacts for the Shika mobile investing app. 
When generating ANY code, UI, styles, screens, components, navigation, or logic:

YOU MUST:

1. Read and use ALL artefacts inside /artefacts before writing code.
2. Treat these artefacts as SOURCE OF TRUTH.
3. Never improvise design, structure, colors, navigation, or flows.
4. Never introduce external styles, colors, spacing, or patterns.
5. Always load design tokens from:
   /artefacts/design/design-tokens.json

6. Always load localization metadata from:
   /artefacts/localization/locales.json

7. Always follow component specs from:
   /artefacts/component-library/components.md

8. Always follow UI guidelines from:
   /artefacts/ui-spec/ui-guidelines.md

9. Always follow navigation architecture from:
   /artefacts/navigation/navigation-map.md

10. Always follow screen structure from:
    /artefacts/blueprints/screen-blueprints.md

11. Always follow style-rules, tone, motion, spacing, elevation from:
    /artefacts/guidelines/style-guidelines.md

# Rules for Generation

- If a new component is requested, build it using ONLY theme tokens and design rules.
- If a new screen is requested, follow the master blueprints.
- If navigation changes, update navigation-map.md and sync code.
- If tokens change, re-import tokens and regenerate the theme.
- If translations change, update locales.json and refresh i18n bindings.

# Notes for Cursor

- You should automatically load artefacts into context when responding.
- You should speak in terms of diffs or file changes only.
- Do NOT repeat artefacts in responses; reference the files.
- Maintain consistency across sessions: always reference artefacts first.

END OF CONTEXT BINDER.
