# Team 313 campaign roadmap

Reviewed against the [6.1 release](https://github.com/slimx-games/project-strike/releases/tag/v6.1) on 29 December 2026.

**Goal for 7.0** — Make all eight chapters worth replaying with a squad. A player should be able to explain why a shot landed, why a patrol found them and what their team can try differently next time.

## Release review for 7.0

| Area | Evidence | Still to verify |
| --- | --- | --- |
| Eight chapters | Scripted solo and two-player objectives, 49 sectors and 156 waves. Reloaded a solo checkpoint in Chapter 5. | Full unassisted solo and co-op playthroughs for pacing and difficulty |
| Rooms | Two- and four-player transitions, host changes, seat recovery, reordered inputs and interrupted countdowns in automated tests. Browser clients reached the next sector together through the hosted room service. | Separate physical devices on mixed networks and a live voice call |
| Controls and languages | Input simulations, control screens in Dutch, English and Arabic, and a check of guest weapon previews against host state | Physical PS5 and Xbox controllers, native-speaker review and blind listening tests |
| Frame time | Bounded P50 and P95 counters and a repeatable CPU rendering comparison | Sustained hardware and thermal results on iPad |

The 6.9 browser trial used one Chromium session with a tablet view at 820 × 760 and three phone views at 390 × 844. The four clients shared the same machine and used software rendering. In roughly a minute of play the host recorded P50 and P95 frame times in the 500+ ms bucket. Two guest weapon changes took 2.94 s and 2.80 s to confirm. All four advanced together after a scripted sector clear. This setup missed the performance target. A short browser trial cannot establish sustained tablet performance.

In a follow-up 7.0 test, two touch layouts ran side by side in Chromium with the hosted relay and CPU rendering. The phone recorded the following during 48 seconds of gameplay, including startup. The four weapon changes included two simulated actions and two clicks on the on-screen Switch button. Both clients reached Chapter 4 after a scripted Chapter 3 victory.

| Phone measurement | Median | P95 |
| --- | ---: | ---: |
| Frame time | 67 ms | 500+ ms |
| Relay round trip | 323 ms | 764 ms |
| Weapon command confirmation | 1,488 ms | 1,938 ms |

The phone reported 15 median FPS, 28.3% of frames within 40 ms and zero expired commands. The local weapon preview can start before confirmation. It does not shorten the server round trip. The two trials used different numbers of clients, so the timings cannot establish an improvement between releases.

For device acceptance, use four physical devices, Auto graphics, FPS enabled and a private campaign. Record the model, OS, browser, host, network path and room size. At five and thirty minutes, pause and record frame P50 and P95, the longest frame, stalls, peer or relay round trips, confirmed action times, expired actions and any touches that never registered. Note changes in heat and brightness and repeat with a different host. The target is a median of at least 30 FPS and at least 95% of frames within 40 ms. Check that the host actually applies every confirmed swap.

## Historical baseline

| Topic | What 6.1 actually does |
| --- | --- |
| Campaign | Eight chapters on eight maps. The 49 sectors contain 6, 9, 11, 18, 24, 24, 29 and 35 waves by chapter, 156 in total. |
| Online play | Two to four for the chapter campaign. Duels have two players. Team and free-for-all rooms have up to eight seats. Only the latter two modes allow new arrivals during play. |
| Continuity | Ready up in a room. After victory the host selects Next chapter and guests ready up again. Return to lobby disconnects. Refresh can recover a reserved seat. |
| Saves | The chapter campaign records unlocks and checkpoints in browser storage when available. Kestrel Valley uses separate online saves and a private recovery key. An invitation shares room access, not a save. |
| Roles | Ali, Hashim, Hadi and Noor default by seat to Assault, Recon, Engineer and Medic. Players can change roles. Squad leader is a proposal for Ali. |
| Controls | Separate aim sensitivity, device sensitivity, button remapping, toggle aim and multiple weapon pairs already exist. |
| World | Standard maps span roughly 172–204 m per side before boundary margins. Kestrel Valley spans 412 m. The game already streams scenery and varies level of detail. |

The supplied review simulated a Chapter 1 victory. It did not document a full online playthrough. Keep automated transitions, browser playtests and physical device checks separate when reporting progress.

## First milestone · 6.2

The draft predates the 6.1 controls release. Complete its remaining precision work alongside campaign continuity in 6.2.

- Compare the same Pulse shots at 30 m against a stationary, standing opponent at eye height. The 6.1 implementation accepts a 0.63 m horizontal miss without assistance and a 1.73 m miss with assistance. Reject both. Verify centred hits, posture, cover and the point shown by the tracer.
- Let players choose aim assistance. A near miss corrected by the game must not receive the direct headshot bonus. Show the outcome in the firing range.
- Test each of the seven chapter transitions with two and four players. Carry the room forward only when everyone has reached the results. Allow any member to stop the countdown. Keep a manual ready check after an interruption. Stop at a defeat or Chapter 8.
- Preserve the existing save formats. Report network round-trip times separately from the delay before an action is confirmed. Use real iPad and controller trials before making a hardware performance claim.

## Release log

- **7.0.1** Fixed a first-person equipment rendering error and added CPU and WebGL canvas regression checks. Physical two-device testing remains open.

- **7.0** Campaign and co-op review. See the [player guide](README.md) for controls and details.
- **6.9** Adaptive rendering and room diagnostics. See the [player guide](README.md) for controls and details.
- **6.8** Squad leader and portable checkpoints. See the [player guide](README.md) for controls and details.
- **6.7** Missions that respond to the squad. See the [player guide](README.md) for controls and details.
- **6.6** Shadow City signal exchange. See the [player guide](README.md) for controls and details.
- **6.5** Sound and weapon handling. See the [player guide](README.md) for controls and details.
- **6.4** Movement and vaults. See the [player guide](README.md) for controls and details.
- **6.3** Enemy squads and last sightings. See the [player guide](README.md) for controls and details.
- **6.2** Shooting precision and shared campaign countdowns. The room service and two browser clients were tested with simulated wins.

## Delivery sequence and acceptance goals

| Milestone | Work | Validation goal |
| --- | --- | --- |
| 6.2 | Shooting precision, recoil, reload motion and continuous private campaigns | Repeatable target tests, uninterrupted chapters, manual fallback, old clients and refreshed seats |
| 6.3 | Scouts investigate, commanders share last known sightings, assault units flank, medics and engineers support | Patrols lose contact after cover breaks sight. Test blocked paths and interrupted calls. |
| 6.4 | Weighted starts and stops, feet on slopes, vaults, leaning, injury and vehicle transitions | Check slopes and low ceilings in first person, third person and split screen. |
| 6.5 | Distinct weapon handling, directional footsteps, surface cues, indoor echoes, radio and vehicle audio | Blind tests distinguish nearby threats and materials. Check stereo and mono playback. |
| 6.6 | One denser existing map with interiors, stairs, rooftops, alternate routes and breakable entrances | Validate reachable objectives and exits for players and bots before scaling up. |
| 6.7 | Branching objectives, weather, recovery periods, consequences that return in later chapters | Reproduce both routes from the same seed. Show why the mission changed. Ensure an accessible exit. |
| 6.8 | Squad leader option, coordinated roles, shared campaign checkpoints, recovery and team achievements | Rejoin on another device. Verify ownership, interrupted writes and a single reward per clear. |
| 6.9 | Graphics and bandwidth budgets, profiling and device testing | Record device, OS, P50 and P95 frame times, round-trip times, thermal slowdown and dropped inputs during a sustained four-player session. |
| 7.0 | Eight-chapter release review | Complete the campaign manually in solo and co-op. Verify saves, host changes, controls and translations. |
| 7.1–7.4 | Consider the four chapter concepts below, one per release | Each prototype needs a distinctive mechanic and a measured performance budget. |
| 8.0 | Consider connecting campaign outcomes with the expanded world | Verify continuity and save migration before combining worlds. |

### Example mission branch under consideration

```mermaid
flowchart TD
    A["Enter the district"] --> B["Reconnaissance"]
    B --> C["Stay undetected"]
    B --> D["Raise the alarm"]
    C --> E["Rescue the captive"]
    D --> F["Reinforcements arrive"]
    F --> E
    E --> G{"Is extraction blocked?"}
    G -->|No| H["Helicopter pickup"]
    G -->|Yes| I["Alternate exit"]
    H --> J["Next chapter"]
    I --> J
```

A rescued engineer might open a route in the next chapter. A destroyed bridge might close one. These are design examples. Each branch needs a fallback that can be finished without a particular operator.

## Scale and priorities

Four proposed map categories are compact (150 m square), tactical (350 m square), vehicle (700 m square) and open world (1.5 km square). These are prototype targets. Compare travel time, cover, frame time and memory with the existing layout before enlarging any map. Keep campaign squads at four. Only consider 12–16 competitive seats after eight-player networking is reliable.

Suggested allocation of development effort, subject to playtests and reliability findings.

| Area | Share |
| --- | ---: |
| Enemy and mission behaviour | 25% |
| Combat and controls | 20% |
| Visuals, movement and audio | 20% |
| Networking and synchronization | 15% |
| Maps and interaction | 10% |
| New chapters | 10% |
| **Total** | **100%** |

| Proposed chapter | Setting | Mechanic to prototype |
| --- | --- | --- |
| 9 · Silent Horizon | Coastal city at night | Multi-floor infiltration under changing light |
| 10 · Broken Passage | Mountain railway | Rescue on moving terrain and in tunnels |
| 11 · Rising Tide | Flooded industrial district | Boats and water levels that change the route |
| 12 · Last Signal | Interconnected island | Cooperative finale with different outcomes |

## References and scope

- [Open combat missions](https://www.callofduty.com/blog/2023/08/call-of-duty-modern-warfare-III-campaign-deep-dive-open-combat-missions-intel) illustrates alternative approaches to an objective.
- [Special Ops progression](https://www.callofduty.com/blog/2022/10/call-of-duty-modern-warfare-II-launch-progression-overview-ranks) describes roles and performance rewards.
- [Valve on adaptive pacing](https://cdn.akamai.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf#page=78) explains how to vary the timing of encounters while keeping their difficulty separate.

These references inform the design principles. Team 313 uses its own characters, locations and missions. Chapters 9–12 and releases after 7.0 remain proposals.
