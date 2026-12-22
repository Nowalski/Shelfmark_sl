# Changelog

## 0.3.0 — 2026-12-22

- Fixed the live connection to Firestorm 7.2.5, which ignored the way Shelfmark asked it to start its helper. Installation folders with spaces or an apostrophe now work too.
- Fixed Firestorm Mini refusing every Trash request. The Mini viewer itself is unchanged and does not need to be reinstalled.
- Shelfmark now waits for you to log in before reading the active avatar, notices when the viewer closes, and says so when a Trash request may have worked but could not be checked.
- Search now includes your private notes, which stay on your device.
- Item thumbnails are shown for Aurora Viewer snapshots. See [Aurora notes](docs/AURORA.md).
- Fixed collections and keep-safe marks being removed without asking first in the desktop app.
- Fixed searches for symbols or very long words listing the whole inventory, and accented or partly typed words finding nothing.
- Fixed the result list jumping back to the start after saving a tag or adding to a collection.
- Fixed **Keep as item photo** failing in the desktop app.
- Fixed restoring a profile when a stored profile is damaged, and old tags staying searchable after a restore.
- Shelfmark now finds caches from Firestorm's OpenSim build and imports caches from other grids, and reads a custom cache folder on macOS and Linux.
- Improved keyboard focus, shortcuts and the narrow-window layout, and updated development dependencies with known security advisories.

## 0.2.1 — 2026-11-13

- Added Aurora Viewer support: Shelfmark finds Aurora's encrypted inventory cache, reads Aurora's cache key from the system credential store (read-only), and imports the snapshot like a Firestorm one. Live actions remain Firestorm-only. See [Aurora notes](docs/AURORA.md).
- Fixed binary LLSD dates being read with the wrong byte order.
- Fixed a custom Firestorm cache location in settings.xml not being found.
- Fixed imports aborting on a repeated folder or item id, and folder links failing to match on upper-case UUIDs.
- Fixed "database is locked" errors when saving tags during other writes.
- Search now matches multi-word queries across name, folder and tags, and highlights matching folders.
- Menus close on outside click; arrow keys move through result lists; dialogs trap and restore focus.
- Improved text contrast, empty states and labels for screen readers.
- Refreshed the project page with a dark theme, larger text and an FAQ.

## 0.2.0 — 2026-10-21

- Added an optional Firestorm Mini viewer for confirmed, single-item Trash moves on Windows.
- Updated the patch for Firestorm 7.2.5 and added a workflow that builds and publishes the Windows installer.
- Kept Shelfmark’s personal-use terms separate from Firestorm’s LGPL-licensed viewer and patch.
- Expanded the install guide, privacy notes, and project page with clear platform support and current limits.


## 0.1.1 — 2026-10-15

- Clarified which features are available on Windows, macOS, and Linux.
- Expanded the user guide and added a FAQ for cache imports, review tools, privacy, and Firestorm actions.
- Updated the current project terms to personal, non-commercial use.
- Refined the in-app guide and project page so the Windows-only Trash integration is clear.

This release changes documentation and in-app guidance; it does not change inventory handling.

The earlier 0.1.0 release was published under MIT terms. Removing that release from the official repository cannot revoke rights for copies already obtained. This release and later releases use the personal-use terms in [LICENSE](LICENSE).
