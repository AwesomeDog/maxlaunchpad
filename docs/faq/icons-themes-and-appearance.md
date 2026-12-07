# Icons, Themes & Appearance

## Q: Where do the icons on keys come from?

MaxLaunchpad extracts real icons for macOS `.app` bundles and Windows UWP/Store apps, and also accepts a custom
`iconPath` on each key. Extracted icons are cached in `~/.config/MaxLaunchpad/caches/` (file-system cache expiring
after about 30 days, plus an in-memory cache), keyed by an MD5 hash of the relevant attributes. If no icon is
available, a DiceBear Initials avatar generated from the basename of `filePath` is used as fallback.

## Q: How do I change the theme?

Open **Settings > Options** and pick **System**, **Light** or **Dark**. **System** follows the OS preference and
updates in real time. The choice is stored as `theme` in `settings.yaml` (`system` by default).

## Q: Can I use a custom CSS style?

Yes. Drop a `.css` file into `~/.config/MaxLaunchpad/styles/` and select it under
**Settings > Options > Custom Style**. Only the file name without the `.css` extension is stored, as `customStyle` in
`settings.yaml` (`default` refers to `default.css`). Themes are built on CSS variables such as
`--background-color`, `--text-color` and `--selected-background-color`, so overriding a handful of variables in the
light and `.dark-mode` selectors is usually enough.
