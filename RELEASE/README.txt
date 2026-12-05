GHOST EYE 8.0 - WINDOWS x64
===========================

FILES
-----
Ghost_Eye-setup.exe  Installer for Ghost Eye, its helper tools, and bundled Python.
README.txt           Installation and first-run instructions.

INSTALL
-------
1. Extract the release ZIP to a folder you can access.
2. Run Ghost_Eye-setup.exe and follow the setup wizard.
3. Start Ghost Eye from the Start Menu. A desktop shortcut is optional.

The default install location is under your local AppData Programs folder.
The installer is per-user and does not require administrator rights to install.
Some individual system-management actions may request administrator permission.

FIRST RUN AND LICENSE
---------------------
Ghost Eye requires a valid machine-bound license. A license is not included in
this release. Follow the instructions shown by the application to request one.
After receiving a valid license, save ghost_eye_license.lic beside GHOST_EYE.exe
in the Ghost Eye installation folder, then start the application again.

FEATURE NOTES
-------------
- PDF and Word tools use the Python runtime and packages included with the app.
- Scheduled application updates use winget and require its availability.
- The Shield background monitor performs periodic read-only system audits. It is
  not antivirus software.

DATA AND UNINSTALL
------------------
Student workspace files are stored in your Documents folder. Exported reports
and logs are stored under your local AppData GhostEye folder. Uninstall removes
the application and packaged helper files; it does not remove those user files.

This package is for 64-bit Windows. Download only from a source you trust.
