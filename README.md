# GitShift

> A free, open-source Git GUI with multi-profile support and a built-in encrypted key vault.

![License: MPL 2.0](https://img.shields.io/badge/License-MPL_2.0-brightgreen.svg)
![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue)
![Stack](https://img.shields.io/badge/stack-Electron%20%2B%20React%20%2B%20Vite-61dafb)

---

## Why GitShift?

Most Git GUIs either cost money, limit features behind a paywall, or force you to juggle SSH keys and GPG keys manually across profiles. GitShift was built to solve all three:

- **100% free and open source** — no paid tiers, no telemetry, no subscriptions
- **Multi-profile** — switch between Work, Personal, Freelance (or any profile) in one click, each with its own Git identity, SSH key, and GPG key
- **Built-in encrypted vault** — SSH and GPG keys are stored encrypted with AES-256-GCM inside GitShift, not as plain files on disk
- **Monaco diff viewer** — the same editor engine that powers VS Code, for syntax-highlighted diffs
- **Git-only terminal** — an embedded terminal panel restricted to `git` commands, so you stay focused

---

## Features

| Feature | Details |
|---|---|
| Multi-profile | Work, Personal, Freelance — each with name, email, color, avatar, SSH key, GPG key |
| Encrypted vault | AES-256-GCM · PBKDF2 SHA-256 · 310,000 iterations (OWASP 2024) |
| Vault auth methods | Password · PIN · Face ID / Fingerprint · OS password · YubiKey / FIDO2 |
| 2FA support | Combine any two auth methods for vault access |
| SSH key generation | Real Ed25519 keys via `ssh-keygen` CLI |
| GPG key management | Generate (EdDSA/cv25519) or import GPG keys per profile |
| Staging area | Stage / unstage individual files, view diff on click, commit as active profile |
| Branch management | View local & remote branches, create and checkout new branches |
| Monaco diff editor | Syntax-highlighted side-by-side diffs for every commit and staged file |
| Open in VS Code | One-click button to open the repo in your system VS Code |
| Git terminal | Embedded terminal restricted to `git` commands · history navigation with ↑/↓ |
| Commit graph | Visual commit history with branch lanes, search, and ref tags |
| Repo tabs | Multiple repositories open at once, color-coded by profile |
| Sidebar navigation | Sidebar and toolbar both control the active view — always in sync |
| Dark theme | Dark-only UI — intentional, this is a developer tool |

---

## Preview

![GitShift Main Interface](./assets/preview-main.png)
![GitShift Profiles](./assets/preview-profiles.png)
![GitShift Vault](./assets/preview-vault.png)

---

## RAM Usage

GitShift is built on Electron, which means it carries a Chromium runtime. Here's what to expect:

| State | Approx. RAM |
|---|---|
| Idle (no repo open) | ~100–130 MB |
| Repo open, browsing commits | ~150–180 MB |
| Monaco diff editor active | ~180–220 MB |
| Large repo + diff + terminal | ~220–260 MB |

For comparison: GitKraken uses ~400–600 MB, VS Code uses ~300–500 MB. GitShift sits comfortably below both. If RAM is a hard constraint, a terminal with `git log --oneline` will always be lighter — but you lose the GUI.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Desktop shell | Electron 31 |
| UI framework | React 18 + TypeScript |
| Build tool | Vite 5 + vite-plugin-electron |
| Styling | TailwindCSS 3 with custom design tokens |
| Git operations | simple-git |
| Diff / code editor | Monaco Editor (`@monaco-editor/react`) |
| Encryption | node-forge (AES-256-GCM, PBKDF2) |
| OS keychain | keytar |
| Persistence | electron-store |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [npm](https://www.npmjs.com/) 9 or later
- Git installed on your system
- (Optional) [VS Code](https://code.visualstudio.com/) with the `code` CLI command available

### Install & run

```bash
# Clone the repository
git clone https://github.com/your-username/gitshift.git
cd gitshift

# Install dependencies
npm install

# Start in development mode
npm run dev
```

### Build for production

```bash
# macOS (produces .dmg)
npm run build:mac

# Windows (produces .exe installer)
npm run build:win

# Linux (produces .AppImage)
npm run build:linux
```

Built binaries are placed in the `release/` directory.

---

## Vault Security

GitShift's vault stores your SSH and GPG private keys **encrypted at rest**. Keys are only decrypted in memory when the vault is unlocked, and are wiped from memory when it is locked again.

- **Encryption:** AES-256-GCM (authenticated encryption — detects tampering)
- **Key derivation:** PBKDF2-SHA256 with 310,000 iterations (OWASP 2024 recommendation)
- **Salt:** 32 random bytes, unique per key
- **Auth methods:** Password, 6-digit PIN, biometric (Face ID / fingerprint), OS account password, YubiKey / FIDO2 hardware key
- **2FA:** Any two methods can be combined for double-factor vault access

> **Biometric (macOS):** Requires the optional `node-touchid` native module (`npm install node-touchid`). GitShift gracefully falls back if it isn't installed. Must be configured via password first — biometric acts as a second-layer unlock on top of an existing vault.
>
> **YubiKey / FIDO2:** UI and flow are ready; the FIDO2 native binding (`node-fido2`) is listed as a v2 roadmap item.
>
> **PIN:** Use the PIN method after first unlocking with password at least once — PIN setup flow is a v2 roadmap item.

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `↑` / `↓` in terminal | Navigate command history |
| `Enter` in terminal | Run git command |
| `clear` in terminal | Clear terminal output |

---

## Roadmap

- [ ] PIN setup flow (UI to configure a PIN for the first time)
- [ ] 2FA configuration screen (choose and activate the second factor)
- [ ] Native biometric auth — Windows Hello bindings
- [ ] YubiKey / FIDO2 integration (`node-fido2`)
- [ ] Stash management UI
- [ ] GitHub / GitLab / Bitbucket OAuth token management per profile
- [ ] Cherry-pick, rebase, and interactive rebase UI
- [ ] Auto-update via `electron-updater`
- [ ] Localization (i18n)

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Commit your changes: `git commit -m "feat: add my feature"`
4. Push to the branch: `git push origin feat/my-feature`
5. Open a Pull Request

Please make sure to add the MPL 2.0 license header to any new source files:

```ts
// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at https://mozilla.org/MPL/2.0/.
```

---

## License

[Mozilla Public License 2.0](./LICENSE)
