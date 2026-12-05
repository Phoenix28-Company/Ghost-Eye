<div align="center">
  <img src="WEBSITE/icons/roster-icon-512.png" alt="Ghost Eye logo" width="128">
  <h1>Ghost Eye</h1>
  <p><strong>A practical Windows toolkit for maintenance, diagnostics, backups, and student productivity.</strong></p>
  <p>
    <a href="WEBSITE/index.html">Explore the website</a> ·
    <a href="WEBSITE/index.html#features">Features</a> ·
    <a href="WEBSITE/index.html#download">Downloads</a> ·
    <a href="WEBSITE/index.html#faq">FAQ</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Version-8.0-7c3aed" alt="Version 8.0">
    <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4" alt="Windows 10 and 11">
    <img src="https://img.shields.io/badge/Architecture-x64-444444" alt="64-bit">
  </p>
</div>

---

Ghost Eye brings everyday PC care and useful productivity tools together in one Windows application. It is designed for gamers, students, freelancers, and IT technicians who want a convenient way to review and manage common system tasks.

> **Use system tools carefully.** Some maintenance actions can delete files or change Windows settings. Read the prompts, back up important data, and create a restore point before making changes.

## What’s inside

- **Maintenance:** cleanup workflows, startup management, and scheduled maintenance.
- **Diagnostics:** system monitoring and hardware, disk, and system reports.
- **Security and controls:** review tools for Defender, firewall settings, USB devices, and background tasks.
- **Backups and recovery:** prepare backups of common user folders and restore them when needed.
- **Student Mode:** tools for study planning and organization, including a GPA calculator, deadline calendar, Pomodoro timer, notes, budget tools, and a document vault.
- **Local-first licensing:** machine-bound license checks work offline; an internet connection is not required for ongoing license verification.

The version 8.0 website describes **17 modules**, **20 primary menu actions**, **31 advanced utilities**, and **17 Student Mode tools**. See the [full feature and module explorer](WEBSITE/index.html#tools) for details.

## Download

| File | Description |
|---|---|
| [Ghost Eye installer](WEBSITE/downloads/Ghost_Eye-setup.exe) | Direct Windows installer |
| [Release ZIP](WEBSITE/downloads/Ghost_Eye-Release.zip) | Release archive containing the installer and `README.txt` |
| [Release metadata](WEBSITE/downloads/release-info.json) | File sizes, SHA-256 hashes, and signing status |

**Important:** The current installer is **not digitally signed**. Windows may show an unknown-publisher or SmartScreen warning. Do not disable antivirus or dismiss a warning just to install the application. Review the [download verification guide](WEBSITE/Pages/download-verification.html) and [security information](WEBSITE/Pages/security.html) before proceeding.

## Install

1. Download the release ZIP and extract it to a folder you can access.
2. Run `Ghost_Eye-setup.exe` and follow the setup wizard.
3. Launch Ghost Eye from the Start Menu.
4. Request a license using the machine fingerprint shown by the application, then follow the instructions provided with your license.

The installer includes the application and its bundled Python runtime, so you do not need to install Python separately. Setup is per-user and does not require administrator rights; some individual system-management actions may request elevation.

**A license is not included.** Ghost Eye requires a valid machine-bound license to run. Keep your license private and use only a license issued for your machine.

For detailed instructions, see [installation and rollback](WEBSITE/Pages/installation.html) and the [release README](RELEASE/README.txt).

## Before using maintenance tools

- Back up important files before cleanup or system changes.
- Create a Windows restore point before higher-impact maintenance.
- Review the action description and confirmation prompt before proceeding.
- Keep Windows Defender or another reputable security product enabled.
- Treat the Shield monitor as a periodic read-only audit tool, **not antivirus software**.

See the [maintenance change guide](WEBSITE/Pages/what-changes.html), [restore and backup guide](WEBSITE/Pages/restore-backup.html), and [safety disclaimer](WEBSITE/Pages/disclaimer.html).

## Privacy and data

Ghost Eye stores its workspace and exports locally. Student workspace files are kept in your Documents folder; reports and logs are stored under your local AppData GhostEye folder. Uninstalling the application does not remove those user files. Review the [privacy information](WEBSITE/Pages/privacy.html) for details.

## Website

The project website is in [`WEBSITE/`](WEBSITE/), with its homepage at [`WEBSITE/index.html`](WEBSITE/index.html). A GitHub Actions workflow publishes this folder to GitHub Pages when code is pushed to the repository's default branch. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The website and this repository README are separate: the README describes the project on GitHub, while the website provides the full product pages and guides.

Before launch, choose the public Pages URL and run [`Generate-Sitemap.ps1`](WEBSITE/Generate-Sitemap.ps1) from the `WEBSITE` folder with that URL. This fills in the canonical URLs and production sitemap.

## Support

- Product questions: [phoenix28.tech@gmail.com](mailto:phoenix28.tech@gmail.com)
- Security concerns: see the [responsible disclosure guidance](WEBSITE/Pages/security.html)

## License and redistribution

Review the [license and refund information](WEBSITE/Pages/license.html) before use or purchase. Do not distribute private signing keys, another person's license, or materials you are not authorized to redistribute.

---

<div align="center">
  <sub>Ghost Eye 8.0 · Windows 10 and 11 (64-bit) · By Phoenix28</sub>
</div>
