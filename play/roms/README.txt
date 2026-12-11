Game library for the Play page (play/index.html).

Two ways to add games:

1. Drag .nes files onto the Play page. Each file gets its own card in that
   browser's library. Remove a card with the x on it.

2. Site games: put a public-domain or homebrew .nes file in this folder, then
   add an entry to games.json (keep the square brackets):

   [
     { "title": "Game Name", "file": "game-file.nes", "note": "Short description" }
   ]

   "title" is the name shown on the cover. "file" must match the .nes file name exactly.
   "note" is optional.

Only add games you have the right to share. Commercial NES games are copyrighted.
