### 3.2.23

#### Redesigned Config Editor

The main highlight of this release is the redesigned config editor (again).

It utilizes space more efficiently and includes:

- Undo functionality on a per-entry basis
- Toggles!
- Searching for specific entries
- Fixed sections sidebar for quicker navigation

#### Other notable changes

- 2GB+ zip support
    - Yes, you can now install Wesley's Moons properly.
- More languages
    - Romanian (thanks to @Marioalexsan)
    - Russian (thanks to @amnesiaof)
- Portable releases should no longer auto-update again.

### 3.2.22

#### Trending

This includes a new way to discover mods.

Thunderstore's new Trending / New and Trending sections are now available in the Online section to help you find more relevant content.

Trending is now the default sort option in the Online section.

#### Other changes

- Significantly reduced the amount of data written to disk
- Relaxed validation to make reduce updates that are required when Thunderstore's ecosystem-schema changes.

#### Games added

- Airframe Ultra
- Alterum
- Antivirus Survivors 2003 Professional
- BIGFOOT
- Casualties: Unknown
- CRACK
- Dread Hunger
- Escape from Playtime
- Flipping is Hard
- For The King II
- FriendOS
- Goat Simulator 3
- Graveyard Orbit
- Grilluminati
- HANDS OVER
- Jousting Around
- Little Witch in the Woods
- Lucid Cats
- Machine Party
- Madness Melee
- Over the Hill
- Permafrost
- Scam With Your Friends
- Slots & Daggers
- SNAPTIC
- The Alto Collection
- Tiny Terry's Turbo Trip
- Wanderburg

### 3.2.21

#### New languages

- Korean (thanks to @habacksill)
- Chinese Simplified (thanks to @TianMengLucky)

#### Games added

- A Little to the Left
- A Webbing Journey
- Airport Security Sucks!
- Approximately Up
- Berry Bury Berry
- Cat Mail Co.
- Crawl
- Dice Kingdoms
- FATE Reawakened
- Frozen Ship
- FRUKT
- Graveyard Keeper 2
- Gunman Contracts - Stand Alone
- In Falsus
- IRONSTRIKE
- Make Way
- Minigunner
- Nivalis Nights
- Papers, Please
- Pummel Party
- Raft
- Soulstone Survivors
- Space Cat Digger
- SUPERHOT VR
- Trash Day
- Whisper of the House

#### Other improvements

- Languages can now be searched
- "Reset installation" button now requires confirmation
- Lovely loader uninstall fixes
- Added new primary Thunderstore CDN as default

### 3.2.20

#### Multiple Languages (i18n)

We now support multiple languages! Add support for your language by contributing to: https://github.com/ebkr/r2modmanPlus/

Our initial supported languages on 3.2.20 are:
- English (like always)
- French

French is still considered a work in progress, but is fully functional. The only exception currently are error message translations, which are still in English.

#### Performance Improvements

- Fixed a regression caused in 3.2.19 by the feature that warns when mods are removed.
- Massively improved performance when installing/uninstalling mods in large profiles.
- Faster mod sorting

#### New Additions

- Refresh indicator to show when the mod list is updating + the percentage of progress.

#### Games Added

- AI LIMIT
- Among Us 3D
- BOMBANANA!
- Cast N Chill
- Cult of PiN
- Cuphead
- Electoral Carnage
- Holdfast: Nations At War
- How to Fish
- Inferno Protocol
- Last Pirates: Die Together
- Lazy Witch's Factory
- Limitless Survivor
- Moonlighter
- Nucleares
- Offscreen
- Re:Legend
- Rhythm Doctor
- Stonewards
- Survival: Fountain of Youth
- The Message from Deep Space
- The Sexy Brutale
- Tiny Rogues
- Tunguska: The Visitation

### 3.2.19

#### Flatpak Remote Repository

