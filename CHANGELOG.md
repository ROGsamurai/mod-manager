Version 2.1.4
NEW
- EPL .json Editor shows images: product icons (SpriteName), card images (Sprite) and card backs, read from the asset bundle next to the open .json (the file with the same name, without .json, as EPL uses). Product and card set headers show their icon, the card table has an image column, sprite fields show a preview, and clicking any image shows it large. Only the open file's bundle is read, in the background and in memory only: nothing is saved to disk, and the memory is freed when another file is opened, images are hidden, or the editor is left. Hide images turns it off and is remembered

FIXED
- A mod installed or reinstalled after the launch update check now shows Update Available straight away. The check's answer was tied to the installed entries it saw at launch, so a new install had no badge until the manager was restarted or Check Now was pressed. Nexus is not asked again for this, except for a mod from a page that was not part of the first check
- Versions with a letter on the end, like Upgrades 1.0.6U, are read from the archive name. Before, the mod installed as "Upgrades 867 1.0.6U" with no version, next to the old Upgrades instead of replacing it. On the next start the manager renames it, takes the version and folds the older Upgrades entry into it

Version 2.1.3
FIXED
- EPL .json Editor: after choosing to discard unsaved changes (opening another file or scanning with unsaved edits), no box took typing until the manager was minimised and shown again. The question is now asked inside the manager with Keep editing and Discard buttons, instead of a Windows dialog that took keyboard focus away from the page
- EPL .json Editor: Discard now also clears what was typed into number boxes, so a box that was emptied goes back to its saved value

Version 2.1.2
NEW
- EPL .json Editor, a new tab in the sidebar. Scan game folder finds every Enhanced Prefab Loader .json file (inside folders ending in "_prefabloader" under BepInEx) and lists them by mod. Each file opens with plain labels and short explanations instead of raw JSON: products (prices, unlock levels, market price range, pack odds per card slot with live percentages), decorations, card sets (set prices, and every card's name, rarity, border and foil in one table) and the shop app. Fields that link entries to models, textures or other entries are read-only until "Show all fields" is opened, and are marked. Numbers are checked as you type, and Save is blocked while one is not valid
- The EPL .json Editor's card table shows each card's price range: the range the game picks its market price from, worked out with the same formulas as the EPL bundle tool from the card's rarity, border and foil and the set's price settings. It updates as you change a card or the set's prices; with random foils on it shows the normal and the foil range, and sets priced by an API mod say so. Card sets show the price settings of the strategy they use (Default or RarityDriven), picked from a list
- The card table can go to and from a spreadsheet. Copy table puts every card on the clipboard to paste into Excel, Google Sheets or LibreOffice, and Export CSV saves it as a .csv file; both use the cards' own column names and add the price range. Paste table and Import CSV load a sheet back (comma, semicolon or tab separated): rows are matched to cards by CardNumber, else Sprite, else Name; matched cards are updated, unmatched rows become new cards, and cards missing from the sheet are kept unless you choose to remove them. Values keep the file's types, and a value that is not a number, true/false, a rarity of the set or a known border is listed and not applied. Nothing is written until Save changes
- Edits made outside the manager are noticed: the EPL .json Editor keeps a baseline copy of every .json the first time it sees it, so a file overwritten in the game folder by hand (a copy from someone else, a download) shows as Edited, is ticked for Reset prices in game, and Restore original puts back the version from before. A mod installed or updated by the manager gives its files a new baseline instead. Files are checked again whenever the manager window gets focus, and an open file with no unsaved changes reloads when it changes on disk.
- Reset prices in game: one button in the EPL .json Editor resets the prices of every edited bundle in the running game at once, the same reset as EPL's Force Price Reset does for one bundle (through EPL's public API, IBundleMaintenanceService.ResetPrices). Bundles can be unticked, each one reports its result, and the panel warns when a file was saved after the game started, since EPL only reads bundle files at startup. It works through the new RTCGO Manager Bridge plugin, which the manager installs into BepInEx/plugins by itself the first time a .json is saved (and updates on later saves when the manager ships a newer one); with the game closed, the panel says so
- The first time a file is saved, its original is kept in the manager's data folder (not in the game folder). Edited files are marked in the list, and Restore original puts the file back exactly as the mod shipped it. If a mod update replaces an edited file, the outdated original is dropped and the next save keeps the new one
- Getting Started has a Yu-Gi-Oh Mod card with its own thumbnail. It counts the pack's 5 main files one by one (Yu-Gi-Oh Expansions - Year 2002, Accessories, Figurines, Statues and Shop App) and lists BepInEx, QOL ShopOS, Enhanced Prefab Loader and its API, and Collection Tracker as required. The Yu-Gi-Oh files group with the other Real TCG Overhaul packs, and the four content packs show as needing Enhanced Prefab Loader
- The Mod Updates panel is back in Settings, with a Check Now button that asks Nexus Mods again on demand and refreshes the Update Available badges in Installed and on Home

CHANGED
- Purchase Overhaul is no longer required. It is off the Getting Started lists for the Pokemon and Pokemon Pocket mods, and shop apps no longer show "Missing: Purchase Overhaul"; they still need QOL ShopOS

