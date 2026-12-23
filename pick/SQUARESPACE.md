# Adding the application's first step to Squarespace

Applicants enter their name and organization, pick their location, and continue to the Airtable form with those answers filled in.

**You need** the Core plan or higher (or an older Business or Commerce plan). On Basic, use the button in "If the code doesn't run" below.

## Steps

1. Open the page and click **Edit**.
2. Click **Add Block** (or **+**), then **Code**.
3. Click the pencil on the block. Leave the type on **HTML** and **Display Source** off.
4. Delete the sample text and paste one of the blocks below.
5. Make the block as wide as the page's content. Leave its height alone: it grows to fit.
6. Save, then open the page in a private window. Squarespace often hides code from people who are logged in.
7. Try it on a phone too.

### Civic Joy Fund grants

```html
<div data-start="cjf-grants" data-accent="#1E2340">
  <p><a href="https://civic-joy-fund.github.io/pathfinder/pick/?form=cjf-grants">Start your application</a></p>
</div>
<script src="https://civic-joy-fund.github.io/pathfinder/pick/start.js" async></script>
```

### Block Party Fund

```html
<div data-start="block-party" data-accent="#1E2340">
  <p><a href="https://civic-joy-fund.github.io/pathfinder/pick/?form=block-party">Start your application</a></p>
</div>
<script src="https://civic-joy-fund.github.io/pathfinder/pick/start.js" async></script>
```

The link inside shows only if the code can't run.

## Settings

Add these to the `<div>`:

| Setting | What it does |
|---|---|
| `data-map="off"` | Menus only, no map |
| `data-map="button"` | The map opens from a link. Phones always work this way |
| `data-accent="#1E2340"` | The Continue button's color |
| `data-target="_blank"` | Opens the Airtable form in a new tab |

Fonts and text color come from the Squarespace page. Changes to the menus, map or wording arrive by themselves, with nothing to paste again.

## If the code doesn't run

Add a normal Squarespace **Button** that links to the same thing on its own page. It works on every plan:

- Grants: `https://civic-joy-fund.github.io/pathfinder/pick/?form=cjf-grants`
- Block Party: `https://civic-joy-fund.github.io/pathfinder/pick/?form=block-party`

## Before you announce it

- Open each Airtable form in a private window. If it asks you to sign in, change the form's sharing so anyone with the link can fill it in.
- Send one test application, check the record, then delete it.
