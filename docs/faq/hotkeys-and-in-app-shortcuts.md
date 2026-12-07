# Hotkeys & In-App Shortcuts

## Q: What is the default global hotkey, and how do I change it?

The default is `Alt` + `` ` `` (backtick) on Windows/Linux and `Option (⌥)` + `` ` `` on macOS. The same hotkey shows
and hides the window. **Settings > Hotkey Settings** lets you pick other modifiers and press-to-record a different main
key; changes apply immediately and are saved to `hotkey` in `settings.yaml`:

```yaml
hotkey:
  modifiers: [Alt]
  key: '`'
```

Modifiers are stored with unified cross-platform identifiers (`Ctrl`, `Alt`, `Shift`, `Win`), mapped to the matching
platform keys (`Control`, `Option`, `Shift`, `Command` on macOS). The hotkey is re-registered at runtime, so there is
no restart.

## Q: Why doesn't the global hotkey work on Linux / Wayland?

Wayland restricts global shortcut registration for applications. On Ubuntu 24.04 you may need to bind the hotkey
through GNOME's own keyboard-shortcut settings instead. See the GNOME
[keyboard shortcuts help](https://help.ubuntu.com/stable/ubuntu-help/keyboard-shortcuts-set.html.en).

## Q: What in-app keyboard shortcuts are available?

| Shortcut | Action |
|---|---|
| `F1`–`F10` | Launch a global shortcut (works on every tab) |
| `Q`–`P`, `A`–`;`, `Z`–`/` | Launch the shortcut on the active tab |
| `1`–`0` | Switch to tab 1–10 |
| `←` / `→` | Previous / next tab |
| Mouse scroll over the keyboard | Previous / next tab |
| `Ctrl+F` / `Cmd+F` | Search all shortcuts |
| `Esc` | Close dialog, or hide the window |
| `Alt` (tap) | Reveal the menu bar when it is hidden |

Left-clicking a key launches its program too; the keyboard is optional.
