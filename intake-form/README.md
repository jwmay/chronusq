# ChronusQ Website — Client Intake Form

A Google Apps Script that builds the design-decision intake form for Xiaosong.

## Run it

1. Go to [script.google.com](https://script.google.com) and click **New project**.
2. Delete the default contents of `Code.gs` and paste in [Code.gs](Code.gs) from this folder. Save.
3. With `buildChronusQIntakeForm` selected in the function dropdown, click **Run**.
4. Approve the authorization prompt (first run only — it needs Forms/Drive access on your account).
5. Open **Executions → the run's log**. It prints two URLs:
   - **Edit URL** — opens the form in the Forms editor for review/tweaks.
   - **Share URL** (`forms.gle/...`) — this is what you send to Xiaosong.

The form lands in the root of your Google Drive ("Chronus Quantum Website — Design Decisions").

## Before sending

- Add the header image: in the Forms editor, click the palette icon (Customize theme) →
  Header → **Choose image** → Upload → select [assets/form-header.png](assets/form-header.png)
  (1600×400). Google will suggest matching theme colors — the logo purple is `#4B2D83`.
- Skim the form in the editor — reword anything that doesn't sound like you.
- Responses are editable after submission (intentional — he can revise).
- Email collection is off and no sign-in is required, so the link works from any account.

## Form structure (15 questions, ~10 min)

| Page | Covers |
|------|--------|
| Big Picture | Primary visitor action, three-word feel, style direction |
| Look & Feel | Color scheme, logo, reference-site ratings (5 peer QC packages + Li Group site + 2020 archive of the old ChronusQ site), open reactions |
| Content & Structure | Required sections, where docs live, news commitment |
| Features & Extras | Nice-to-haves checklist |
| Logistics | Domain, content ownership after launch, launch timing, catch-all |

## Editing the questions

Everything is in `Code.gs`, grouped by section banner comments. Each question is one
chained `form.add...Item()` call — reorder, reword, or delete freely and re-run.
Re-running creates a **new** form each time; it never modifies a previously created one.