Version 2.1.1
NEW
- Getting Started shows each pack's own thumbnail on its card: RTCGO Pokemon Shop for the Pokemon Mod and RTCGO Pokemon Pocket Shop for the Pokemon Pocket Mod
- Easy Billboard Studio installs. Its bundled BillboardGifDecoder.exe and BillboardMediaPicker.ps1 were blocked as executables; both are now allowed, but only at the exact paths the mod ships them (BepInEx/plugins/ShopSignMover/Tools/), so the same files anywhere else are still blocked

FIXED
- TextureReplacer 1.7.4 installed as "TextureReplacer 1.7.4 (Default Version)". Its download title keeps changing ("Standard Version", now "Default Version"), so any TextureReplacer title made of the name, a version and a "... Version" or "... Build" tag now installs as plain TextureReplacer, except the old Newrender build. Entries already installed under the long name are renamed the next time the manager starts, and the update check matches the file whatever it is called

Version 2.1.0
FIXED
- TextureReplacer 1.7.1 installed as "TextureReplacer 1.7.1 (Standard Version)". The Nexus download has the build tag in brackets after the version, which the name parser only recognised without brackets. It now installs as plain TextureReplacer, counts as installed in Getting Started, and an entry already installed under the long name is renamed the next time the manager starts

REMOVED
- The DLL version check for mods updated by hand. It read the plugin version inside each mod's DLL, which is wrong whenever an author forgets to raise it or a pack bundles someone else's plugin. Mods that took a version from their DLL go back to the version recorded at install the next time the manager starts

Version 2.0.9
CHANGED
- TextureReplacer has one build for every game version since 1.7.1 ("TextureReplacer 1.7.1 Standard Version"). It installs as plain TextureReplacer, without the build popup, and replaces whichever TextureReplacer build was installed before. The wrong-build check now only looks at Enhanced Prefab Loader, and the update check matches the Standard Version file

Version 2.0.8
CHANGED
- Steam's default branch runs the New Render version since the game's 1.03 update. The Enhanced Prefab Loader and TextureReplacer install popups, the wrong-build check and Getting Started now treat it that way: the plain Enhanced Prefab Loader and the TextureReplacer Newrender Version are for Steam's default branch and Xbox Game Pass, and the 1.0classic / standard builds are for Steam's 1.0classic beta
- The Pokemon Mod pack in Getting Started is now titled "Pokemon Expansions, Accessories, Figurines, Statues & Games"

FIXED
- Disabling a mod that was updated by hand no longer puts its version back to the archive's version (and shows a false Update Available). A disabled mod's DLL is in disabled-mods, so its version is now left as it is until it is enabled again

Version 2.0.7
NEW
- A wrong Enhanced Prefab Loader or TextureReplacer build for your game shows as a problem: a red line on the mod in Installed saying which build to use, and it counts on Home's Problems tile. Xbox Game Pass and Steam betas named like "1.0newrender" need the New Render builds; Steam's default branch and "1.0classic" need the classic ones. The install popup also recognises the "1.0newrender" beta now
- Mods updated by hand are picked up. Before each update check, the manager reads the plugin version declared inside each mod's DLL ([BepInPlugin]); when it is newer than the version recorded at install, the mod takes the DLL's version, so the update check compares against what is really installed. A DLL version lower than or equal to the recorded one never replaces it. The version chip's tooltip and a notice say which mods were updated outside the manager
- Getting Started lists Pokemon Games as the ninth main file of the Pokemon Mod. It needs Enhanced Prefab Loader and is grouped with the other Real TCG Overhaul packs

FIXED
- The archive a mod was installed from shows as a dimmed Re-install in Staged even after the mod was updated by hand to a newer version, instead of a highlighted Install (downgrade) row

Version 2.0.6
NEW
- Home page. It opens first and says whether the game is ready to play — or what to fix first — with Play, Install from file and Open Game Folder, tiles for active mods, updates, problems and staged archives that open Installed on the matching tab (All, Updates, Issues) or Staged, the full list of updates, and a warning when the last game session logged an error
- Game Log page. Reads BepInEx's LogOutput.log from the last time the game ran and shows errors, warnings and plugins loaded, groups the problems by the mod they came from, expands an error to its stack trace, follows the log live while the game runs, and copies a ready-to-paste report. The sidebar shows the error count next to Game Log
- The sidebar shows the game's status at all times — game found and which platform or Steam branch, BepInEx, mods active — with a Play button under it, and the manager's version in the Current Version pill. Language and theme moved to a new Appearance section at the top of Settings
- Updating a mod moves the older versions of it out of Staged into an Old Versions folder inside the staging folder, so Staged no longer fills with Downgrade rows. Old Versions keeps only the newest older version of each mod and sends anything older to the Recycle Bin; drag an archive back into the staging folder to install it again

