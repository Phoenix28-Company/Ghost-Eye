<div align="center">

<img src="WEBSITE/icons/roster-icon-512.png" alt="Ghost Eye logo" width="120">

# Ghost Eye

**A practical Windows toolkit for maintenance, diagnostics, backups, and student productivity.**

![Version](https://img.shields.io/badge/version-8.0-7c3aed?style=flat-square)
![Platform](https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?style=flat-square&logo=windows&logoColor=white)
![Architecture](https://img.shields.io/badge/arch-x64-444444?style=flat-square)
![Installer](https://img.shields.io/badge/installer-per--user-0891b2?style=flat-square)
![Licensing](https://img.shields.io/badge/licensing-offline-16a34a?style=flat-square)
![Signed](https://img.shields.io/badge/code%20signing-not%20signed-dc2626?style=flat-square)

[**Download**](#download) &nbsp;|&nbsp; [Website](https://phoenix28-company.github.io/Ghost-Eye/) &nbsp;|&nbsp; [Features](https://phoenix28-company.github.io/Ghost-Eye/#tools) &nbsp;|&nbsp; [FAQ](https://phoenix28-company.github.io/Ghost-Eye/#faq) &nbsp;|&nbsp; [Support](#support)

</div>

---

Ghost Eye brings everyday PC care and useful productivity tools together in one Windows application. It is designed for **gamers, students, freelancers, and IT technicians** who want a convenient way to review and manage common system tasks.

> [!WARNING]
> Some maintenance actions can delete files or change Windows settings. Read the prompts, back up important data, and create a restore point before making changes.

<details>
<summary><b>Table of contents</b></summary>

- [At a glance](#at-a-glance)
- [Features](#features)
- [Download](#download)
- [Install](#install)
- [Before using maintenance tools](#before-using-maintenance-tools)
- [Privacy and data](#privacy-and-data)
- [Support](#support)
- [License and redistribution](#license-and-redistribution)

</details>

## At a glance

| Modules | Primary menu actions | Advanced utilities | Student Mode tools |
| :---: | :---: | :---: | :---: |
| **17** | **20** | **31** | **17** |

## Features

| Area | What it does |
| :-- | :-- |
| ![Maintenance](https://img.shields.io/badge/-Maintenance-0891b2?style=flat-square&logo=windows&logoColor=white) | Cleanup workflows, startup management, and scheduled maintenance. |
| ![Diagnostics](https://img.shields.io/badge/-Diagnostics-7c3aed?style=flat-square&logo=speedtest&logoColor=white) | System monitoring plus hardware, disk, and system reports. |
| ![Security](https://img.shields.io/badge/-Security-dc2626?style=flat-square&logo=bitwarden&logoColor=white) | Review tools for Defender, firewall settings, USB devices, and background tasks. |
| ![Backups](https://img.shields.io/badge/-Backups-ea580c?style=flat-square&logo=backblaze&logoColor=white) | Prepare backups of common user folders and restore them when needed. |
| ![Student Mode](https://img.shields.io/badge/-Student%20Mode-16a34a?style=flat-square&logo=googleclassroom&logoColor=white) | GPA calculator, deadline calendar, Pomodoro timer, notes, budget tools, and a document vault. |
| ![Licensing](https://img.shields.io/badge/-Licensing-475569?style=flat-square&logo=keepassxc&logoColor=white) | Machine-bound license checks work offline. No internet connection is needed for ongoing verification. |

## Download

| Package | Contents | Get it |
| :-- | :-- | :-- |
| **Setup installer** (recommended) | Windows installer, 23.78 MB | [`Ghost_Eye-setup.exe`](WEBSITE/downloads/Ghost_Eye-setup.exe) |
| **Release ZIP** | Installer and `README.txt`, 23.27 MB | [`Ghost_Eye-Release.zip`](WEBSITE/downloads/Ghost_Eye-Release.zip) |

Verify your download with the [SHA-256 guide](https://phoenix28-company.github.io/Ghost-Eye/download-verification/). File sizes, hashes, and signing status are in the [release metadata](WEBSITE/downloads/release-info.json). The [installation guide](https://phoenix28-company.github.io/Ghost-Eye/installation/) covers the rest.

| Package | SHA-256 |
| :-- | :-- |
| `Ghost_Eye-setup.exe` | `4805B421B76C029CF7262686239EAC46B7C6EC5F4AFCD4FA93FB6EB56AF42A52` |
| `Ghost_Eye-Release.zip` | `977DD57DA8AB4D722B3FAB8F372B214A80C638F305EF264451B7487D37C138AA` |

> [!IMPORTANT]
> The current installer is **not digitally signed**. Windows may show an unknown-publisher or SmartScreen warning. Do not disable antivirus or dismiss a warning just to install the application. Review the [security information](https://phoenix28-company.github.io/Ghost-Eye/security/) before proceeding.

<details>
<summary><b>Download from Command Prompt</b></summary>

<br>

Each command uses Windows' built-in `curl.exe`, shows progress, and saves the file to your **Downloads** folder.

Setup installer:

```bat
curl.exe -fL "https://phoenix28-company.github.io/Ghost-Eye/downloads/Ghost_Eye-setup.exe" -o "%USERPROFILE%\Downloads\Ghost_Eye-setup.exe"
```

Release ZIP:

```bat
curl.exe -fL "https://phoenix28-company.github.io/Ghost-Eye/downloads/Ghost_Eye-Release.zip" -o "%USERPROFILE%\Downloads\Ghost_Eye-Release.zip"
```

Check the SHA-256 hash and compare it with the verification page:

```bat
certutil -hashfile "%USERPROFILE%\Downloads\Ghost_Eye-setup.exe" SHA256
```

</details>

## Install

1. Download the setup installer, or download and extract the release ZIP.
2. Run `Ghost_Eye-setup.exe` and follow the setup wizard.
3. Launch Ghost Eye from the Start Menu.
4. Follow the application's instructions to request a machine-bound license.

- The installer includes the application and its bundled Python runtime, so you do **not** need to install Python.
- Setup is per-user and does not require administrator rights. Some individual system-management actions may request elevation.

> [!NOTE]
> **A license is not included.** Ghost Eye requires a valid machine-bound license to run. Keep your license private and use only a license issued for your machine.

After receiving a license, save `ghost_eye_license.lic` beside `GHOST_EYE.exe` in the Ghost Eye installation folder (for example, `%LOCALAPPDATA%\Programs\Ghost Eye`) before starting the application again.

For release-specific details, see the [release README](RELEASE/README.txt).

## Before using maintenance tools

- [ ] Back up important files before cleanup or system changes.
- [ ] Create a Windows restore point before higher-impact maintenance.
- [ ] Review the action description and confirmation prompt before proceeding.
- [ ] Keep Windows Defender or another reputable security product enabled.

The Shield monitor is a periodic read-only audit tool, **not antivirus software**.

Related guides: [what changes](https://phoenix28-company.github.io/Ghost-Eye/what-changes/), [restore and backup](https://phoenix28-company.github.io/Ghost-Eye/restore-backup/), and the [safety disclaimer](https://phoenix28-company.github.io/Ghost-Eye/disclaimer/).

## Privacy and data

Ghost Eye stores its workspace and exports locally.

| Data | Location |
| :-- | :-- |
| Student workspace files | Your Documents folder |
| Reports and logs | Local AppData, `GhostEye` folder |

Uninstalling the application does not remove these user files. See the [privacy information](https://phoenix28-company.github.io/Ghost-Eye/privacy/) for details.

## Support

- **Product questions:** [phoenix28.tech@gmail.com](mailto:phoenix28.tech@gmail.com)
- **Security concerns:** see the [responsible disclosure guidance](https://phoenix28-company.github.io/Ghost-Eye/security/)

## License and redistribution

Review the [license and refund information](https://phoenix28-company.github.io/Ghost-Eye/license/) before use or purchase. Do not distribute private signing keys, another person's license, or materials you are not authorized to redistribute.

---

<div align="center">
  <sub>Built by Phoenix28</sub>
</div>