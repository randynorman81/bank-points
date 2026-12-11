Game library for the Play page (play/index.html).

Adding games
1. Drag .nes files onto the Play page. Each file gets its own card in that
   browser's library. Remove a card with the x on it.
2. Site games: put a public-domain or homebrew .nes file in this folder, then
   add an entry to games.json (keep the square brackets):

   [
     { "title": "Game Name", "file": "game-file.nes", "note": "Short description", "cover": "../play/covers/game-file.jpg" }
   ]

   "title" is the name shown on the cover. "file" must match the .nes file name exactly.
   "note" and "cover" are optional. "cover" is a picture file (jpg, png or webp).

Box art
- Drop a picture onto a game's card to set its box art in that browser.
- Or set "cover" in games.json for a site game.

Only add games and pictures you have the right to share. Commercial NES games and
their box art are copyrighted, so use your own homebrew art.