CHANGED
- Getting Started shows each mod pack as a card with its progress through the files and requirements it needs, and the full list opens underneath. Recommended mods no longer count as missing
- Installed has quick filters with counts for All, Updates, Issues and Off, a switch to turn each mod on or off, and the install folder under each mod's name
- Midnight uses the Real TCG Overhaul logo orange as its accent, with a rose red for blocked and destructive actions so the two stay distinct. The Play button moved from the title bar to the sidebar, and the mod, active and staged counts left the title bar
- Switches in Installed and the Config Editor use the theme's accent colour
- Home's tiles show their number and border in colour when the count is above zero: Mods Active green, Updates blue, Problems red, Staged in the theme's accent
- Home shows each update as two pills, the installed version in grey and the new one in the theme's accent colour
- Staged shows the MOD icon beside each archive, and Add Archives is now Install from file
- Install from file installs the archives you pick straight away, through the same checks and build popups as the Install button, instead of only adding them to Staged. Without a game folder they are only staged
- A progress panel shows while an archive is being added (with a percentage while a large file copies from another drive) and while a mod installs, on every page. Clicking Install from file again while an archive is still being added says to wait instead of starting a second copy
- Installed opens on the All tab from the sidebar; only Home's tiles open it on another tab
- The sidebar shows the installed BepInEx version, read from BepInEx's own DLL, and the number of active mods
- Show in Installed in the Game Log matches the Update Available pill, and both light up on hover. Mod names in the Game Log show in full instead of being cut off
- Getting Started progress bars are blue, and green when complete
- Getting Started hides a mod's Required or Recommended tag once it is installed

REMOVED
- Core mods and locking. Every mod can be turned on, off or removed; Lock All, Unlock All and the Extract Target filter are gone from Installed
- The Mod Updates panel in Settings. Updates are still checked each time the manager starts and shown in Installed and on Home

FIXED
- Archives whose Nexus download code is letters only with the lowercase at the end ("SM11 - Unified Minds 1811 1.0.1 2026-10-18T16-14Z HTCZLHQqc") installed under the full archive name with no version, so a newer download was never offered as an update. They now read as the mod's name, version and Nexus id, and mods already installed under the long name are renamed the next time the manager starts

Version 2.0.5
CHANGED
- MangaMaker installs. Its bundled 7z.exe and ReadingCornerPicker.ps1 were blocked as executables; both are now allowed, but only at the exact paths MangaMaker ships them (BepInEx/plugins/ReadingCorner/Tools/), so the same files anywhere else are still blocked

ADDED
- Installing Enhanced Prefab Loader now asks first and says which game version the build is for: the plain build is for the New Render version (Xbox Game Pass, and the New Render branch on Steam), and the "(1.0classic)" build is for Steam's default branch. It also says whether the build matches your game — Xbox Game Pass, Steam default branch, or the Steam beta branch you have selected — and asks you to confirm when it does not
- The Enhanced Prefab Loader popup recognises Steam's Default Public Version (Steam records it as the "public" branch, which was shown as an unknown beta) and the "1.0classic" beta, and confirms the 1.0 Classic build is right for both
- TextureReplacer gets the same install popup. Its standard build is for Steam's default branch and its Newrender Version is for the New Render version (Xbox Game Pass); the popup says which one you are installing and whether it matches your game
- TextureReplacer's two builds show and install as separate mods that replace each other, like Enhanced Prefab Loader's. The New Render download is titled with the version in the middle ("TextureReplacer 1.6.9 Newrender Version"), so it was read as a differently named mod on every release; it is now "TextureReplacer (Newrender Version)", and an update replaces an entry installed under the old name. The update check matches each build to its own file
- Both Enhanced Prefab Loader builds now list Enhanced Prefab Loader API as a dependency, and Installed Mods flags either build when the API is missing. The API no longer counts as Enhanced Prefab Loader itself when checking other mods' dependencies

FIXED
- Getting Started now shows EnhancedPrefabLoader (1.0classic) as installed. A bracketed tag on an installed mod's name kept it from matching the listed mod
- The two Enhanced Prefab Loader builds show as separate mods. The "(1.0classic)" tag used to be dropped as a variant marker, so the Steam default-branch build was folded under the New Render build in Downloaded Mods as an older version of it. They install the same files, so installing either one still replaces the other
- Translations reviewed in all nine languages. Every on-screen string is now translated, including the Enhanced Prefab Loader install popup and the 24 others that were showing in English. Mistranslations were fixed — for example On/Off shown as "Yes/No", Japanese and Korean "Current Version" reading as "Latest Version", and German "Installing" reading as "Installed" — along with sentences that had lost half their meaning (the BepInEx reinstall warning no longer drops "and need to be reinstalled"), European Portuguese wording in the Brazilian translation, tab names that pointed at tabs that no longer exist, and inconsistent terms within each language
- Mod names are no longer translated. They are proper nouns and now show exactly as the mod names itself in every language. The loose name matching behind the translations gave different mods the same translated name (Enhanced Prefab Loader, its API and the 1.0classic build all showed as one name in Spanish), and renaming a mod pre-filled the translated name, which then replaced the real one
- The duplicate-DLL cleanup message read "Removed 3 duplicate DLLs removed"
- Enabling, disabling, removing mods and switching profiles are refused while the game folder is wrong, the same way installing already was. With the wrong folder set they moved and deleted files relative to a folder the mods were never installed in
- Settings no longer repeats the "game not found" message under BepInEx when the game folder is wrong; it says BepInEx can be checked once the folder is correct. The BepInEx status messages are translated, and the old advice to install BepInEx "with Game Root target" now points to the Getting Started tab

