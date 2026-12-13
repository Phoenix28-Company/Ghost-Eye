<div align="center">
  <img src="WEBSITE/icons/roster-icon-512.png" alt="Ghost Eye logo" width="128">
  <h1>Ghost Eye</h1>
  <p><strong>A practical Windows toolkit for maintenance, diagnostics, backups, and student productivity.</strong></p>
  <p align="center">
    <a href="https://phoenix28-company.github.io/Ghost-Eye/">
      <img src="https://img.shields.io/badge/Website-Explore-0f172a?style=for-the-badge&logo=githubpages&logoColor=white" alt="Explore the Ghost Eye website">
    </a>
    <a href="https://phoenix28-company.github.io/Ghost-Eye/#tools">
      <img src="https://img.shields.io/badge/Features-Explore-7c3aed?style=for-the-badge" alt="Explore Ghost Eye features">
    </a>
    <a href="#download">
      <img src="https://img.shields.io/badge/Downloads-Get%20Ghost%20Eye-0891b2?style=for-the-badge&logo=windows&logoColor=white" alt="Jump to Ghost Eye downloads">
    </a>
    <a href="https://phoenix28-company.github.io/Ghost-Eye/#faq">
      <img src="https://img.shields.io/badge/FAQ-Read-475569?style=for-the-badge" alt="Read the Ghost Eye FAQ">
    </a>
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

Ghost Eye 8.0 includes **17 modules**, **20 primary menu actions**, **31 advanced utilities**, and **17 Student Mode tools**. Browse the [feature and module explorer](https://phoenix28-company.github.io/Ghost-Eye/#tools).

## Download

<p align="center">
  <a href="WEBSITE/downloads/Ghost_Eye-setup.exe">
    <img src="https://img.shields.io/badge/Windows%20Installer-Download-0891b2?style=for-the-badge&logo=windows&logoColor=white" alt="Download the Windows installer">
  </a>
  <a href="WEBSITE/downloads/Ghost_Eye-Release.zip">
    <img src="https://img.shields.io/badge/Release%20ZIP-Download-7c3aed?style=for-the-badge" alt="Download the release ZIP">
  </a>
</p>

<p align="center">
  <a href="https://phoenix28-company.github.io/Ghost-Eye/download-verification/">
    <img src="https://img.shields.io/badge/Verify%20Download-SHA--256-334155?style=for-the-badge" alt="Read the download verification guide">
  </a>
  <a href="https://phoenix28-company.github.io/Ghost-Eye/installation/">
    <img src="https://img.shields.io/badge/Installation-Guide-334155?style=for-the-badge" alt="Read the installation guide">
  </a>
</p>

- **Setup installer:** direct Windows installer.
- **Release ZIP:** contains the installer and `README.txt`.
- **Release metadata:** [file sizes, SHA-256 hashes, and signing status](WEBSITE/downloads/release-info.json).

### Download from Command Prompt

<blockquote>
<strong>Quick download</strong><br>
Open Command Prompt, expand one option below, then use the code block's copy button and paste the command into the terminal.
</blockquote>

<details>
<summary><strong>Recommended: Setup installer</strong> — download the Windows installer</summary>

<br>

```bat
curl.exe -fL "https://phoenix28-company.github.io/Ghost-Eye/downloads/Ghost_Eye-setup.exe" -o "%USERPROFILE%\Downloads\Ghost_Eye-setup.exe"
```

</details>

<details>
<summary><strong>Release ZIP</strong> — includes the installer and <code>README.txt</code></summary>

<br>

```bat
curl.exe -fL "https://phoenix28-company.github.io/Ghost-Eye/downloads/Ghost_Eye-Release.zip" -o "%USERPROFILE%\Downloads\Ghost_Eye-Release.zip"
```

</details>

Both options save to your **Downloads** folder and show download progress. They use Windows' built-in `curl.exe` (Windows 10 or 11). After downloading, verify the file using the [download verification guide](https://phoenix28-company.github.io/Ghost-Eye/download-verification/).

**Important:** The current installer is **not digitally signed**. Windows may show an unknown-publisher or SmartScreen warning. Do not disable antivirus or dismiss a warning just to install the application. Review the [download verification guide](https://phoenix28-company.github.io/Ghost-Eye/download-verification/) and [security information](https://phoenix28-company.github.io/Ghost-Eye/security/) before proceeding.

## Install

1. Download the release ZIP and extract it to a folder you can access.
2. Run `Ghost_Eye-setup.exe` and follow the setup wizard.
3. Launch Ghost Eye from the Start Menu.
4. Follow the application’s instructions to request a machine-bound license.

The installer includes the application and its bundled Python runtime, so you do not need to install Python separately. Setup is per-user and does not require administrator rights; some individual system-management actions may request elevation.

**A license is not included.** Ghost Eye requires a valid machine-bound license to run. Keep your license private and use only a license issued for your machine.

For detailed instructions, see the [installation and rollback guide](https://phoenix28-company.github.io/Ghost-Eye/installation/) and the [release README](RELEASE/README.txt).

## Before using maintenance tools

- Back up important files before cleanup or system changes.
- Create a Windows restore point before higher-impact maintenance.
- Review the action description and confirmation prompt before proceeding.
- Keep Windows Defender or another reputable security product enabled.
- Treat the Shield monitor as a periodic read-only audit tool, **not antivirus software**.

See the [maintenance change guide](https://phoenix28-company.github.io/Ghost-Eye/what-changes/), [restore and backup guide](https://phoenix28-company.github.io/Ghost-Eye/restore-backup/), and [safety disclaimer](https://phoenix28-company.github.io/Ghost-Eye/disclaimer/).

## Privacy and data

Ghost Eye stores its workspace and exports locally. Student workspace files are kept in your Documents folder; reports and logs are stored under your local AppData GhostEye folder. Uninstalling the application does not remove those user files. Review the [privacy information](https://phoenix28-company.github.io/Ghost-Eye/privacy/) for details.

## Support

- Product questions: [phoenix28.tech@gmail.com](mailto:phoenix28.tech@gmail.com)
- Security concerns: see the [responsible disclosure guidance](https://phoenix28-company.github.io/Ghost-Eye/security/)

## License and redistribution

Review the [license and refund information](https://phoenix28-company.github.io/Ghost-Eye/license/) before use or purchase. Do not distribute private signing keys, another person's license, or materials you are not authorized to redistribute.

---

<div align="center">
  <sub>Ghost Eye 8.0 · Windows 10 and 11 (64-bit) · By Phoenix28</sub>
</div>
