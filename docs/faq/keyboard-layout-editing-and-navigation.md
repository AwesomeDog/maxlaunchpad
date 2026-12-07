# Keyboard Layout, Editing & Navigation

## Q: How is the virtual keyboard laid out?

Three zones:

- **Function keys** `F1`–`F10` — global, shared across all tabs.
- **Tab selectors** `1`–`0` — ten tabs with custom labels.
- **Letter/symbol keys** — three rows of ten keys (`Q`–`P`, `A`–`;`, `Z`–`/`), thirty per tab.

That gives 10 + 10 × 30 = 310 configurable shortcuts per profile. Keys are case-insensitive: `q` and `Q` do the same
thing.

## Q: How do I assign or edit a key?

Right-click the key and choose **Edit** to set label, `filePath`, `arguments`, `workingDirectory`, `description`, icon
and (on Windows) **Run as Admin**. **Quick Select** in the edit dialog searches installed applications and fills those
fields for you. You can also simply drag a file onto a key; dropping a Windows `.lnk` shortcut extracts its target,
arguments and working directory automatically.

Prefer editing by hand? All bindings live in plain YAML — see the [examples](../examples/).

## Q: Can I move or copy keys around?

Yes. In **View > Drag & Drop Mode**, drag a configured key onto another key: an empty target receives a move, an
occupied target swaps. Hold `Ctrl` (`Cmd` on macOS) while dropping to copy instead. Rest the dragged key on a tab number
`1`–`0` for about 0.6 seconds to switch tabs mid-drag. The context menu's **Copy** / **Cut** / **Paste** does the same
job with the mouse.

Dragging a key onto the `F1`–`F10` row makes it global; dragging a global key onto a tab key makes it tab-specific.

## Q: How do I switch tabs and find shortcuts?

Press `1`–`0` to jump to a tab, `←` / `→` or the mouse scroll wheel for the previous/next tab. `Ctrl+F` (`Cmd+F` on
macOS) opens the search box, which filters keys in real time by label, path, arguments, working directory, description
or key ID; non-matching keys and tabs are hidden. `Esc` closes a dialog or hides the window.

## Q: Can I change which tab is active when the window opens?

Yes, in **Settings > Hotkey Settings**. Choose **Active Tab on Show** = `lastUsed` (default behaviour) or a fixed tab
`1`–`0`. The value is stored as `activeTabOnShow` in `settings.yaml`.