Version 2.0.4
NOTE
- An early build of 2.0.3 could remove other mods from the same Nexus page when one of them was updated. Both builds were labelled 2.0.3, so replace any copy of 2.0.3 with this version. Mods it removed can be added again from Downloaded Mods; they install as separate entries
CHANGED
- Getting Started now recommends CardGrade Overhaul in place of Grading Overhaul in both bundles. Grading Overhaul is no longer auto-locked as a core mod or placed in Main Core Mods; CardGrade Overhaul takes its place in that group
- ShopOS installs. Its bundled qjs.exe was blocked as an executable; it is now allowed, but only at the exact path ShopOS ships it, so the same file name elsewhere is still blocked
- QOL ShopOS and Purchase Overhaul are required in both Getting Started bundles. Every shop app now lists both as dependencies, and the Installed Mods list flags a shop app when either is missing. Both are placed in Main Core Mods

ADDED
- Updating a mod keeps it in its group, in the same position. The update removes the old version and installs the new one as a fresh entry, and the fresh entry used to land in Ungrouped (or wherever auto-grouping put it)
- Installed Mods can be sorted by the UPDATE column. Mods with an update available come first, within each group, then the rest by name; click again to reverse

FIXED
- Config Editor: typing into any text setting blanked the whole window until restart. The Save button that appears on an edit referenced the translation helper without loading it, which crashed the page
- Config Editor: searching no longer crashes on a setting that has no description

Version 2.0.3
CHANGED
- Holographic Overhaul is no longer treated as a requirement. Card expansions no longer list it as a dependency, and no mod is told it is missing — card foils are an enhancement, not something a set needs to work
- Getting Started now recommends RTCGO Holographics in both the Pokemon and Pokemon Pocket bundles
- EnhancedPrefabLoader API is placed in the Main Core Mods group, and so is a version of Enhanced Prefab Loader whose name carries a tag in brackets, such as "EnhancedPrefabLoader (1.0Classic)". Group matching was exact, so the tag kept it out

Version 2.0.2
FIXED
- Mod update checking now works for every installed mod. Two faults stopped it: mods installed before this feature existed had no Nexus mod id recorded, and the id is now recovered from the archive filename on every launch; and asking about several mods in one filter returned nothing at all, because Nexus combines multiple values in a filter with AND. Each mod is now asked about individually, batched into a single request
- A mod that publishes more than one current file, such as TextureReplacer's main and Newrender downloads, now reports the version of its main file rather than whichever came back first
- Settings has a Mod Updates panel showing how many mods were recognised and any error, so a check that finds nothing can be told apart from a check that failed

Version 2.0.1
NEW
- Mod update checking is back, rebuilt and approved by Nexus Mods. The manager asks their public GraphQL endpoint about the mods you personally have installed, once per launch, and shows Update Available next to anything with a newer version — click it to open that mod's page. Nothing is downloaded, nothing is stored on disk, and no data is republished anywhere. Mods not from Nexus Mods are never sent or checked. If the check fails, no badges appear and nothing else changes
CHANGED
- Anything removed from the staging folder now goes to the Recycle Bin (the Trash on Linux) instead of being deleted outright — removing a file, Clear All, delete-after-install, and the automatic cleanup of old versions and duplicate copies. A mistaken removal is one restore away. On a drive with no Recycle Bin, such as a USB stick or network share, automatic cleanup leaves the file alone, Clear All reports it rather than deleting, and removing a single file deletes it and says so
REMOVED
- Mod update checking has been removed. It relied on a version list compiled from Nexus Mods, and Nexus Mods have confirmed that republishing their data this way is not permitted. The manager no longer fetches, stores or displays any data that came from Nexus Mods. The Installed Mods column that showed update status is back to showing each mod's install target

Version 2.0.0
NEW
- Disabled mods now show a red Off pill, matching the red locked Off shown for a core mod switched off by a profile
- Profiles now hold a list of the mods they turn on, and you choose that list yourself. A new profile starts empty; open it, tick exactly the mods it should enable, and save. Activating it enables those and disables everything else, including mods installed after the profile was created and including core mods. Previously a profile silently captured whatever happened to be enabled at the moment it was made, and ignored anything installed later
- The Linux AppImage no longer needs libfuse2. It is built with the static AppImage runtime, which talks to /dev/fuse directly, so it launches on distributions that ship only FUSE3 — Arch, Fedora, Ubuntu 24.04 and newer — without installing a compatibility package
- A completely refreshed interface. The manager now uses a deeper, cooler background with a single card per mod instead of boxed table rows, softer corners, and far more breathing room. Status is shown as tinted pills — update available, blocked, verified — rather than solid colour blocks, and every emoji icon has been replaced with a crisp drawn icon that follows the theme
- The sidebar carries the app name and a status light, shows the active section with an accent bar, and keeps language, theme and version in a quiet footer
- Install progress now sits inside the mod's own card with its own phase label, so "Removing old version" and "Installing" are distinguishable at a glance
- The title bar is slimmer, with mod counts as pills and a green Play button
- All ten themes were rebuilt on the new palette structure. A theme is now declared in a handful of lines and expanded automatically, so adding new colour schemes no longer means hand-writing twenty variables

SECURITY / MAINTENANCE
- Updated Electron from 29 to 42. Electron 29 stopped receiving security patches some time ago; this pulls in a long list of Chromium and Electron fixes, and it is the only one of these packages that actually ships inside the .exe
- Removed the extract-zip dependency. It was only used as a fallback for Windows-style .zip files and has two unfixed path-traversal advisories with no patched release available. Those archives are now unpacked with the 7-Zip binary the manager already carries, which behaves identically and is not affected
- Updated Vite to 7 and the React plugin to 5, clearing the development-server advisories and the deprecated-API warning during builds

