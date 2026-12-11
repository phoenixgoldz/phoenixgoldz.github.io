# Original Steam artwork: storage cleanup (prepared, not applied)

**Status: waiting on the studio.** Nothing in this document has been run. The folder
`assets/images/MM_steamCapsules` (99 files, about 261 MB, as of Dec 11, 2026) is still committed on `main`, untouched.
It must not be removed until the studio has confirmed a verified backup **and** authorized the removal.

## Why it matters

- GitHub Pages publishes `main` from the repository root, and `.nojekyll` turns off Jekyll's file
  filtering, so **every committed file is publicly downloadable**, including these 239 MB of originals.
- The repository is public, so the originals are also visible on GitHub, including artwork the
  studio has not announced yet.
- The website itself never loads these files. It uses optimized WebP copies in
  `public/assets/images` (see `docs/ARTWORK.md` for which original each copy came from).
- The build never writes to or deletes this folder (`preserved` in `scripts/build.mjs`).

Removing the folder from `main` is the only way to stop GitHub Pages serving it, because switching
Pages to a different deployment method is outside what was approved.

## Step 1: back up and verify (the studio)

1. Copy the folder somewhere outside the repository (an external drive or cloud storage).
2. In PowerShell, from the repository folder, check the copy against the committed originals:

   ```powershell
   powershell -ExecutionPolicy Bypass -File docs\verify-originals-backup.ps1 -Backup "D:\Backups\MM_steamCapsules"
   ```

   It reads `docs/MM_steamCapsules.sha256` (SHA-256 of all 99 files) and prints
   `The backup is complete and identical to the committed originals.` only if every file matches.
   The script only reads files.

## Step 2: stop tracking the folder (only after written authorization)

Run these in the repository on the branch that will be merged. `--cached` removes the files from
Git's next commit **but leaves them on your computer**:

```bash
git rm -r --cached "assets/images/MM_steamCapsules"
printf '\n# Original Steam artwork: kept locally and in backups, never published\nassets/images/MM_steamCapsules/\n' >> .gitignore
git commit -m "Stop publishing the original Steam artwork folder (backed up and verified)"
```

Important:

- Don't create the removal as a ready-made commit and then check it out or merge it elsewhere first:
  checking out a commit that deletes tracked files makes Git delete the local copies too. The
  `--cached` commands above avoid that.
- **Git history keeps every file.** Anyone can still fetch them from earlier commits. Removing them
  from history would mean rewriting history and force-pushing, which has not been authorized and
  is not recommended for this repository.
- After the commit reaches `main`, GitHub Pages stops serving the folder within a few minutes.

## What stays

Nothing on the website depends on the folder. Keep the originals (including the logos with
transparency) in the backup and in your local folder; when new artwork is needed, export an
optimized copy into `public/assets/images` and run `npm run art`.
