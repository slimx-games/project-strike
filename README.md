# Team 313

**Stable browser game · 7.0.1**

[Play in your browser](https://slimx-games.github.io/project-strike/) or download `index.html` and open it locally on a desktop. No game account is required. Choose English, Dutch or Arabic from the globe in the lobby.

[Campaign roadmap and validation criteria](ROADMAP.md)

## v8 multiplayer preview · 8.0-dev.1

[**Play v8 in your browser**](https://slimx-games.github.io/project-strike/play-v8/) · [Setup guide in English, Dutch and Arabic](https://slimx-games.github.io/project-strike/v8.html) · [Download the v8 preview ZIP](https://github.com/slimx-games/project-strike/raw/main/Team-313-v8-Preview.zip)

The browser edition needs no installation. The v8 room, rules and saves run inside your browser, so you can play solo or open invitations in more windows of the same browser. It cannot connect different devices. Its [source and build steps](play-v8/source/README.md) use the preview package below.

The preview package runs the same room on a local server. Try a server-run campaign in two browser windows on one computer. Close the creator’s window and the remaining squad can continue. The preview includes checkpoint recovery, a two-weapon loadout for each player, optional squad voice and the server and client source.

1. Install Node.js 24 with npm. Unzip **Team-313-v8-Preview.zip**.
2. Run `Start-Team-313.cmd` on Windows or `Start-Team-313.command` on macOS. On Linux, run `npm ci --include=dev --ignore-scripts` followed by `npm run dev` in the extracted folder.
3. Open `http://127.0.0.1:3130`, create a two-player campaign and open the invitation in a second window on the same machine. Select **Ready** in both windows and **Deploy** in the first.

The preview uses a local Node server and separate saves. Hosted v8 multiplayer is pending. For iPad or friends playing on different devices, use the [stable game](https://slimx-games.github.io/project-strike/).

The package contains the full v8 preview source, compiled assets, test evidence and setup instructions. SHA-256 for the ZIP is `bbb55fcfeb92206a2272f4932f0cf9540a53ccdeb1d57b6a4b34306f9e18e256`.

## 7.0.1 · Equipment rendering

Refresh the game to restore first-person rendering for the RPG, support gun, quiet pistol, crossbow, grenade launcher, marksman rifle and thrown grenades. The browser build is 7.0.1. Rooms keep the 7.0 compatibility identifier, and saved games use the existing format.

The source includes a regression test for these seven items while moving and stationary. With Python Playwright and its Chromium browser installed, run `python3 equipment-smoke.py Team-313.html` and repeat with `--webgl`. Each run checks 14 canvas cases. The build field in these reports is the network identifier. Run `bash run-v7-suites.sh` for the 17 Node suites.

## 7.0 · Campaign and co-op review

Refresh every device before joining. In first person, switching weapons as a guest starts the draw animation immediately. The selected name appears with an ellipsis until the host confirms it. Ammunition, damage and firing still follow the host. If the command expires, check the selected weapon before trying again. A slow relay can still delay confirmation.

To play all eight chapters together, choose Campaign → Online, create a private room and share the invitation. After a win, leave the game visible for the next chapter countdown. The existing saves, roles and default names Ali, Hashim, Hadi and Noor are preserved.

Scripted checks cover solo and co-op progression, checkpoint recovery and all seven chapter transitions. Physical iPad performance and full human playthroughs still need verification. See the roadmap for the test results and outstanding checks.

## 6.9 · Adaptive rendering and room diagnostics

On Auto graphics, the game reduces distant decoration and render resolution when frames keep taking too long. Text, controls, cover and hit detection keep their own resolution and rules. Smaller graphics uploads and paced host updates reduce the work in busy rooms. Discrete actions and their confirmations retain priority.

Turn on FPS in Settings, play a sector, then pause. Frame P50 is the median and P95 is the time that 95% of frames meet. Values of 500+ ms share the top bin. The longest frame and stalls over 100 ms are also shown. Room diagnostics separate peer and relay round trips from the guest's action confirmations over the latest 128 samples per path. Expired actions count unconfirmed commands removed from the guest queue. They cannot detect every lost touch. Sent KiB/s counts outgoing gameplay data including repeated copies, excluding voice, headers and lobby traffic. Diagnostics stay in memory and reset on a new match or FPS toggle.

## 6.8 · Squad leader and portable checkpoints

Choose Squad leader in your campaign loadout. Double ping and gather at least two players within 6 m for ammunition and a grenade, once per sector. Finish together after a resupply for the Shoulder to shoulder commendation.

In a private campaign each device saves the latest sector. Open Multiplayer → Squad checkpoint to copy the TS1 code. On a new device paste it, check the chapter and sector, then open a fresh private room and invite your friends. This is a copy of the sector start, including mission seed and elapsed time. It does not carry scores, XP, personal settings or room access. The original host keeps the original room.

## 6.7 · Missions that respond to the squad

From Chapter 2, complete a purple detour for a second capture point in eligible sectors. Clear required threats first. A completed detour or an undetected stealth objective marks patrols in the next sector. An alarm can trigger an ambush instead. Finish with detour intel to reveal the opening patrol in the next chapter. A wounded squad gets extra time between waves. Storms mask footsteps, shorten sight lines and reduce drone spotting range.

## 6.6 · Shadow City signal exchange

The southwest exchange has a lit passage with two permanent exits. Shoot the boards at the west entrance for a shortcut. Take the orange staircase to the first roof, cross the terrace and climb the teal stairs for a higher observation point.

## 6.5 · Sound and weapon handling

Listen for snow, grit, metal, stone and earth underfoot. Walls muffle nearby sounds. Rear sounds lose brightness even in mono. Engines and rotors follow vehicles. Storm comes up to aim faster than Pulse, while a long scope takes longer to settle.

## 6.4 · Movement and vaults

Sprint forward and jump against a low, narrow barrier to vault it. A blocked landing keeps you on top if there is headroom. Boots follow ramps and roofs. Strafing shifts your weight, hits briefly fold the torso and camera motion eases you into and out of a vehicle.

## 6.3 · Enemy squads and last sightings

Guards search separate areas around your last known position. Break sight to escape their aim. Nearby patrols share contact locally. A commander needs 1.6 seconds to reach distant squadmates. Suppress or stun the caller to interrupt support. Medics and repair crews also break off under pressure.

## 6.2 · Precision and continuous co-op

Choose Settings → Aim assist. Auto helps on touch, controller and keyboard and switches off with a locked mouse. Off, Light and Standard override Auto. In Campaign → Firing range, watch the line below the title for the hit area, distance and accuracy. “Assisted” means the game corrected a near miss. A direct head hit earns 32% extra damage with single-projectile guns. Limb damage is 76% of torso damage. Shotgun pellets, explosives, vehicles and melee use their own rules.

In a private Campaign room with two to four players using the same current version, a win in Chapters 1–7 starts a ten-second countdown once everyone has received the result. Keep the game visible. Anyone can choose Hold here to stop the countdown for everyone. The host can then select Next chapter or Rematch, guests ready up and the host selects Start. Leave room disconnects you. Public rooms, mixed versions and interrupted groups use the manual flow. Defeat and the finale never auto-advance.

## 6.1 · Controls and squad reliability

Refresh every device before joining. Hold the right mouse button to aim and press the left to fire. Settings includes separate look and aim sensitivity, toggle aim and remappable controls. On touchscreens, tap the three dots for extra campaign actions. Choose Play on two devices to start an online room.

In Stealth, guards investigate gunfire inside hearing range. A clear sighting can still end the mission. Map changes preserve a chosen timer. The drone planner separates the active route from your draft. In a helicopter, look for Clear below before landing.

Private duels wait for a disconnected opponent unless you choose to play against the CPU. Short inputs are retried until the host confirms them or they expire. The first network reading measures the connection. A check mark shows the time to confirm a recent action. Slow networks can still delay play.

## 6.0 · Hold the Valley

A captured base can now come under counterattack. In Open World → Valley Campaign choose Defend or Advance, then deploy solo, in split screen or with friends. Hold the flag on foot, clear attackers and extract together to secure the supply line, recover up to two stores and gain a respawn on later deployments. Advancing instead can cost a store and bring extra guards. Your local and online worlds save separately. Returning players keep their captures and can replay the finale to open a new front.

## 5.9 · Daily orders and service awards

Open your rank profile for two rotating daily orders alongside your existing challenges. Claim the XP when a star appears. Six permanent awards raise your service grade. Unlock the campaign magazine pouch at rank 4 or one award, and the field pack at rank 9 or three awards. These achievements and daily claim records travel with the progress code. Daily orders reset at midnight UTC.

## 5.8 · Flight and vehicle crews

Helicopters ease into climbs and turns. Hull damage below 65% affects speed, acceleration and turret heat. Aim at the mounted gun for deliberate precision shots. Seat three scans the view with Fire and the marked targets take more precision damage. Seat four holds Fire for an emergency repair, twice per vehicle. Interact lands and exits, requests landing as a passenger, or cancels an approach.

## 5.7 · Detours and ambushes

In chapter two and beyond, open the drone map and select Track detour to follow a purple field objective. Cut a radio before the ambush, risk a noisy supply raid or send the drone to copy a timed signal. Hold for two seconds to complete it. Anyone in the squad can help. The main mission stays playable if you skip the detour.

## 5.6 · Squad support

Campaign roles are optional. Pick one with your weapon pair. Ali defaults to Assault, Hashim to Recon, Hadi to Engineer and Noor to Medic. Mark a visible guard to direct fire, or ping open ground to send an idle drone ahead. Double-tap to regroup. Stay near a rescued captive for a three-second evacuation bonus, twice as fast with a partner or medic. An engineer can hold Interact at a damaged car to repair it.

## 5.5 · Two weapons, two jobs

Pick a primary and backup in Weapon pair before deployment. Q, Y, triangle or the touch switch alternates the pair. RPG has its own control from chapter four. Try Pulse for steady fire, Whisper to avoid raising the alarm, or the long-range sniper for open sightlines. Classic modes and the Valley use Pulse, suppressed Storm or sniper Nova. Try a recoil stock or quick sling. Loaded rounds stay in the gun when switching. Shotguns reload one shell at a time and can fire partway through. All weapons remain available at the range.

## 5.4 · Breakable cover

Wooden crates with amber stripes splinter under fire and break apart under a blast. Your squad sees the same damage and the route planner can use the opening. Look for lit control rooms in campaign facilities, plus streamed stones, ground shadows and local vegetation.

## 5.3 · Squad tactics

Campaign patrols coordinate covering bursts and flanking movement using their last contact. Guards defend capture points. Near misses pin enemies, wounded or outnumbered groups retreat, and isolated defenders can signal for help. Interrupt the marked caller before the five-second warning expires.

## 5.2 · Faster co-op

Open a private link and select Join & ready up to enter in one tap, or join without marking yourself ready. A returning player can reclaim a reserved seat after a brief interruption. The game checks stalled direct channels, falls back to the relay and clears stale input. Pause to check the connection. Automatic graphics adapts earlier in tablet multiplayer and keeps text sharp.

## 5.1 · Red Canyon and campaign HUD

The area around the crosshair stays clear. The orange row under the minimap gives the direct distance and bearing to the target. The cyan row guides you to the next turn or a firing position. The compact header combines the clock, objective, sector, wave and remaining enemies. Open Pause → Controls for the full input list.

Each orange armor segment represents one remaining RPG hit. The weapon prompt shows the range limit of 135 m, blocked sightlines, shield status and available rockets. Equip the RPG with X, K for the second keyboard player, D-pad down on a controller or the highlighted RPG button on touchscreens. Realistic mode has no respawns. Check the briefing or pause menu for the current sector rules and radio interference.

Red Canyon now has irregular sandstone formations, shaded outposts, rock debris and desert plants. The collision system uses the same faces as the visible rock. Nearby ground detail streams in as you move. All players should refresh the game before joining a room.

## 5.0 · Last Light

Choose the order of the three strongholds in Valley Campaign. East Base gives a forward spawn, West Fort adds medical supplies and a reserve, and the Airfield adds a field helicopter. Hold the flag through a counterattack. Stay together at one green exit and use Interact to confirm the capture. The next deployment starts with your saved territory.

After all three captures, choose Last Light. You can optionally link three beacons first to reduce the jammer's health and remove one ambush. Hold the tunnel, stop the moving truck before it escapes, secure its cargo on foot and escort it to South Camp. Stay within 14 m to keep it moving. Extract to finish. A failed operation leaves previous captures intact.

Use the same current version on every device. In Open World → Valley Campaign, choose Online with friends. Share the private link or QR code, then have guests select Ready. Keep your campaign recovery key private. Return as the owner to invite your squad again. On iPad start in landscape with Auto graphics.

On a tablet, enable FPS in Settings before launch. The pause menu shows median FPS, time sampled and the percentage of frames within 40 ms. These measurements stay on your device. The test target is 30 FPS or better with at least 95% of frames within 40 ms over 30 minutes. Use Auto graphics. A high Relay reading indicates network delay even when the frame rate is good.

## 4.6 · Two tools and shared supplies

In Valley Campaign, choose two tools. The drone scouts, the medical pack gives stronger healing, the repair kit restores vehicles and a breach charge opens a side route and stuns nearby guards. Every player starts with a bandage. Passive health regeneration is disabled in this mode.

Use H, N for the second keyboard player, D-pad up or the labelled touch button to use the appropriate item. Z or D-pad left operates the drone. Follow Track supplies on the district map to a crate. Restocking refills tools for the squad and adds a shared bandage. Extract to keep remaining shared supplies.

## 4.5 · Command post interiors

Capture East Base and West Fort inside their control rooms. At the Airfield, use the open hangar. Green lights mark permanent entrances. An orange X marks a second route through a breakable panel. Gunfire opens the shortcut for the entire squad. Enemy routes update when the wall breaks.

## 4.4 · Four-seat helicopters and rovers

Approach a stopped vehicle and use Interact to board. The first player drives. The second aims and fires the mounted gun. Two passengers can ride along. Watch the hull and heat gauges. Passengers can request landing in flight. If a pilot disconnects, a remaining crew member takes the controls. Destroyed vehicles eject survivors onto reachable ground.

## 4.3 · Reinforcements on the move

Take the direct route and a truck approaches along a service road. Follow the red marker and intercept it before its crew gets out. Disabling the relay prevents the convoy. Nearby guards react to gunfire, search the last reported position and return to patrol when contact is lost.

## 4.2 · Team 313 and Valley Campaign

Choose Open World → Valley Campaign. Solo and local split screen use a device save. Online with friends opens a private world for 2–4 people. Share the invite or QR code. Each new seat defaults to Ali, Hashim, Hadi and Noor in that order. Custom names are preserved.

Rescue the scout in Old Town. Take out the relay or head directly to East Base for a tougher fight. Stay at the flag and clear guards from the capture area. All survivors meet at one green exit and use Interact to save. You can also leave after the rescue, then resume later. A defeat keeps the previous save. Return through the same menu and share a fresh invite. Free roam is unchanged.

Keep the private recovery key separate from the invitation. Enter it under Recovery key on another device to load your online campaign. The previous checkpoint can also be restored there. No game account is required.

## 4.1 · Flight and navigation

The range and bearing now sit below the minimap. The orange arrow points to your objective, the cyan arrow points to the next turn on foot and green guides you to extraction. A thin ground ring shows where to stand. When you fly the drone, the range is measured from the drone.

| Action | Touch | Keyboard | Xbox / PlayStation |
| --- | --- | --- | --- |
| Enter a helicopter | Board helicopter | I | LB / L1 |
| Climb or descend | Up or down arrow | Space / C | A and B / Cross and Circle |
| Land and dismount | Land & exit | I | LB / L1 |
| Abort automatic descent | Cancel landing | I | LB / L1 |

Fly over clear ground and activate the landing control once. The helicopter slows, descends and puts you on foot. If the warning appears, move clear of roofs, vehicles and people and try again. On the ground, the same control exits immediately. Split-screen keyboard players use L and I respectively.

The playable area stays 412 × 412 m. Forests and mountain ridges extend beyond it. Vehicles slow when approaching the boundary head-on. Turn away or reverse to continue.

Alert increases after two and five jobs. On file-copy and hold missions, watch the countdown for a counterattack by surviving guards. Scout the approaches with the drone and decide when to leave. Extracting awards 40 extra XP per job from the third through fifth and 90 per job from the sixth onward. The district map shows the bonus at stake.

## 3.5

Adaptive tablet rendering caps both the 3D surface and the HUD. Enable FPS in Settings to check your device. Relayed matches overlap slow exchanges, replay missed input events once and recover connections when the browser wakes.

## 3.6

Jump while moving forward against a low crate to mantle it. Reload and running poses, breakable fencing, debris, smoke, moving fog banks, storms and directional sounds react to terrain and cover.

## 3.7

Squads share short-lived sightings, react to repeated fire, retreat behind cover and reposition armor. Move after shooting, intercept a marked reinforcement caller or shoot the red scout drone before it relays a sighting.

## 3.8

Choose Operations to play Extraction, Special Operations, Search and Destroy, Invasion, Stealth or Convoy Ambush. Pick your map and difficulty, then play solo, in local split screen or in a room with up to four people. Stay inside a marker to interact. Shoot the cargo vehicle in Convoy Ambush, then recover the cargo and leave.

## 3.9

Earn 50 ranks and choose new specialists and uniforms in Operators. In Gear → Gunsmith, unlock a loader, stock or sight for each weapon at 5, 12 and 25 eliminations. Specialist perks and these attachments apply in solo and co-op. The service record shows daily and weekly XP challenges and online totals. Use Transfer progress to copy a save code between browsers. Importing keeps higher totals and checkpoints. Room credentials and friend lists stay local.

## 4.0

Open World introduces Kestrel Valley, a connected 412 × 412 m region with 12 districts. Take a rover through the mountain tunnel, investigate the relay bunker under the ridge, fly from South Camp to the airport, or scout the villages and command posts with a drone. Pick your route on the district map. Generated objectives keep coming until your squad leaves. Hold Interact on foot in any green circle for three seconds to extract and bank your discovery and mission bonuses. Play alone, in local split screen, or in a room with up to four people.

Use I or LB/L1 to board and dismount. Fly with movement plus Space/C or your jump/crouch controls. Use Interact in flight to land and exit. Z or D-pad left launches or recalls the drone. Fire to tag nearby enemies. M or LB/L1 + D-pad left opens the district map. On touchscreens use the map, interact and drone icons. Select Auto graphics on iPad.

On browsers without hardware acceleration, Auto adjusts the 3D resolution independently of the HUD. The sky fades into the horizon panorama as you tilt the view.

## Play with friends

1. Open **Multiplayer → Create room**. Pick a mode and map, then create the room. For a specific campaign chapter, use **Campaign → Online**.
2. Select **Share invite**, copy the link, or let your friend scan the QR code. They choose their name and **Join room**. The six-digit code also works under **Multiplayer → Join room**. The host approves code-only requests in private rooms.
3. Guests choose **Ready up**. The host chooses **Start**. Each device has its own full screen. Keep the game tab open.
4. After a private chapter win, wait for the countdown or choose **Hold here**. To continue manually, choose **Next chapter** as host, have guests ready up again and press **Start**. Other modes offer a rematch. Use **Leave room** only when you want to disconnect.

**Two campaigns use different saves.** Choose **Campaign → Online** for the eight chapters. Select a chapter, choose **Create room**, confirm the setup with **Create room**, then share the invitation. The chapter campaign saves progress in each browser when storage is available. To copy a sector to another device use **Multiplayer → Squad checkpoint**. That opens a new room, so share a new invitation. For the separate persistent world, choose **Open World → Valley Campaign → Online with friends**. Keep the owner's recovery key private.

| Mode | Online players | Joining |
| --- | --- | --- |
| Team battle and Free for all | 1–8 | Empty seats use bots. Join during the match if the room is unlocked. |
| Duel | 2 | Before the match |
| Campaign, Missions, Capture the flag, Survival and Endless survival | 2–4 | Before the match |

**Quick match** lists public rooms. Choose **Find match** to join an open room in your mode or create one if none is available. The host sets the map and rules. **Split screen** stays offline for two people sharing a keyboard or controllers.

### Returning to a match

Refresh in the same tab to reclaim your seat for up to 60 seconds after losing a connection. Leaving intentionally releases it. A remaining player can take over as host, continuing from the most recent shared state. AI can take over an absent player's position. A short rollback is possible. If every player leaves, the room closes.

### Friends, squads and communication

Use **Add friend** or **Save squad** in the room. To invite a saved group again, open **Friends & squads**, choose **Play together**, create the room and select **Invite squad**. Invitations appear for 90 seconds under **Friends & squads** for players who also saved the sender. You can always share a fresh room link. Friends, groups, progress and match rankings are stored in the current browser. Room win totals reset when the room closes.

Pause to send a team call, mark your position, or manage teammates. Voice is optional and off by default. Each participant must turn it on and grant microphone access over HTTPS. Audio needs a direct WebRTC connection. Mute individual players from the roster or turn voice off to stop sharing.

### Connections and privacy

GitHub Pages serves the game. The [room service](https://project-strike-rooms.slimx-0334.chatgpt.site/) pairs browsers and relays game state when needed. The connection label shows P2P or Relay with approximate round-trip time. Relayed play can have more delay. The host simulates the match. These are casual games without server-verified competitive rankings.

Direct connections use Cloudflare STUN and may reveal your network address to other players. Use a nickname. The service processes room access keys, temporary invites, player names, pseudonymous identifiers, connection setup messages and match data. Share a private link only with people you trust. Anyone with it can join an unlocked room with space during its one-hour lifetime. **New link** invalidates the old one. Lock to prevent new joins, or remove a player using the roster.

For local Wi-Fi play the full source package includes an optional Node.js 24 server. **Manual connection** keeps the older direct pairing tools available.

## Operation Eclipse

Eight chapters take you through 49 sectors and 156 waves. Complete Chapter 8 to unlock Campaign Plus, retain your equipment, add Storm and Nova to the campaign and face shorter time limits and stronger opposition. Start a fresh chapter to apply the new rules. Select any map from the lobby to explore it without unlocking its campaign chapter first.

Auto graphics adjusts detail and resolution on WebGL devices. Choose Fast in Settings to reduce rendering work. Split screen shares the scenery, weather and effects between both views.

## Headquarters

Open Campaign → Headquarters. Spend credits from chapters, stars and intel files on armour, drone flight time, vehicle durability and ammunition. You can refund upgrades. Pick a starting weapon and select the first objective area. Checkpoints retain their route. The host chooses the campaign settings and difficulty. Each teammate can choose a weapon pair and a role. In Realistic, use green supply crates to heal and the drone to locate opponents. There are no respawns.

## Firing range and drones

Choose Campaign → Firing range to try all 12 ranged weapons, grenades and three drones without changing your progress. Switch weapons with Q. The Whisper pistol, crossbow, Arc-3 launcher and Kestrel marksman rifle unlock after Chapters 1–4 respectively.

Tap the map icon, press M (F2 on a shared keyboard), or hold LB/L1 and press D-pad left. Place up to five waypoints and choose Investigate or Patrol. Select Recall for an early return. The squad shares one drone. Press Z or D-pad left to launch it or switch between manual and automatic flight. Jump and crouch change altitude, aim zooms, vision changes the camera filter and fire tags nearby enemies. Scout, Guardian and Falcon last up to 60, 50 and 40 seconds before upgrades, including the return flight. Guardian and Falcon can use Special to disrupt. Falcon fires 12 manual shots and uses Mark for tagging. Try all three models in the firing range.

## Finding your objective

The minimap shows the whole arena, with north at the top. On foot, follow the **cyan route** around obstacles. The cyan arrow shows the next turn and its distance. The **orange diamond** marks your destination. The **orange arrow** below the map points directly toward your objective.

| Map | Size |
| --- | --- |
| Iron Harbour | 172 × 172 m |
| Frozen Base | 188 × 188 m |
| Shadow City | 196 × 196 m |
| Red Canyon | 192 × 192 m |
| Coral Bay | 176 × 176 m |
| Ghost Forest | 194 × 194 m |
| Black Summit | 200 × 200 m |
| Eclipse Foundry | 204 × 204 m |

Training stays compact. The game checks that ground objectives connect to the starting area. As you move, it activates nearby scenery in 24 m sections. Major cover and collision checks stay active everywhere, even offline.

Refresh all devices before joining to load the same game version.

## Campaign

Choose **Campaign** and select **Solo**, **Split screen** or **Online**. In solo and split screen, press **Deploy** after the briefing. In a room, ready up and the host starts the squad together. Clear each wave and hold the orange circle. You keep capture progress when you move to cover. Fresh runs randomize routes, guard positions and enemy squads. Checkpoints keep the same route in the same browser when storage is available.

| Chapter | Waves | Time limit | Objective | Reward |
| --- | ---: | --- | --- | --- |
| 1 · The Recruit | 6 | None | Rescue a captive, escort a convoy and destroy the radar | Shotgun, drone and larger magazines |
| 2 · Behind Enemy Lines | 9 | 16 min | Infiltrate Frozen Base, restore the radios and survive the helicopter | Sniper rifle, scope and suppressor |
| 3 · Blackout | 11 | 20 min | Upload the codes and defeat Warden | RPG, Aureus, gold finish and Viper |
| 4 · Iron Divide | 18 | 23 min | Break through three tank positions in Red Canyon | Atlas-72 machine gun |
| 5 · Leviathan | 24 | 26 min | Hack the jammer, fight five tanks and escape Coral Bay | Endless mode and Ghost Forest |
| 6 · Under the Canopy | 24 | 29 min | Scan the forest beacon by drone or approach on foot, rescue the guide and escort the convoy | Falcon armed drone |
| 7 · Dead Frequency | 29 | 33 min | Reboot both relays within 40 seconds and secure extraction | One extra rocket |
| 8 · Operation Eclipse | 35 | 39 min | Disable Umbra, survive two signal blackouts and escape in 155 seconds | Campaign Plus, Storm and Nova |

Only RPG rounds damage tanks. Leave the red circle before impact. If you run out of rockets, three more arrive after nine seconds. Use the shared drone within 18 meters of the jammer and during boss fights to drop the shield for ten seconds. Umbra briefly jams the signal at two health thresholds. Wait for a new scan before firing. Chapter 4 allows three respawns per sector and chapters 5–8 allow two. In Standard, each additional teammate adds a shared respawn in those chapters. Resume the last checkpoint if you run out.

## Field guide

Stay within 13 m of the convoy to move it. Destroy radar dishes with gunfire or scan beside them. Use the green cross on the map to refill ammunition and the blue diamond to find your armored car. Press the drone key again during a scan to fly the drone and fire to mark targets. Watch for red impact zones during extraction.

Find 49 intel files and open the service record from your badge to see medals, weapon mastery and daily and weekly goals. Veteran increases incoming damage by 38% and allows one shared respawn per sector. Complete Chapter 5 to unlock Endless.

## Controls

| Action | Keyboard | Shared keyboard P1 / P2 | Xbox or PS5 |
| --- | --- | --- | --- |
| Fire | Left mouse or F | F / Enter | RT or R2 |
| Aim | Right mouse or left Ctrl | Left Ctrl / right Ctrl | LT or L2 |
| Reload | R | R / right Shift | X or □ |
| Jump or climb | Space | Space / slash | A or ✕ |
| Crouch or descend | C | C / semicolon | B or ○ |
| Special | E | G / period | RB or R1 |
| Sprint | Shift | Shift / Numpad 8 | Full stick forward in campaign, left stick click elsewhere |
| Quick play camera | V | V / backslash | LB or L1 |
| Map or flight plan | M or F2 | F2 | Hold LB or L1 and press D-pad left |
| Switch weapon | Q | T / comma | Y or △ |
| Knife | B | B / M | Right stick click |
| Grenade | H | H / N | D-pad up |
| Recon drone | Z | Z / O | D-pad left |
| RPG toggle | X | X / K | D-pad down |
| Interact or hold to revive | I | L / I | LB or L1 |
| Go prone | U | U / J | Left stick click |
| Night or thermal vision | Y | Y / ] | D-pad right |
| Mark target | G | 1 / apostrophe | View or Create |
| Campaign camera | V | V / backslash | Aim + LB or L1 |

Use WASD or the arrow keys to move. Press R to reload and P to pause. Tap the three dots to access secondary actions in the campaign. Open **Settings → Controls** to choose a mode, view the current bindings or reassign a key. On a shared keyboard, P2 uses the up and down arrows for movement, left and right arrows to turn and Numpad 7 and 9 to strafe. On touch-only devices choose **Play on two devices** or connect two controllers.

## Testing the source package

Unzip the [source package](https://github.com/slimx-games/project-strike/releases/download/v7.0.1/Team-313.zip) and run these commands with Node.js 24 or later from the extracted directory.

```sh
node precision-check.cjs
node series-check.cjs
node rooms-check.cjs
node campaign-check.cjs
node road-check.cjs
```

The first test covers hit geometry, aim assistance and feedback. The second simulates chapter victories in two- and four-player rooms, checks all seven transitions and tests interruptions. The third covers other modes and room recovery. The fourth runs the eight chapters with scripted combat and checks a fresh load of a Chapter 5 save. The fifth checks the features from 6.3 through 7.0. They run locally against the packaged game and room code. Physical controllers, real tablet frame rates and internet latency need separate live checks.

To run all 17 suites from Bash, use the following loop in the same folder.

```bash
for test in road-check evolution campaign-check updates lastlight-check team-check input-check quality-check precision-check series-check navigation-check rooms-check route-check checkpoint clarity-check upgrade-check check
do
  node --unhandled-rejections=strict "$test.cjs" || exit 1
done
```

## Credits

The HTML file includes the game, artwork, Three.js, the QR encoder by Kazuhiko Arase and fonts, including the license notices for Three.js, Barlow Condensed and Inter.