Version 1.1.8
NEW
- Downloading the same mod twice no longer leaves both .zip files in the staging folder. Copies such as "Mod (1).zip" and "Mod (2).zip" are reduced to a single file, keeping the un-suffixed original (or whichever copy is currently installed). Optional-file variants of the same version, and the same mod in a different archive format, are not treated as copies
- A duplicate copy of a mod sitting in the staging folder offered an "Update" button for the version already installed. Copies are byte-identical to what is installed but carry a newer file date, which is what made them look like updates; they now correctly show "Re-install", while a genuinely newer re-release of the same version still shows "Update"
- Adding archives reported "Mod version already added" even when the files were added correctly, and before that reported nothing at all. The result of the add was being passed to the window in the wrong shape, so the counts of what was added, skipped and cleaned up never reached it
- The result of adding archives is now reported in a single message covering everything that happened — added, skipped as a copy, and old versions cleaned up. Only one message could be shown at a time, so a skipped copy could be replaced instantly by another message and never be seen. Anything unexpected also stays on screen longer
- Phone - Overhaul warned "Missing: Phone Overhaul" on its own row after updating. The dependency check compared mod names with spaces removed but not hyphens, so the mod installed under the newer spelling could not recognise itself, and anything that depends on it was treated as unsatisfied. All dependency name matching now ignores separators
- A mod whose newer download uses Nexus's other filename format showed up twice in Downloaded Mods, once under each spelling of its name — "Phone - Overhaul" and "Phone Overhaul" — and updating it would have created a second Installed Mods entry rather than replacing the first. Mod names are now matched regardless of how hyphens, underscores and spaces are arranged, and a leading file-order number such as "01 - " is ignored, so a mod is recognised across both filename formats. Checked against every mod in the built-in list: all 385 old-format mods match their newer uploads, and no two different mods are confused for each other
- Copies placed in the staging folder by hand — "Mod (1).zip", "Mod - Copy.zip" — are cleaned up automatically instead of appearing as a phantom Update or Downgrade of the mod they are a copy of. The copy is deleted when the proper file is already there, and simply renamed when it is the only archive of that mod, so nothing disappears from Downloaded Mods. This runs when the folder changes and when the app starts, so it also catches files dropped in while the manager was closed
- Adding a re-downloaded copy such as "Mod (1).zip" now overwrites the existing archive in Downloaded Mods and is imported under the proper name, so the browser's "(1)" suffix never reaches the staging folder. The message names the mod that was replaced instead of reporting a file count, which previously read as a claim about how many copies were sitting in the staging folder
- Downloaded Mods now keeps only the two newest versions of each mod. Add a third and the oldest .zip is deleted from the staging folder automatically, which saves a lot of space on the larger expansion packs. The archive of the version you currently have installed is never removed, optional-file variants of the same version count as one version, and anything the manager cannot read a version number from is left alone

FIXED
- Downloading the same mod twice and installing both copies left two entries in Installed Mods. A browser names the second download "Mod-612-3-4-2-1777790483 (1).zip", and that suffix stopped the manager recognising the file, so it read the mod's name straight off the filename and installed it as a separate mod. Copies now install over the original the way any other re-download does, and three copies of one mod show as a single row in Downloaded Mods
- Existing double entries are merged automatically on first launch. The stray entry's files are folded into the real one so nothing becomes untracked, and it is removed from any group it was in

