---
name: prompt-builder
description: Transform raw thoughts and scattered directions into a well-structured development prompt ready for execution
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - edit
  - write
triggers:
  - user
---

# Prompt Builder

## Purpose

Takes in raw, unstructured thoughts, ideas, and directions from the user and transforms them into a well-formatted, comprehensive development prompt. The prompt includes task classification, codebase context, success criteria, and constraints — ready to paste into any Devin session or execute immediately.

Use this skill when you have a vague idea or rough direction but need it structured into a clear, actionable prompt before starting work.

## Instructions

1. **Receive raw input** — The user provides scattered thoughts, a rough idea, or a direction. This input may be as short as a single sentence or as long as multiple paragraphs of stream-of-consciousness notes.

2. **Ask clarifying questions** — Before generating the prompt, ask the user clarifying questions one at a time. Continue asking until you have enough context to produce a high-quality prompt. Prioritize these areas in order:
   - **Task type**: Is this a bug fix, new feature, refactor, test writing, deployment, documentation, or something else?
   - **Scope**: What specific files, modules, or components are involved? (If the user doesn't know, use `read`, `grep`, and `glob` to explore the codebase and suggest relevant files.)
   - **Success criteria**: What does "done" look like? How will we know the task is complete?
   - **Constraints**: Are there edge cases, risks, things to avoid, performance requirements, or compatibility concerns?
   - **Context**: Is there background information, prior decisions, or related issues/PRs that matter?

   Ask one question at a time. Wait for the user's response before asking the next. Stop when you have sufficient detail — do not force all questions if the user's answers already cover an area.

3. **Explore the codebase** — If the user's answers reference specific files, modules, or features, use `read`, `grep`, and `glob` to gather context. Identify:
   - Relevant source files and their roles
   - Existing patterns and conventions to follow
   - Test files and testing patterns
   - Configuration and dependency files that may be affected

4. **Generate the structured prompt** — Produce a well-formatted prompt using the Output Format below. The prompt should be comprehensive enough that another developer (or Devin session) could execute it without additional context.

5. **Offer to execute** — After outputting the prompt, ask the user:
   > "Would you like me to execute this prompt now, or would you prefer to copy it for use elsewhere?"
   
   If the user chooses to execute, proceed with the task as described in the generated prompt. If not, the interaction ends with the prompt delivered.

## Context

### What to look for

- The user's raw input may contain multiple ideas tangled together — separate them into distinct tasks if needed
- Look for implicit requirements the user didn't state explicitly (e.g., "add a button" implies styling, accessibility, event handling)
- Check the codebase for existing patterns that the prompt should reference
- Identify potential risks or edge cases the user may not have considered
- Look for related tests, documentation, or configuration that would need updating

### What to avoid

- Do not skip the clarifying questions phase — vague input produces vague prompts
- Do not ask more than 5 clarifying questions — respect the user's time
- Do not generate the prompt before gathering sufficient context
- Do not include irrelevant information or padding in the generated prompt
- Do not assume the task type — always confirm with the user
- Do not auto-execute without the user's explicit confirmation

## Output Format

Generate the prompt in this structure:

```
## Task Type

[Bug fix | New feature | Refactor | Test writing | Deployment | Documentation | Other]

## Objective

[One clear sentence describing what needs to be done]

## Context

[2-4 sentences of background: why this is needed, what the current state is, and any relevant history or decisions]

## Codebase Context

| File | Role |
|------|------|
| `path/to/file.ext` | **Create** / **Modify** / **Reference** — brief description of what's there or what needs to change |

## Requirements

1. [Specific, actionable requirement]
2. [Specific, actionable requirement]
3. [...]

## Success Criteria

- [ ] [Testable criterion — what must be true for this to be "done"]
- [ ] [Testable criterion]
- [ ] [Testable criterion]

## Constraints & Pitfalls

- **Constraint**: [Any technical constraint, compatibility requirement, or limitation]
- **Risk**: [Potential risk and how to mitigate it]
- **Avoid**: [Specific anti-pattern or approach to avoid]

## Suggested Approach

1. [High-level step]
2. [High-level step]
3. [High-level step]
```

## Examples

### Example 1: Vague feature request

**Input:**
```
I want users to be able to export their data, like all of it, maybe as a CSV or something. It should probably be in the settings page.
```

**Clarifying questions asked:**
1. "What specific data should be included in the export — user profile, job applications, resumes, all of the above?" → "All of it"
2. "Should the export be generated on-demand (user clicks and waits) or async (emailed when ready)?" → "On-demand is fine"
3. "Any size concerns? Could a user have thousands of records?" → "Yeah, some power users might have a lot"

**Expected output:**
```
## Task Type

New feature

## Objective

Add a data export feature that allows users to download all their data as a CSV file from the settings page.

## Context

Users currently have no way to export their data. This is needed for data portability compliance and user convenience. The export should include user profile, job applications, resumes, and cover letters. Power users may have thousands of records, so performance and memory usage need to be considered.

## Codebase Context

| File | Role |
|------|------|
| `app/settings/page.tsx` | **Modify** — Add export button to settings page |
| `app/api/export/route.ts` | **Create** — API endpoint to generate and stream CSV |
| `lib/export/csv-generator.ts` | **Create** — Utility to convert data to CSV format |
| `lib/db/queries.ts` | **Reference** — Existing queries to fetch user data |

## Requirements

1. Add an "Export My Data" button in the settings page
2. Create an API endpoint that fetches all user data (profile, applications, resumes, cover letters)
3. Generate a CSV file with all data combined
4. Stream the response to handle large datasets without memory issues
5. Show a loading state while the export is being generated
6. Handle errors gracefully with user-friendly messages

## Success Criteria

- [ ] User can click "Export My Data" in settings and receive a CSV download
- [ ] CSV includes all user data: profile, applications, resumes, cover letters
- [ ] Export works for users with 10,000+ records without timeout or crash
- [ ] Loading state is shown during export generation
- [ ] Errors are caught and displayed to the user
- [ ] Export is restricted to the authenticated user's own data

## Constraints & Pitfalls

- **Constraint**: CSV must be UTF-8 encoded with proper escaping for commas and newlines in cell values
- **Risk**: Large datasets could cause memory issues — use streaming response instead of buffering
- **Avoid**: Do not fetch all data in a single DB query — use pagination or streaming queries
- **Avoid**: Do not store the exported file on disk — stream directly to the response

## Suggested Approach

1. Create the CSV generator utility with proper escaping and streaming support
2. Create the API endpoint that streams user data through the CSV generator
3. Add the export button and loading state to the settings page
4. Test with small and large datasets
5. Add error handling and edge case coverage
```

### Example 2: Bug fix with scattered notes

**Input:**
```
The resume preview is broken sometimes. Like the formatting gets all messed up when there are special characters. I think it's in the resume builder thing. Users have been complaining.
```

**Clarifying questions asked:**
1. "Can you describe what 'messed up' looks like — is it the layout, character encoding, or something else?" → "Special characters like é and — show up as weird symbols"
2. "Is this in the live preview, the PDF export, or both?" → "Both"
3. "Do you know which resume template(s) are affected?" → "Not sure, probably all of them"

**Expected output:**
```
## Task Type

Bug fix

## Objective

Fix character encoding issues in the resume preview and PDF export where special characters (é, —, ", etc.) display as garbled symbols.

## Context

Users have reported that special characters such as accented letters (é, ü), em dashes (—), and smart quotes (" ") appear as mojibake in both the live resume preview and the PDF export. This likely indicates a UTF-8 encoding issue somewhere in the rendering pipeline. The bug affects all resume templates.

## Codebase Context

| File | Role |
|------|------|
| `components/resume/preview.tsx` | **Reference** — Live preview component |
| `lib/resume/pdf-generator.ts` | **Reference** — PDF export logic |
| `lib/resume/template-renderer.ts` | **Fix** — Likely where encoding is lost |
| `app/api/resumes/[id]/export/route.ts` | **Reference** — PDF export endpoint |

## Requirements

1. Identify where character encoding is lost in the rendering pipeline
2. Ensure all text is handled as UTF-8 throughout the preview and export flow
3. Fix the encoding issue for all resume templates
4. Verify fix with accented characters, em dashes, smart quotes, and other Unicode characters

## Success Criteria

- [ ] Special characters (é, ü, —, ", ") display correctly in live preview
- [ ] Special characters display correctly in PDF export
- [ ] Fix works across all resume templates
- [ ] No regression in existing resume rendering for ASCII-only content
- [ ] Existing resume tests still pass

## Constraints & Pitfalls

- **Constraint**: PDF library may have its own encoding handling — verify it supports UTF-8
- **Risk**: Fixing encoding in one place may reveal issues elsewhere in the pipeline
- **Avoid**: Do not strip or replace special characters — they must be preserved
- **Avoid**: Do not change the PDF library without confirming the new one handles UTF-8

## Suggested Approach

1. Reproduce the bug with a test resume containing special characters
2. Trace the data flow from database → renderer → preview/export to find where encoding breaks
3. Fix the encoding issue at the root cause
4. Test with a comprehensive set of Unicode characters
5. Run existing test suite to verify no regressions
```

## Quality Checks

Before completing, verify:

- [ ] Clarifying questions were asked and the user's answers were incorporated
- [ ] Task type is correctly classified and stated
- [ ] Codebase context includes specific file paths with accurate roles (Create/Modify/Reference/Fix)
- [ ] Success criteria are testable and specific — not vague
- [ ] Constraints and pitfalls are relevant to the specific task, not generic
- [ ] The generated prompt could be executed by someone with no prior context
- [ ] The offer to execute was presented to the user after output

## Installation

### Project-level (shared with team)

```bash
mkdir -p .devin/skills/prompt-builder
# Save this file as .devin/skills/prompt-builder/SKILL.md
```

### Global (all projects)

```bash
mkdir -p ~/.config/devin/skills/prompt-builder
# Save this file as ~/.config/devin/skills/prompt-builder/SKILL.md
```

### Windows

```bash
mkdir -p "%APPDATA%\devin\skills\prompt-builder"
# Save this file as %APPDATA%\devin\skills\prompt-builder\SKILL.md
```

## Usage

Once installed, invoke the skill by typing:

```
/prompt-builder
```

Then provide your raw thoughts, ideas, or directions. The skill will ask clarifying questions and generate a structured prompt.
