Game library for the Play page (play/index.html).

Adding games
1. Drag .nes files onto the Play page. Each file gets its own card in that
   browser's library. Remove a card with the x on it.
2. Site games: put a public-domain or homebrew .nes file in this folder, then
   add an entry to games.json (keep the square brackets):

   [
     { "title": "Game Name", "file": "game-file.nes", "note": "Short description", "cover": "covers/game-file.png" }
   ]

   "title" is the name shown on the cover. "file" must match the .nes file name exactly.
   "note" and "cover" are optional.
   "system" is optional: "nes" (the default), "snes" for .sfc/.smc files, or "n64"
   for .z64/.n64/.v64 files. Put the game file in this folder as usual.

Box art (cover pictures)
- For everyone on the site: save the picture in play/covers/ (jpg, png or webp)
  and set "cover" to "covers/your-file.png" in that game's entry above.
- Just for you, in your browser: drop the picture onto the game's card.

Only add games and pictures you have the right to share. Commercial NES games and
their box art are copyrighted, so use your own homebrew art.