Version 1.1.6
NEW
- Mods packaged as .7z or .rar were installed into a second folder of the same name (BepInEx/plugins/StorageShelfExpanded/StorageShelfExpanded/), and the mod's .dll could then be deleted as a duplicate, leaving an empty folder and a mod that did nothing. Folders inside .7z and .rar archives were being counted as files, so the manager thought the mod was not packaged in a folder. Zip archives were never affected
- Mods known to break the game are now blocked from installing: Card Expansion Mod, New Cards Mod, Create Cards and Card Configurator (including their VORTEX VERSION downloads). The BepInEx Pack is blocked too, since the Pre-configured BepInEx with Configuration Manager is what everyone should be using. Blocked archives are identified by their contents, so renaming the download does not get around it, and the row explains why and what to use instead
- The "Extract To" dropdown is gone from Downloaded Mods. The manager reads each archive and decides the destination itself, and the row now shows where the mod will be installed instead of letting it be changed — picking the wrong target was a common cause of a mod installing successfully but doing nothing in game
- Updating a mod now removes the previously installed version's files first, then installs the new one. Renamed, split or dropped files from the old version no longer linger in the game folder. Your BepInEx config files, and any files you added to a mod's folder yourself, are left untouched
- The manager checks that "Card Shop Simulator.exe" is present in the folder you set before installing anything, and tells you when it isn't
FIXED
- "spawn ...7za.exe ENOENT" no longer happens after the app has been open for a while. The portable build unpacks itself into your Temp folder, and Windows cleanup tools and antivirus were deleting the 7-Zip helper out from under it while it ran. The helper is now kept in the app's own settings folder, and is restored and retried automatically if it ever goes missing — no more restarting the manager
- If the 7-Zip helper genuinely can't be run, the error now explains what to do instead of showing a raw spawn error
- The Settings panel is now called Mod Status, "Installed" is now "BepInEx Installed", and a third live indicator, "No Duplicate Mods", sits alongside them. It updates with the rest of the status — on startup, after every install or uninstall, and when the game path changes — and offers a Remove duplicates button the moment a duplicate appears, instead of only showing up inside the Health Check
- The Health Check now detects duplicate plugin .dll files anywhere under BepInEx/plugins, with a one-click Remove duplicates button. BepInEx only loads one copy of a plugin and silently skips the rest, so a duplicate leaves a mod listed and enabled in the F1 menu while doing nothing at all — this was behind TextureReplacer appearing installed but replacing no textures. The copy in the folder named after the mod is kept, shared libraries such as 0Harmony.dll are ignored, and any mod still tracking a deleted copy is updated
- TextureReplacer packaged as a bare .dll used to be installed straight into BepInEx/plugins instead of BepInEx/plugins/TextureReplacer. It still loaded and still showed up enabled in the F1 config menu, but looked for its textures next to itself and replaced nothing. Mods that require their own folder are now always installed into it
- Installing a mod now deletes stray duplicates of its own plugin .dll left elsewhere under BepInEx/plugins. Two copies of the same plugin make BepInEx load one and skip the other, which looks exactly like the mod being installed correctly and doing nothing. Shared libraries such as 0Harmony.dll, the BepInEx core folder, and files belonging to other installed mods are never touched
- The success message for a mod packaged as a bare .dll showed "undefined" as the mod name
- The archive contents preview only ever listed the first 60 entries, so larger mods could not be scrolled past that point. The full list is now shown, and stays smooth on packs with thousands of files
- The contents header counted folders as files, so it disagreed with the security scan ("Safe — 156 files scanned" above "Contents (229 files)"). It now counts files and folders separately, matching the scan
- Installed Mods now shows exactly the same destination as the Downloaded Mods row for the same mod. Plugin-folder mods such as TextureReplacer used to be listed as "Game Root Folder" once installed, because the install rewrites the target internally for path bookkeeping. Mods installed by older versions show their stored destination until they are installed again
- Fixed the manager showing a transparent window and closing immediately on some Windows 10 systems (crash 0x80000003, which only "--no-sandbox" worked around). When a launch dies before the window appears, the next start automatically runs without the Chromium sandbox, so no command-line switch is needed. Machines that work normally keep the sandbox enabled
- The install progress bar now shows a separate "Removing old version" step before "Installing", and the success message reports how many old files were deleted, so a real removal is distinguishable from an overwrite
- Updating a mod that was imported before file tracking existed (no tracked file list) aborted its cleanup silently. It now completes the install and reports that the old copy had nothing tracked to remove
- Uninstalling or updating a mod that was disabled left its old files behind in disabled-mods. They are now removed for every kind of mod, so an old version can never reappear when you re-enable it

Version 1.1.2
NEW
- Linux / Steam Deck support: the manager is now also built as an AppImage. It keeps its staging and disabled-mods folders next to the .AppImage file, the same way the Windows portable build does
- Auto-detects the game on Linux, including the standard Steam path, Flatpak Steam and microSD cards
FIXED
- The Play button now launches the game executable directly from the folder you set for any non-Steam install, on every platform. Only installs under steamapps launch through Steam
- Fresh Install now also removes version.dll, so pre-configured BepInEx packs that use it as their loader are fully reset. It also finds the BepInEx folder regardless of letter case, which previously made Fresh Install fail on Linux
- RAR archives can now use unrar or p7zip on Linux/macOS, with a platform-appropriate message when neither is installed

Version 1.1.1
FIXED
- Steam Deck / Linux: mods packed on Windows (EnhancedPrefabLoader and its API) extracted as single files with backslashes in their names instead of real folders, so BepInEx never loaded them. Folders are now rebuilt correctly on every platform
- Plugin mods such as TextureReplacer could be installed to the BepInEx root, where BepInEx ignores them. They now always land in BepInEx/plugins (e.g. BepInEx/plugins/TextureReplacer/TextureReplacer.dll), even if the extract target is set wrongly
- Xbox Game Pass: selecting the install folder now automatically uses the "Content" folder inside it, so mods install next to the game executable where BepInEx can load them

Version 1.1.0
NEW
- Mod names can be edited directly in the Installed Mods tab (hover a mod, click the ✏️ button)
- Progress bars when enabling/disabling mods, uninstalling, and switching profiles
FIXED
- Xbox Game Pass: the Play button launched Steam instead of the game. It now finds and runs the real game executable for any non-Steam install, including Game Pass installed to a custom folder and layouts where the game sits in a Content\ subfolder. Falls back to the Game Pass launch helper when the executable itself is licence-locked
- Your chosen language now persists between restarts instead of resetting to the system language
- File conflicts now say what they conflict with and over which file, shown under the mod name and on hover. The "DEPS" column is now "ISSUES"
- Support for Nexus filename changes (mod ID, version, build timestamp and download hash suffixes) so updates replace the existing mod instead of installing a duplicate
- Mods whose names end in a number (e.g. "Pokemon Expansions - Generation 1/2/3") are no longer merged into one entry
- Pre-configured BepInEx packs that ship version.dll (Unity Doorstop) are no longer blocked by the security scan
- Archives could stay locked and undeletable after installing until the manager was closed