With an incredible amount of work and support from [@TB516](https://github.com/TB516), the Flatpak remote repository is now available for Linux users.

This now means that Flatpak users can finally update r2modman like a normal Flatpak application.
Updates via Flatpak are also much smaller and quicker to install.

You can install it via the included `flatpak-setup.sh` script or manually with these commands:

```bash
flatpak remote-add --if-not-exists r2builds https://r2builds.ebkr.dev/flatpak/r2modman.flatpakrepo
flatpak install -y r2builds io.github.ebkr.r2modman
```

The README has more detailed setup information for Flatpaks if needed.

#### Improvements

- Redesigned settings screen, including:
    - Fewer items / actions are grouped together.
    - Smarter search.
- Peak memory usage reduction.
- You will now be informed when packages you have installed are removed from Thunderstore.
- Improved online mod list searching:
    - "Default" has been renamed to "Relevance"
    - Relevance searches now bump results matching name/author exactly.
- Spaces and underscores are now ignored in search results, meaning you don't need to remember the exact package name.
- Folders containing special characters can now be opened via settings.


#### Games Added

- A Dance of Fire and Ice
- Big Walk
- Block Story
- Cairn
- Grain Rot
- Home Safety Hotline
- Inside the Backrooms
- Iron Nest
- LumenTale: Memories of Trey
- Shift At Midnight
- Sineus Arena Survivors
- Slip & Skid
- Stick Fight: The Game
- SUPERHOT
- SUPERHOT: MIND CONTROL DELETE
- The Lab
- Waterpark Simulator
- Wobbly Life

### 3.2.18

#### Performance Improvements

- There have been significant performance improvements to memory usage. Idle memory usage results in ~400 MB total on Lethal Company for example.
- Additionally CPU cycles have been reduced, resulting in faster completion of tasks and a lower power usage.

#### Visual Tweaks

- "New" row added to Game Selection
- "Hero" elements (title blocks), are no longer fixed to the top of the screen.
- "Start modded" action no longer changes size when going to the Online section.

#### Games Added

- Bloons TD 6
- Blue Prince
- Book of Travels
- Burglin' Gnomes
- Everything is Crab
- Goblin Cleanup
- GRIME
- Lucky Shot
- MECCHA CHAMELEON
- Paralives
- Pikuniku
- Romestead

### 3.2.17

#### Automatic Game Additions

For the longest time you have needed to update the manager in order to get new games, and each game addition required me
to create a release.

It's automatic now. You'll be able to access any **supported** games given your mod manager version.


### 3.2.16

#### UI Changes

- The "Game Selection" screen has been re-styled to:
  - Add a favourites group
  - Make game names easier to find and read
  - Make the favourite action always visible
  - Allow games to still be accessible if made hidden at any point in the future
-

#### Fixes

- Titanfall 2 / Northstar can be launched from the manager again (thanks to @TB516)
- Various style alignment issues fixed
- Beetleball no longer recommends a fixed version of MelonLoader
- Essential mod loader files are now synced on mod installs rather than on "Start modded" (thanks to @NikkelM)
- Scrap Mechanic launch fixes (thanks to @BenMcAvoy)

#### Games added

- Sledding game
- Hot Lava
- Angry Birds VR: Isle of Pigs
- Project Gorgon
- Puttler
- Island Market Simulator
- SIDE EFFECTS
- Modulus: Factory Automation
- Roadside Research
- MINOS
- BRUTALISTICK VR
- Super Psycho Baseball
- Getting Over It
- The Spell Brigade
- Vampire Crawlers
- Voodoo Fishin
- Project Arrhythmia renamed to Afterbeat
- Cave Crawlers
- Gamble with your Friends
- Miside Zero
- Lootun
- Windrose

### 3.2.15

#### UI Changes

- Includes a bottom bar which allows for:
  - Faster game changing
  - Faster profile switching
  - Easier access to profile exporting
- The "Start" action is now more distinguishable
- Navbar sections are clearer

#### Games added

- Astroneer
- Deadly Delivery
- Granny: Chapter Two
- Soulcalibur VI
- A Gentleman's Dispute
- Super Battle Golf
- Cursed Words
- Ducks Can Drive
- Gorilla Tag
- Jump Scare Mansion
- Pit of Goblin
- Very Very Valet
- Cryo
- Crawlspace
- Big Ambitions

#### Fixes

- Actions on the profile selection screen are properly aligned
- Several fixes for mod installation behaviours

### 3.2.14
#### Games added
- Carrier Deck
- Factory Planner
- On-Together: Virtual Co-Working
- Project Arrhythmia
- Stolen Realm
- The Farmer Was Replaced
- YAPYAP

#### Fixes
- On Together automatically resolves the correct folder
- Fixed linux_wrapper implementation that supports UMM. (Thanks to @alexneargarder)
- Miside image fixed (Thanks to @Hythera)

### 3.2.13
#### Fixes
- Linux behaviour used to automatically set WINEDLLOVERRIDES. This has been restored for now.
- Launch argument display fixed in the Help section (Thanks to @alexneargarder).

### 3.2.12
#### Games added
- KeyWe
- Smushi Come Home
- Crime Simulator
- Scrap Mechanic
- Baby Steps
- Chill with You : Lo-Fi Story
- Crawlspace 2
- Goblin Buster: Incremental Tower Defense
- MineMogul
- Nuclear Option
- Pushing it! Together - Sisyphus Co-op
- RAM: Random Access Mayhem
- Unfair Flips
- RV There Yet
- Crab Game
- Cloverpit
    - Xbox Game Pass PC support

#### Performance
- Mods.yml file size has been reduced by 99.35%
    - This results in huge improvements to the performance of profiles
    - You'll need to perform a changing action on the profile for it to take effect. This can be:
        - Mod re-ordering
        - Install/Uninstall/Enable/Disable
    - Once done, accessing the profiles screen should be near instant
- Local mod list is loaded asynchronously and is visible far quicker than before
    - Significantly reduces time spent hanging waiting for the mod list to load

#### Design changes
- Mod card buttons have been made consistent and no longer take up the entire space
    - Easier to visually scan
    - Less mouse movement required
- The online preview panel now has a different background colour
- Scrollbars are now app-styled rather than native
- Other tweaks to improve the user experience

#### Flatpak builds

Flatpack builds are now available for Linux users in the r2modman GitHub repository:
https://github.com/ebkr/r2modmanPlus/releases/latest

These builds are ideal for Steam Deck and can run in Game Mode.

> There are currently issues with Steam Deck's `Gamescope` compositor where dropdowns appear under the window.
You can use arrows to work around this. I'll look into a solution further down the line.
This issue is not present when running in Desktop Mode.

### 3.2.11
#### Games added
- Aeruta
- Beetleball (playtest version)
- Football Manager 26
- Necropolis
- Super Fantasy Kingdom
- Vigil

#### Fixes
- PEAK image has been restored
- Steam directory resolution improvements on Linux platforms (thanks to @RossBrunton)

### 3.2.10
#### Games added
- Bendy and the Ink Machine
- Forsaken Frontiers
- Return From Core
- Mimesis
- Five Nights at Freddy's: Into the Pit
  - EGS support
- Broforce
- Megabonk
  - Linux executable can now be selected

#### Bugs fixed
- Being offline no longer prevents the manager from loading into a game
- Updates are now checked on app startup instead of after game selection
- EGS games can be launched again

### 3.2.9
#### Games added
- Megabonk
- An Unfinished Game
- Easy Delivery Co
- Jump Space
- CloverPit
- Grey Hack
- Slasher's Keep

#### Changes
- Hollow Knight: Silksong Linux can now be selected
- NSFW indicator in the preview panel and mod list row in the online section
- Preview metadata can be collapsed to reveal allow for more preview space

### 3.2.8
#### Changes
- Config Editor
  - Config Editor headers are now less obtrusive
  - Config Editor now supports multi-select options
  - When loading a large number of config files, a spinner is shown instead of hanging the application
  - "Show more" functionality now restricts per line length until selected
- Linux Native/Proton detection and install fixes

### 3.2.7
#### Changes
- GTK version issue preventing launches should no longer be present
- Resonite Renderer path in mods (affecting AudioBridge) should now resolve as intended
- First-time install of Linux wrapper is now written to disk correctly

### 3.2.6
#### Changes
- Linux wrapper is now resolved correctly if not previously present

### 3.2.5
#### Changes
- Fixed several bugs causing rendering issues

### 3.2.4
#### Games added
- Hollow Knight: Silksong
- Resonite
- House of Legacy
- Beton Brutal
- Pair A Dice
- Maltese's Fluffy Onsen
- Paper Animal Adventure
- PAC-MAN WORLD Re-PAC
- Darkwater

#### Changes
- Preview panel can now be resized
- Download and install progress is now better reflected
- The entire application has upgraded to Vue 3 along with some other internal tooling upgrades

### 3.2.3
#### Games added
- Len's Island
- Mage Arena
- Ostranauts
- Patapon 1+2 Replay

### 3.2.2
#### Games added
- Bad North
- Logic World
- Lost Skies Island Creator
- Mycopunk
- Vellum
- Word Play

#### Other changes
This release primarily focuses on improved Linux support, of which:
- The `Other` platform option no longer hangs the application on Linux
- You can now manually choose between Native, Proton, and Auto launch behaviour

### 3.2.1
#### Games added
- PEAK
- Painting VR
- DEPO : Death Epileptic Pixel Origins
- 9 Kings
- Guilty as Sock!
- Return of the Obra Dinn
- ASKA
- PIGFACE (Demo)

#### Other changes
- General bug fixes and enhancements

### 3.2.0
#### Major changes
- You can now preview a mod's README, CHANGELOG, and dependencies all within the Online section.
- Profile management now belongs in the bottom left of the screen.
  - You can use this to:
    - Change profile
    - Export profile
    - Import local mods

#### Games added
- ANEURISM IV
- Lost Skies
- Labyrinthine

### 3.1.58
#### Games added
- Schedule 1
- Zort
- Disco Elysium
- Odd Remedy
- Dusk
- Monster Train 2
- My Dream Setup
- Hades 2 (@xiaoxiao921)
- Gatekeeper
- Pulsar: Lost Colony
- Songs of Conquest
- White Knuckle
- ENA: Dream BBQ
- Human Fall Flat
- Magicite
- ASKA

### 3.1.57
#### Games added
- R.E.P.O
- Gang Beasts

#### Fixes
- Cached Thunderstore mod list refresh occurs immediately in the background again.
- Prevented certain mods from not being included in profile imports if the cache is not up-to-date.

### 3.1.56
#### Games added
- Subterror
- MiSide
- Dale & Dawson
- I Am Your Beast
- Bomb Rush Cyberfunk
  - Added "Other" option
- Aloft
  - Correct AppID is used to launch on Steam

#### Notable changes
- Faster access to the profile selection screen

### 3.1.55
#### Games added
- ATLYSS
- STRAFTAT
- Peaks of Yore

### 3.1.54
#### Bug fix
- Fixed profile import issue where entries were not found inside zips

### 3.1.53
#### Games added
- WEBFISHING
- SULFUR

#### Other changes
- BONELAB support should now function correctly
  - Assemblies will no longer be regenerated on every launch
- "Preloader fix" has been replaced with "Reset \<game\> installation"
  - This will delete the entire game directory and prompt Steam to re-validate files
  - The preloader fix was originally a solution for old Risk of Rain 2 modded installations using SeikoML failing to
    launch

### 3.1.52
#### Small quality of life changes
- Upgraded from Electron v11 to v24
  - Credit to (@JonathanSteininger)
- Mods imported from a profile keep the same order they were exported in
- Fixed sorting by download count
- Reduced time taken to install when a mod has a large number of dependencies

#### Games added
- Old Market Simulator
- Subterranauts

### 3.1.51
#### Memory and performance improvements
The TS team have been working hard to improve the following:
- Application memory usage has been significantly reduced.
  - Expect the manager to use at least 50% less RAM and in many cases an even greater reduction.
  - This will stop the white screen issues that have been reported by some people.
- Mod install performance
- Profile import performance

#### Games added
- TCG Card Shop Simulator
- Distance
- Five Nights at Freddy's: Into the Pit
- Tank Team
- Hard Time III
- Paquerette Down the Bunburrows
- Shapez 2
- Gorebox

### 3.1.50
#### Games added
- Risk of Rain Returns
- Hades II
- Among Us
- Ale & Tale Tavern
- Screw Drivers
- Nine Sols
- Goodbye Volcano High
- Gloomwood
- Below the Stone
- Back to the Dawn
- Supermarket Together
- Betrayal Beach
- Arcus Chroma
- Deep Rock Galactic: Survivor

#### Other changes
- Mods included in profile imports can now be seen before importing the profile.
- Improved visual appearance of modals

### 3.1.49
#### Games added
- Gladio Mori
- Slipstream: Rogue Space
- Panicore
- Magicraft
- Another Crab's Treasure
- Bopl Battle
- Vertigo 2
- Against the Storm
- Lycans
- Castle Story
- Balatro

#### General fixes
- Better online mod filtering
- Filter local mod list by last updated date
  - This will only apply to mods updated as of this release
- Smaller fixes / tweaks

#### BONEWORKS / BONELAB
- BONEWORKS and BONELAB now have "recommended" mod loader versions to aid the experience

#### Titanfall 2 / Northstar
- The Northstar mod loader package installs correctly again

### 3.1.48
- Games added:
  - Content Warning
  - Plasma
  - MS store support for Bomb Rush Cyberfunk
- Profile code exports now have a size restriction
- Fixes for Voices of the Void
- Other general fixes/improvements

_Contributions:_
- _anttimaki_
- _cspotcode_
- _Oksamies_
- _ethangreen-dev_

### 3.1.47
- Significant performance improvements
- Games added:
  - Palworld
  - Voices of the Void
  - GOG support for Cult of the Lamb
  - EGS support for 20 Minutes Till Dawn
- General QoL improvements

_Contributions:_
- _anttimaki_
- _Lordmau5_
- _IngoHHacks_

### 3.1.46
- Games added:
  - Sailwind
  - Meeple Station
  - Void Crew
- Bug fixes:
  - Clicking the version number no longer takes you to a broken link
  - Pagination takes up less screen space
- Dependencies can now be uninstalled/disabled without removing the dependent mod

### 3.1.45
- Games added:
  - Cities: Skylines II
  - Lethal Company
  - DREDGE
  - Last Train Outta' Wormtown
  - Wizard With a Gun
    - Now boots the full game instead of the demo (Thanks to @RandomWolf)

### 3.1.44

- Games added:
    - Atomicrops
    - Erenshor
    - Sunkenland
    - Wizard with a Gun (Thanks to @RandomWolf)

### 3.1.43
All changes were by the Thunderstore team for this release

- Games added:
  - Wizard of Legend
  - Will You Snail?
  - Garfield Kart - Furious Racing
  - Techtonica
  - Thronefall
  - We Love Katamari REROLL + Royal Reverie
  - Bomb Rush Cyberfunk
  - Touhou: Lost Branch of Legend

### 3.1.42
- Games using MelonLoader should now correctly generate assemblies on first launch (EG: BONEWORKS / BONELABS)
- Data directory can (finally) be re-set to an older directory without having to clear settings
- (Thunderstore team) Added games:
    - Sun Haven
    - Wild Frost
    - Shadows of Doubt
    - Receiver 2
    - The Planet Crafter
    - Patch Quest
    - Shadows Over Loathing
    - West of Loathing
- YAML is now supported in the config editor
  - Additionally an issue with the cursor when editing non .cfg files has been resolved (Thanks to [sheybey](https://github.com/sheybey))
- Other minor fixes

### 3.1.41
- Fixed an issue where Risk of Rain 2 could not launch when selecting the EGS platform

### 3.1.40
- Added Wrestling Empire support
- GodotML setup script is now called for Dome Keeper

### 3.1.39
- Added support for more games:
  - RUMBLE
  - Dome Keeper
  - Skul: The Hero Slayer
  - Sons Of The Forest
  - The Ouroboros King
- Bug fixed where game launch modal didn't always appear if clicked from certain screens
- _Note: Credits for all changes in this release go the Thunderstore team_


### 3.1.38

- Outward Definitive Edition now launches correctly
    - The bug previously caused Steam to prompt about launch arguments and would discard them even if the user accepted
      them.

### 3.1.37

- Proton detection should work correctly on Linux platforms once again
    - Reasonable fallbacks should be provided if the manager fails to keep depots updated
- Added games:
    - Brotato
    - Ancient Dungeon VR
    - Atrio: The Dark Wild
    - Ultimate Chicken Horse
- BONELAB Oculus executable is now selectable
- Online searching no longer requires underscores in the name (Thanks to MSchmoecker)

### 3.1.36

- Temporary workaround to force Proton on Linux systems
    - Place a `.forceproton` file in the game directory whilst a solution is in development
- The blank screen on game selection has another potential fix
- BONELAB can now be used on copies from the Oculus Store
- ULTRAKILL support added
- `dotnet` files will no longer appear in the config editor for BepInEx 6 BE builds.

### 3.1.35

- Improved online search performance
- Config names wrap if too long
- Deprecated mods are hidden by default in the online section
    - Deprecated mods can be made visible in the filters modal within the online section
- Potential fix for blank game selection screen
- Added support for .npc files in Hard Bullet
- Internal refactoring

### 3.1.34

- Profile exports changed to use Thunderstore provided host
- Significantly improved search performance in the online tab
- Game selection server tab modified to reduce user mis-clicks

### 3.1.33

- Added games:
    - Ravenfield
    - Aloft
    - Cult of the Lamb
    - Chrono Ark (64 bit)
    - BONELAB
    - Trombone Champ
    - Rogue : Genesia
    - Across the Obelisk
- Xbox Game Pass support
    - Thanks to starfi5h
- Other improvements thanks to the Thunderstore team:
    - Game can now be changed without an app restart
    - Internal refactors and improvements
