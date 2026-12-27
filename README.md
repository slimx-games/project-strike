# Project Strike

A browser game with five maps, three campaign chapters, two bonus missions and two-player co-op. Choose English, Dutch or Arabic from the globe in the lobby.

## Play

Open `index.html` in a recent desktop browser or visit the GitHub Pages site. Choose **Campaign** and select **Solo**, **Split screen** or **Two devices**. Press **Deploy** after the briefing. Progress saves in the same browser on the same device when storage is available.

## Co-op

Split screen supports a shared keyboard or controllers. For two devices, the host selects **Create room** and shares the invitation privately. The other player selects **Join**, pastes the invitation, chooses **Connect**, and sends the reply back to the host. The host pastes the reply and chooses **Connect**. Both players choose **Deploy**.

The two-device mode uses a direct WebRTC connection with Cloudflare STUN. Some networks may block direct connections. GitHub Pages serves the static game. The six-digit local room server runs separately.

## Controls

Use WASD or the arrow keys to move. Fire with the mouse or F. Use Q to swap weapons, R to reload, B for the knife, H for unlocked grenades, and P to pause. See **Settings** for controller and touch controls.

## Credits

The HTML file includes the game, artwork, Three.js and fonts, including the license notices for Three.js, Barlow Condensed and Inter.