Version 1.0.9
FIXED
- Xbox Game Pass users could have the manager launch Steam instead of their game. The Play button now launches the actual game executable from the folder you set for any non-Steam install (Game Pass in a custom folder included), and only uses the Steam launcher for real Steam installs

Version 1.0.7
NEW
- Mod names can now be edited directly in the Installed Mods tab — hover a mod and click the ✏️ button, then press Enter or click away to save (Escape cancels). Renaming only changes the display name; the mod's files, group, enabled state, and tracking are unaffected

Version 1.0.6
NEW
- Progress bars when enabling/disabling a mod, uninstalling a mod, and switching profiles — large mods (hundreds of files) now show a live percentage and bar instead of appearing frozen, and buttons lock during the operation to prevent double-clicks
- Support for Nexus's new download filename format that drops the trailing mod-ID/version/timestamp (e.g. "Collection Tracker v1.1.6.zip") while still parsing the old format
IMPROVED
- Mod-name parsing now strips trailing variant tags like "(HQ Base Game Sprites)" or "[Optional]" and reads a version that sits before the tag — same-name variants now correctly overwrite the existing mod instead of installing as a phantom second copy
- Update-vs-reinstall detection now falls back to the archive's download date when the filename has no version (or the same version): a newer archive of an already-installed mod is recognized as an update
- Build pinned to electron-builder 24.13.3 to reproduce the clean portable stub and avoid an antivirus false positive introduced by a newer builder version

