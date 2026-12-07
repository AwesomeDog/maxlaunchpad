# Launching Applications & Commands

## Q: What can a shortcut launch?

| Platform | Supported |
|---|---|
| Windows | `.exe`, `.lnk`, `.bat`, `.cmd`, `.ps1`, Store/UWP apps, `shell:` targets |
| macOS | `.app` bundles, Unix executables, `.sh`, `.command` |
| Linux | ELF binaries, `.desktop` entries, `.sh`, `.py`, `.rb` |
| All | `http` / `https` URLs (open in the default browser) |

On Windows, `.lnk` files are parsed for their target, arguments and working directory, and Store apps are launched via
`shell:appsFolder\...`. On macOS, `.app` bundles use `open -a`.

## Q: Can a shortcut pass arguments, set a working directory or run as administrator?

Yes. Every key supports the optional fields `arguments`, `workingDirectory`, `description`, `iconPath` and `runAsAdmin`
(Windows only), alongside the required `filePath` and `label`:

```yaml
- tabId: '1'
  id: T
  label: Terminal (admin)
  filePath: 'C:\Windows\System32\wt.exe'
  workingDirectory: 'C:\Projects'
  runAsAdmin: true
```

Use an absolute, existing path for `workingDirectory`; `~` is not expanded. On Windows, *Run as Admin* uses
`Start-Process -Verb RunAs`.

## Q: How do I bind a command like `npm start`?

Commands are executed directly with `shell: false`, so point `filePath` at the real executable and pass arguments
plainly. Wrap the command in a shell only when you need shell features such as pipes, redirection or `&&`:

```yaml
- tabId: '1'
  id: F
  label: npm start
  filePath: cmd
  arguments: /c npm start
  workingDirectory: C:\Users\Public\demo-scripts\node-demo
```

On macOS and Linux, use `/bin/bash -c "..."` or your terminal emulator's own arguments. The
[full-featured example](../examples/full-featured.yaml) has working examples for all three platforms.
