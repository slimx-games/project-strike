# Project Strike 3.0

[Play in your browser](https://slimx-games.github.io/project-strike/) or download `index.html` and open it locally on a desktop. No game account is required. Choose English, Dutch or Arabic from the globe in the lobby.

## Operation Eclipse

Eight chapters take you through 49 sectors and 156 waves. Complete Chapter 8 to unlock Campaign Plus, retain your equipment, add Storm and Nova to the campaign and face shorter time limits and stronger opposition. Start a fresh chapter to apply the new rules. Select any map from the lobby to explore it without unlocking its campaign chapter first.

Auto graphics adjusts detail and resolution on WebGL devices. Choose Fast in Settings to reduce rendering work. Split screen shares the scenery, weather and effects between both views.

## Headquarters

Open Campaign → Headquarters. Spend credits from chapters, stars and intel files on armour, drone flight time, vehicle durability and ammunition. You can refund upgrades. Pick a starting weapon and select the first objective area. Checkpoints retain their route. The host chooses the squad loadout and difficulty. In Realistic, use green supply crates to heal and the drone to locate opponents. There are no respawns.

## Firing range and drones

Choose Campaign → Firing range to try all 12 ranged weapons, grenades and three drones without changing your progress. Switch weapons with Q. The Whisper pistol, crossbow, Arc-3 launcher and Kestrel marksman rifle unlock after Chapters 1–4 respectively.

Tap the map icon, press M (F2 on a shared keyboard), or hold LB/L1 and press D-pad left. Place up to five waypoints and choose Investigate or Patrol. Select Recall for an early return. The squad shares one drone. Press Z or D-pad left to launch it or switch between manual and automatic flight. Jump and crouch change altitude, aim zooms, vision changes the camera filter and fire tags nearby enemies. Scout, Guardian and Falcon last up to 60, 50 and 40 seconds before upgrades, including the return flight. Guardian and Falcon can use Special to disrupt. Falcon fires 12 manual shots and uses Mark for tagging. Try all three models in the firing range.

## Finding your objective

The minimap shows the whole arena, with north at the top. On foot, follow the **cyan route** around obstacles. The cyan arrow shows the next turn and its distance. The **orange diamond** marks your destination. An **orange crosshair** marks a target you can attack from a distance.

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

Refresh the page before playing together so everyone uses version 3.0.

## Campaign

Choose **Campaign** and select **Solo**, **Split screen**, **Two devices** or **Online squad**. Press **Deploy** after the briefing. Clear each wave and hold the orange circle. You keep capture progress when you move to cover. Fresh runs randomize routes, guard positions and enemy squads. Checkpoints keep the same route in the same browser when storage is available.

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
| Fire | Mouse or F | F / Enter | RT or R2 |
| Switch weapon | Q | T / comma | Y or △ |
| Knife | B | B / M | Right stick click |
| Grenade | H | H / N | D-pad up |
| Recon drone | Z | Z / O | D-pad left |
| RPG toggle | X | X / K | D-pad down |
| Interact or hold to revive | I | L / I | LB or L1 |
| Go prone | U | U / J | Left stick click |
| Night or thermal vision | Y | Y / ] | D-pad right |
| Mark target | G | 1 / semicolon | View or Create |
| Campaign camera | V | V / backslash | Aim + LB or L1 |

Use WASD or the arrow keys to move. Press R to reload and P to pause. Touch buttons appear as equipment unlocks. See **Settings** for more controls.

## Online squad for 2–4 players

1. Open **Campaign → Online squad** on each device. The host chooses a chapter and selects **Create room**.
2. Share the six digits privately. Guests select **Join**, enter the digits and select **Connect**.
3. When everyone appears, the host selects **Deploy squad**. Everyone selects **Deploy**. Keep the host tab active.

Two players capturing together increase capture speed by 35%. Interact beside a teammate to share 20 rounds or hold for two seconds to revive them before the 12-second countdown ends.

Online squad loads PeerJS from jsDelivr when connecting. PeerJS pairs devices and gameplay uses direct WebRTC. This mode is experimental. Restricted networks can prevent direct pairing. If the connection times out, try split screen or the optional local network server in the full offline package. GitHub Pages serves the static game.

## Split screen and Two devices

Split screen supports a shared keyboard or controllers. For two devices the host selects **Create room** and shares the invitation privately. The other player selects **Join**, pastes the invitation, chooses **Connect**, and sends the reply back to the host. The host pastes the reply and chooses **Connect**. Both players choose **Deploy**.

Two-device mode uses a direct WebRTC connection with Cloudflare STUN. Some networks block direct connections. Two devices uses a separate invitation and reply on this site.

## Credits

The HTML file includes the game, artwork, Three.js and fonts, including the license notices for Three.js, Barlow Condensed and Inter.