Version 1.0.3
NEW
- Added global exclude patterns applied automatically to every mod install, import, and scan — shared phone-app icons, BepInEx auto-regenerated configs, and BepInEx cache files are never tracked
- Added Collection Tracker to the Known Mods Database — previously imported as an unknown ungrouped mod
- Added migration v9 that retroactively cleans every existing tracked mod against the exclude patterns on startup — corrupted file lists from earlier builds self-heal with no user action needed
- Added migration v10 that fixes mods placed in author groups from corrupted file lists — mods that no longer match their group's rule are returned to ungrouped, and any ungrouped mods that match a rule are auto-assigned (picks up Collection Tracker and any newly-added DB entries)
- Added migration v11 that re-runs the file cleanup with improved sidecar-detection logic (handles `.json` companions of another mod's signature in shared-parent layouts like DraX card-set addons)
- Added migration v12 that merges duplicate mod entries (case-insensitive name collision) — unions their file lists, reassigns group memberships, and removes the stale duplicate
-
IMPROVED
- Every mod's tracked file list is now sanitized through a single consolidated filter — removes files that logically belong to a different standalone mod, BepInEx-regenerated configs, and transient cache content
- excludePaths field removed from individual Known Mods Database entries since global patterns cover them cleanly
- Scanner now correctly handles mods whose signature is a top-level DLL in BepInEx/plugins/ — previously walked the entire plugins folder and slurped every sibling mod's files
- Scanner dedup now operates on exact signature files instead of parent folders — correctly handles both HIGH/ORIGINAL SATURATION variants (share exact signature → dedup) and sibling mods in shared-parent layouts (different signatures in the same folder → each detected)
- Scanner's foreign-path filter now handles shared-parent mod families (DraX DXCardSets, HellHound HH EPL Pokemons) correctly — each sibling mod now tracks only its own unique files instead of slurping the whole folder
- Scanner now unions all existing signature files into the tracked list — handles mods like Grading Overhaul whose signature points at a subfolder file but also installs a top-level helper DLL (GradeDataLifeSaver.dll)
- Phase 2 unknown-mod detection now skips folders already claimed by a Phase 1 match (case-insensitive) — prevents double-import when the disk folder name has different casing than the DB signature
- Install flow now detects case-insensitive name collisions and updates the existing mod entry instead of creating a duplicate
- Import flow (from scan results) also detects case-insensitive name collisions and updates instead of duplicating
- 8 Known Mods Database entries had `BepinEx` (lowercase i) typos in their signatures — normalized to `BepInEx` for consistency
- Grading Overhaul DB entry updated to version 3.3.0 with proper subfolder signature plus top-level helper DLL
-
FIXED
- Fixed Grading Overhaul and 13 other standalone plugins not being detected on Scan for Installed Mods — the pre-v1.0.3 scanner only detected the first top-level plugin DLL it encountered, then skipped the rest because they appeared to share a folder
- Fixed DraX card-set addons (Pokemon SV01/SV02/etc.) being merged into a single mod on scan — the dedup logic treated their shared parent folder (DXCardSets_prefabLoader/) as claimable, so the first sibling detected locked out all the others
- Fixed DraX Pokemon SV01 addon slurping SV02's (and other sibling card-sets') files during scan — fixed by a stronger foreign-path filter that understands sig-companion files in shared-parent layouts
- Fixed DraX card-set addons tracking shared Phone Overhaul icons (DXPokemon/Clear.png, DXPokemon/DraX's Pokestop.png) — added to global exclude patterns
- Fixed EndGame Overhaul getting imported twice — once as "EndGame Overhaul" (DB name, capital G) by Phase 1 signature match, then again as "Endgame Overhaul" (folder name on disk, lowercase g) by Phase 2's generic scan. Phase 2 dedup was case-sensitive and missed the duplicate.
- Fixed Fast Opening Pack (and other top-level plugin DLLs) being incorrectly auto-grouped into HellHound Mods on import — the scanner was slurping HellHound card-set files into Fast Opening Pack's tracked list, which then matched the HellHound path rule
- Fixed Collection Tracker being imported as an ungrouped unknown mod — added to the Known Mods Database and Main Core Mods auto-group rule
- Fixed iiTzSamurai content packs still tracking the 3 shared Pokemon Shop phone-app icons on fresh install (IBG.png, MyIcon.png, OBG.png) — the previous per-mod excludePaths filter only fired for 5 of the packs, leaving 01 Base / 02 Gym / 03 Neo Expansions still claiming those files
- Fixed 02 Pokemon Shop Textures still tracking BepInEx/config/shaklin.TextureReplacer.cfg — uninstalling would have tried to delete a BepInEx-regenerated config file
- Fixed mods imported or installed before v1.0.3 showing stale file lists — migrations v9 and v11 clean them automatically on first launch

Version 1.0.2
NEW
- Added Main Core Mods group auto-created for BepInEx framework, Enhanced Prefab Loader, Phone Overhaul, Grading Overhaul, Holographic Overhaul, and Collection Tracker — always pinned to the top of the Installed Mods list
- Added author-based auto-grouping rules: DraX Mods, HellHound Mods, Munchmatoast Mods, Knarf247 Mods, iiTzSamurai Mods
- Mods now auto-group on install or import based on name or file path signatures
- Added Re-apply Auto-Grouping button in Settings to run author detection against all currently-installed mods (respects manually-placed mods)
- Added Reset Tracked Mods button in Settings with confirmation dialog — clears the manager's tracking database without touching any files on disk
- Added subtle pulsing glow on mod panels in Downloaded Mods when updates are available
- Added pulsing glow on individual Update buttons and the Update All header button
- Mods waiting to be updated now float to the top of the Downloaded Mods list automatically
- Added colored outlines on Settings buttons: orange for actions, green for safe/diagnostic, blue for navigation
- Added 120 new HellHound Pokemon card sets to the Known Mods Database
- Added 14 iiTzSamurai content packs to the Known Mods Database (Base/Gym/Neo/Legendary/e-Card Expansions, Theme Decks, Plushies, Gameboy/N64 Games, Statues, Manga, Pokemon Shop Textures, RTCGO Custom TV)
- Added 00 Pokemon Shop Phone App entry to own the shared phone-app icons (IBG.png, MyIcon.png, OBG.png)
- Known Mods Database grew from 152 to 381 entries
-
IMPROVED
- Renamed "Suggested Mods" tab to "Recommended Mods" across all 10 languages
- Added excludePaths field to Known Mods Database entries — lets content packs avoid tracking files that logically belong to a different standalone mod
- Added walkDir field to Known Mods Database entries — lets mods with deep signature paths walk a wider parent folder for full file coverage
- Scan for Installed Mods now auto-detects container folders (parent folders shared by 2+ known mods like "Real TCG Overhaul" and "HH EPL Pokemons") and skips them instead of importing them as phantom mods
- Scan now correctly walks each mod's unique folder instead of shared parent folders
- Defensive foreign-path filter during scan excludes files that belong to another known mod's signature folder
- HIGH/ORIGINAL SATURATION mod pairs that share signature files are now deduplicated during scan — only one gets detected
- Raised vite chunk size warning limit to silence irrelevant build warnings for Electron apps
- Added Re-apply Auto-Grouping, Reset Tracked Mods, and 10 other UI strings translated across 9 languages (108 new translations)
-
FIXED
- Fixed critical file-slurping bug where mods sharing a parent folder tracked every sibling file — uninstalling one HellHound mod could delete all 120 others' assets
- Fixed ghost-mod false positives for 02 Pokemon Shop Textures, Poke Stop Pokemon Theme Pack, and Reviews Matter which used auto-regenerated BepInEx config files as their signature
- Fixed 02 Pokemon Shop Textures signature pointing at a non-existent path
- Fixed non-BepInEx mods falsely matching on BepInEx/config/ or BepInEx/cache/ leftover files after uninstall
- Fixed Portuguese UI translations not applying because the locale block was keyed as 'pt-BR' instead of 'pt'
- Fixed 12 Reset/Regroup UI translations misplaced inside the Portuguese MODS block instead of the UI block
- Fixed missing instructional translations in German, Chinese, Japanese, Korean, Russian for "BepInEx is ready", "Point this to the folder", and "Click + Add Archives"
- Fixed auto-grouping only matching on mod names — now also matches on file path patterns and explicit name sets
- Fixed OneDrive EPERM crashes when staging folder files were locked by cloud sync — retries up to 3 times with clear error messages
- Fixed bepinexHealthCheck crash when folders were locked — now shows "cannot read — file locked" instead of crashing
- Fixed Auto Lights zip extraction failure on Windows paths by adding 7-Zip fallback for node-stream-zip rejections
- Fixed stale temp folder cleanup to handle all three prefixes (_temp_extract_, _zip_temp_, _7z_temp_) plus legacy paths
- Fixed dead code: removed unused dialog:open-file IPC handler and openFileDialog preload binding
- Fixed unused imports SUPPORTED_LOCALES and THEMES in App.jsx
- Added process-level handlers for uncaughtException and unhandledRejection to prevent silent crashes
- 10 IPC handlers wrapped in try/catch guards to prevent renderer disconnection on errors
