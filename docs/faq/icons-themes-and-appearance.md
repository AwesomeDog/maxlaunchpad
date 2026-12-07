# Icons, Themes & Appearance

## Q: Where do the icons on keys come from?

MaxLaunchpad extracts real icons for macOS `.app` bundles and Windows UWP/Store apps, and also accepts a custom
`iconPath` on each key. Extracted icons are cached in `~/.config/MaxLaunchpad/caches/` (file-system cache expiring
after about 30 days, plus an in-memory cache), keyed by an MD5 hash of the relevant attributes. If no icon is
available, a DiceBear Initials avatar generated from the basename of `filePath` is used as fallback.

## Q: Can I point a key at a custom icon from a URL or a local image?

Yes. Set `iconPath` to an image URL or an absolute local path; it takes precedence over automatic extraction:

```yaml
- tabId: '0'
  id: W
  label: Settings
  filePath: whatever
  iconPath: https://unpkg.com/feather-icons@4.29.2/dist/icons/settings.svg

- tabId: '0'
  id: E
  label: Wallpaper
  filePath: whatever
  iconPath: C:\Windows\Web\Wallpaper\Windows\img0.jpg
```

Remote icons need network access, and there is no disk cache for them — the URL is kept in a per-session memory cache.
For an `http(s)` `filePath` with no `iconPath`, the key shows that site's favicon instead (fetched from Google's favicon
service). The [icon examples](../examples/full-featured.yaml) cover URLs, local images and Windows `shell:AppsFolder`
IDs.

## Q: How do I change the theme?

Open **Settings > Options** and pick **System**, **Light** or **Dark**. **System** follows the OS preference and
updates in real time. The choice is stored as `theme` in `settings.yaml` (`system` by default).

## Q: Can I use a custom CSS style?

Yes. Drop a `.css` file into `~/.config/MaxLaunchpad/styles/` and select it under
**Settings > Options > Custom Style**. Only the file name without the `.css` extension is stored, as `customStyle` in
`settings.yaml` (`default` refers to `default.css`). Themes are built on CSS variables such as
`--background-color`, `--text-color` and `--selected-background-color`, so overriding a handful of variables in the
light and `.dark-mode` selectors is usually enough.
