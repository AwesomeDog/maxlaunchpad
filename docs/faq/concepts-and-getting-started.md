# Concepts & Getting Started

## Q: What is MaxLaunchpad, and how is it different from a search launcher?

MaxLaunchpad is a keyboard-driven application launcher. You bind programs to keys on a virtual keyboard, summon the
window with a global hotkey, and launch with one keypress. Search-based launchers ask you to recall a name, type it,
read the results and confirm; here the binding is fixed, so the same key always opens the same app. It works best for the
20–50 programs you use every day — keep your search launcher for one-off apps and files.

For a step-by-step introduction, see the [guide](../guide/).

## Q: Which platforms are supported?

- **Windows** — Windows 10 or later.
- **macOS** — macOS 11 (Big Sur) or later on Apple Silicon. Run
  `xattr -cr /Applications/MaxLaunchpad.app` to clear the quarantine flag.
- **Linux** — Ubuntu 24.04 or equivalent (Wayland).

The same YAML configuration format is used on every platform, so a profile can be copied between machines.

## Q: What do I need to do after installing?

1. Enable **View > Drag & Drop Mode** so the window stays visible while you configure it.
2. Drag apps from Explorer, Finder or Files onto keys, or right-click a key and use **Quick Select**.
3. Right-click a number key `1`–`0` and choose **Edit** to name your tabs, for example `Dev`, `Work` or `Games`.
4. Turn off Drag & Drop Mode, press `Alt` + `` ` `` (`Option` + `` ` `` on macOS) anywhere, then press your key.

Changes are saved automatically; there is no Save button.

## Q: Is it free and open source?

Yes. MaxLaunchpad is an MIT-licensed Electron, React and TypeScript desktop app with no account, no cloud service and no
telemetry. It is a spiritual successor to the discontinued
[MaxLauncher](https://maxlauncher.sourceforge.io/), rebuilt from scratch; profiles use MaxLaunchpad's own YAML format.
