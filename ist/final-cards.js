/* Every fact on ist/final-study-guide.html, used by all the review games and the teacher dashboard.
   One row: [group, term, meaning, real-world example or analogy]. Wrong choices come from the same group,
   so each group needs at least 4 rows. Add new rows at the END of a lesson: the id is lesson + position. */
(function () {
"use strict";
var LESSONS = [
["1.1","The CIA Triad",[
 ["pillar","Confidentiality","Only the right people can see it","A diary with a lock on it"],
 ["pillar","Integrity","It has not been changed by someone who shouldn't touch it","The safety seal on a bottle of medicine"],
 ["pillar","Availability","It works and can be reached when you need it","Water coming out when you turn on the kitchen faucet"],
 ["pillar","Failure of integrity","A grade is altered or a photo is faked","Someone edits a screenshot to change what you said"],
 ["pillar","Confidentiality tools","Passcodes, private accounts, 2FA and encrypted messaging","Setting your Instagram to private so only approved followers see it"],
 ["secattack","Ransomware","Locks files until money is paid","A stranger padlocks your locker and sells you the key"],
 ["secattack","DDoS attack","Floods a site with fake traffic","Hundreds of fake customers jam a store door so real ones can't get in"],
 ["secattack","Equifax breach (2017)","Data on about 147 million people was exposed","A credit company lets strangers read millions of private files"],
 ["secattack","Deepfake","A faked video or photo that attacks integrity","A video shows your principal saying words they never said"],
 ["pillar","Integrity tools","Version history and verified accounts","Checking a document's history to see who changed a sentence"],
 ["pillar","The question integrity asks","\"Is it accurate?\"","Double-checking that your report card shows the grades you really earned"],
 ["pillar","The question confidentiality asks","\"Is it secret?\"","Wondering who else can read the note you passed"],
 ["pillar","The question availability asks","\"Is it there when I need it?\"","Hoping the school website loads the night your work is due"]
]],
["1.2","OSINT and public records",[
 ["osint","OSINT","Gathering information from public sources without hacking","Learning someone's team and school just by reading their public posts"],
 ["osint","The five OSINT sources","Search engines, social media, public records, news and archives, people-search sites","A researcher checks Google, TikTok, court files, old newspapers and Spokeo"],
 ["osint","Wayback Machine","An archive that keeps old copies of web pages","You delete a web page, but a saved snapshot of it is still online"],
 ["osint","Good uses of OSINT","Journalists, law enforcement and cybersecurity professionals","A reporter checks public photos to confirm a news story"],
 ["osint","Bad uses of OSINT","Scammers and stalkers","A stranger studies your posts to figure out when you are home alone"],
 ["osint","Everyday uses of OSINT","Employers, dates and friends looking you up","A manager searches your name before offering you a job"],
 ["harm","Spear phishing","A fake message built from real details about you","A fake text from \"Coach\" that mentions your real practice time"],
 ["harm","Doxxing","Publishing private information to harass someone","Posting a classmate's home address online during an argument"],
 ["harm","EXIF data","Hidden data in a photo file, which can include GPS location","A dog picture quietly tells where your backyard is"],
 ["harm","Harmless posts adding up","Small details reveal where you are and your likely security answers","Your pet's name, birthday and school together let someone guess a password"],
 ["records","Police blotter","Public log of arrests and calls for help, published by police and newspapers","The \"last night's calls\" column in the town paper"],
 ["records","Blotter warning","An arrest is not a conviction, and mistakes can stay online","A wrong name is printed, and it still shows up after the correction"],
 ["records","Sex offender registry","Government database with name, photo, address and offense that anyone can search","Parents look up their street before a child walks to a friend's house"],
 ["records","Data aggregators","For-profit companies that combine information into one profile and sell it","One website lists your address, phone number and relatives, for a fee"],
 ["records","Public records","Buying a house, marriage, voting and speeding tickets","Paperwork from a courthouse that anyone may request"],
 ["records","Social media scraping","Bots that copy bios, friends lists and tagged posts","A program photocopies everyone's profile page overnight"],
 ["records","Bought data","Information purchased from apps and brokers","A free game sells your details to a company you never heard of"],
 ["records","Problems with profiles","They can be wrong, mix up people with similar names and be hard to remove","Another person with your name has a ticket, and it shows on your profile"],
 ["records","Defense against OSINT","Know what can be found about you and choose what you share","Searching your own name before a college does"],
 ["records","People-search site examples","FastPeopleSearch, Spokeo and Whitepages","Websites that offer to \"find anyone\" by name"]
]],
["1.3","Police and the 4th Amendment",[
 ["police","Police CAN lie about evidence","Claiming your DNA or fingerprints were found when they weren't","\"We have your prints on the door,\" but there are none"],
 ["police","Police CAN blame a friend","Saying your friend already accused you, even if untrue","\"Your buddy told us it was all you,\" but the buddy said nothing"],
 ["police","Police CAN go undercover","Posing as someone else without saying they are police","A \"new buyer\" in a chat is really an officer"],
 ["police","Hope of benefit","An illegal promise of a lighter sentence for talking","\"Tell me and you'll go home tonight\""],
 ["police","Fear of injury","An illegal threat used to make you talk","\"Talk, or things will get rough for you\""],
 ["police","Stop questioning rule","Police cannot keep asking after you clearly invoke your rights","The game clock stops once you call an official timeout"],
 ["rights","Magic words","\"I am invoking my right to remain silent, and I want a lawyer.\"","The exact sentence that ends an interrogation"],
 ["rights","After invoking your rights","Stop talking, or you can lose the protection","Hanging up and then calling back to keep chatting"],
 ["rights","Searches at school","Administrators have lower search rules than police","An assistant principal may check a backpack when a police officer might need more"],
 ["rights","Traffic stop","You owe ID, registration and insurance","An officer pulls you over and you hand over three things"],
 ["rights","Police at your door","You do not have to let them in without a warrant","A knock comes, and you talk through the closed door"],
 ["rights","Plain view","Once police are inside, things they can see may be used","Something illegal is left out on the coffee table"],
 ["rights","Warrant","Permission signed by a judge","A signed permission slip, but from the court"]
]],
["1.4","Your phone's invisible footprint",[
 ["trace","The pattern in these cases","People hid the obvious and were caught by data they never thought about","Wearing gloves but leaving your phone's location on"],
 ["trace","Metadata","Data about data, such as who saved a file or where a photo was taken","The postmark on an envelope, not the letter inside"],
 ["trace","Dennis Rader (BTK)","Exposed by metadata in a file on a floppy disk","A disk sent to police carried the hidden name of who saved the file"],
 ["trace","Bryan Kohberger","Cell-tower records with a gap, DNA and car video","A phone goes silent for exactly the hours that matter"]
]],
["1.5","Password security",[
 ["pwattack","Entropy","How unpredictable a password is","A lock with more dials and more numbers is harder to guess"],
 ["pwattack","Brute-force attack","Trying every possible combination","Spinning a bike lock from 0000 to 9999"],
 ["pwattack","Dictionary attack","Starting from real words and leaked passwords with small changes","Trying \"football\", then \"Football1\", then \"f00tball\""],
 ["pwattack","Leetspeak","Look-alike swaps like P@ssw0rd that cracking tools check for","A fake mustache that fools nobody"],
 ["pwattack","Keylogger","Software that secretly records what you type","Someone invisible reading over your shoulder"],
 ["pwdefense","Multi-factor authentication","A second proof it is you, beyond the password","A bank asks for your card and also your PIN"],
 ["pwdefense","Passphrase","A long set of unrelated words","purple-canoe-waffle-ladder"],
 ["pwdefense","Password manager","Makes and stores a different random password for every site","A locked key cabinet with a separate key for every door"],
 ["pwdefense","Never reuse passwords","One leak should not open your other accounts","Not using one key for your house, car and locker"],
 ["pwattack","Raising entropy","Make it longer and use more kinds of characters","Adding more dials to a combination lock"]
]],
["1.6","Online tracking",[
 ["layers","Hardware layer","Sensors built into the phone","The eyes and ears of the device"],
 ["layers","Software layer","Apps and the permissions you give them","A flashlight app asking to use your microphone"],
 ["layers","Market layer","Data brokers who buy and sell your information","A warehouse where your habits are bought and resold"],
 ["sensor","LiDAR","Focuses the camera, but can map a room in 3D","A tape measure that sketches your whole bedroom"],
 ["sensor","Barometer","Tells 911 your floor, but shows where in a building you are","Knowing you're on the third floor, not just at the address"],
 ["sensor","TrueDepth camera","Runs Face ID, but can read expressions","Something that notices you smiled at an ad"],
 ["sensor","Ambient light sensor","Dims the screen, but shows if you're in bed or outside","The phone can tell your lights just went off"],
 ["sensor","Accelerometer","Detects crashes, but can know you by your walk","Recognizing a friend by their footsteps"],
 ["layers","Instagram DM change (2026)","The optional end-to-end encryption was removed","A sealed envelope option taken away from your messages"],
 ["private","Ad auction","Your data goes to many bidders in a split second, and losers may keep it","An auction where everyone who bid walks home with a photo of you"],
 ["private","Warrant loophole","Agencies can buy location data from brokers","Buying a copy of a diary instead of asking a judge to open it"],
 ["private","Protect yourself on your phone","Turn off precise location, motion tracking and app tracking, and review permissions","Closing the blinds and checking who has a spare key"],
 ["private","Incognito mode","Hides history from others on your device, not from websites","Erasing the family computer's history while the store still sees you shop"],
 ["private","Browser fingerprinting","Identifies you by your device's details, even without cookies","Recognizing a car by its dents instead of its license plate"]
]],
["1.7","Copyright and ethics",[
 ["copyright","Copyright","Automatic the moment you create original work","Your doodle is yours the second you draw it"],
 ["copyright","Protected by copyright","Songs, photos, writing, art, code and videos","The beat you made last night"],
 ["copyright","Not protected by copyright","Facts, ideas alone, short phrases, methods and game rules","\"Water boils at 212 degrees\" or the rules of tag"],
 ["copyright","Derivative work","A remix made from an original","Making a new mix out of someone's song"],
 ["copyright","Owner's rights","Copy, share, display, perform and remix","Only the band decides who may play their song at a show"],
 ["copyright","Fair use factors","Why you use it, what kind of work, how much, and whether it hurts sales","The four questions asked before using a clip in your video"],
 ["copyright","Transformative use","Adding new meaning or purpose instead of just copying","Turning a movie clip into a critical review"],
 ["copyright","Public domain","No one owns the copyright, such as very old work or U.S. government work like NASA photos","A park that belongs to everyone"],
 ["license","CC BY","Use it if you credit the creator","\"Take it, just say it's from me\""],
 ["license","CC BY-SA","Credit, and share your remix under the same license","\"Pass it on the same way you got it\""],
 ["license","CC BY-NC","Credit, and make no money from it","\"Use my art for your project, but don't sell shirts with it\""],
 ["license","CC0","The creator gave up all rights","A \"free, take it\" box on the curb"],
 ["copyright","Royalty-free","No payment each time, but not always free","Buying a ticket once for unlimited rides"],
 ["copyright","Plagiarism","Presenting work as your own; fixed by citing","Turning in a friend's essay with your name on it"],
 ["copyright","Copyright infringement","A legal violation that can happen even if you give credit","Uploading a whole movie and typing \"credit to the studio\""],
 ["copyright","Consequences of misuse","DMCA takedowns, muted videos, strikes, school discipline and lawsuits","Your video suddenly has no sound"],
 ["copyright","Getting a copyright","No form or symbol is needed","You owe no paperwork for the song you hummed into your phone and recorded"]
]],
["1.8","Hacking ethics",[
 ["homicide","First-degree murder","Killing that was planned","Crimes are sorted by intent: this one was thought out ahead"],
 ["homicide","Second-degree murder","Intentional killing that was not planned","Meant to do it, but did not plan it beforehand"],
 ["homicide","Voluntary manslaughter","Killing in the heat of the moment","A sudden burst of rage with no time to cool off"],
 ["homicide","Involuntary manslaughter","Reckless killing with no intent","Careless behavior ends a life by accident"],
 ["theft","Petty theft","Stealing something of low value","Taking a candy bar from a store"],
 ["theft","Grand theft","Stealing something of high value","Driving off with someone's car from an empty lot"],
 ["theft","Robbery","Taking from a person by force or threat","Someone demands your bag and shoves you"],
 ["theft","Burglary","Entering a building to commit a crime","Climbing through a window to take things"],
 ["access","White hat","Hacks with written permission and reports what is found","A locksmith you hired to test your locks"],
 ["access","Grey hat","Breaks in without asking but says they meant well","A stranger picks your lock to \"show you it's weak\""],
 ["access","Black hat","Breaks in to steal, damage or spy","A burglar picking a lock at night"],
 ["access","Green access","Authorized: permission given in writing first","A signed permission slip before the field trip"],
 ["access","Amber access","Grey area: no harm meant, but no official yes","Borrowing a sibling's bike without asking"],
 ["access","Red access","Unauthorized and illegal","Walking into a house you were never invited into"],
 ["access","The key hacking question","Did you have permission? Good intentions don't make it legal","\"I meant well\" does not excuse opening someone's mail"]
]],
["1.9","Common security problems",[
 ["websec","HTTPS","Encrypts the connection and confirms the site matches the address","A sealed envelope instead of a postcard"],
 ["websec","Plain HTTP","Sends text that others can read","Writing your password on a postcard"],
 ["websec","The padlock limit","It does not prove the site is honest","An armored truck can still be delivering to a crook"],
 ["websec","CAPTCHA","Test that tells computers and humans apart to slow bots","A bouncer checking you're a real person"],
 ["websec","Kinds of CAPTCHA","Distorted text, image grid, checkbox, invisible and slider puzzle","\"Click every square with a bus\""],
 ["factor","Something you know","A password","The secret knock for the clubhouse"],
 ["factor","Something you have","A phone or security key","Your house key in your pocket"],
 ["factor","Something you are","A fingerprint or face","Your friend recognizing you at the door"],
 ["factor","Surprise 2FA request","It means someone has your password","The doorbell rings because a stranger already got through your gate"],
 ["websec","OWASP","Publishes the Top 10 web security mistakes","A most-common-mistakes list for website builders"],
 ["websec","What CAPTCHA stands for","Completely Automated Public Turing test to tell Computers and Humans Apart","The long name behind the \"I'm not a robot\" box"],
 ["factor","Two-factor authentication (2FA)","Uses two factors to prove it is you","Needing both your ticket and your ID to get in"],
 ["websec","What OWASP stands for","Open Web Application Security Project","The group name behind the Top 10 list"]
]],
["3.1","The HTML skeleton",[
 ["lang","HTML","HyperText Markup Language: gives a page its structure","The frame and walls of a house"],
 ["lang","CSS","Cascading Style Sheets: controls how a page looks","The paint and decorations of a house"],
 ["lang","Element","Opening tag, content and closing tag together","A sandwich: bread, filling, bread"],
 ["lang","Closing tag","The tag with a slash that ends an element","The back cover that ends a book"],
 ["skeleton","<!DOCTYPE html>","First line that says this is modern HTML","The label on a box saying what kind of thing is inside"],
 ["skeleton","<html>","The outer container for everything","The whole backpack that holds all your stuff"],
 ["skeleton","<head>","Information about the page that is not shown on it","The information printed inside a book's front cover"],
 ["skeleton","<title>","Text on the browser tab","The name on a folder tab"],
 ["skeleton","<body>","Everything you see on the page","The part of a poster people actually read"],
 ["skeleton","<h1>","The biggest heading; use only one","A newspaper's front-page headline"],
 ["skeleton","<h2> to <h6>","Smaller headings; do not skip levels","Chapter and section titles under the main title"],
 ["skeleton","<p>","A paragraph","A block of text in an essay"],
 ["lang","Nesting","Putting tags inside other tags","Boxes packed inside bigger boxes"],
 ["lang","Whitespace insensitive","Extra spaces and Enter keys don't show on the page","Pressing the spacebar ten times and still seeing one gap"],
 ["lang","Container tag","A tag that holds other tags","A lunchbox that holds the smaller containers"]
]],
["3.2","The style attribute and colors",[
 ["style","Attribute","Extra instructions, written in the opening tag","The note stuck to a package telling how to handle it"],
 ["style","Inline styling","style=\"property: value;\" written inside a tag","Writing washing directions right on one shirt"],
 ["style","Colon in a style","Goes between the property and the value","\"Shirt: red\""],
 ["style","Semicolon in a style","Ends each value","The period at the end of each instruction"],
 ["style","color","Changes the color of the text","Changing the ink in your pen"],
 ["style","background-color","Changes the color behind the text","Changing the paper you write on"],
 ["style","Style on <body>","A background color here fills the whole page","Painting the entire wall, not one picture frame"],
 ["style","Color names","One word, such as tomato, teal or darkseagreen","The name printed on a crayon, with no spaces"],
 ["style","Chaining","More than one property in the same style attribute","One shopping list with several items"]
]],
["3.3","Text size, alignment and case",[
 ["textprop","font-size","Sets how big text is, like 28px","Zooming one headline so it shouts"],
 ["textprop","Pixel (px)","One tiny dot on the screen, used to measure size","One tile in a mosaic"],
 ["textprop","text-align","left, center or right; left is the default","Where you place a title on a poster"],
 ["textprop","text-transform","uppercase, lowercase or capitalize, without retyping","A button that flips caps lock after you've typed"],
 ["textprop","Visual hierarchy","The most important text is the biggest","A movie poster where the title is huge"],
 ["textprop","Regular text size","About 16px","The normal print size in a book"]
]],
["3.4","Editing tags",[
 ["edit","<strong>","Bold, important text","Pressing hard with your marker on a warning"],
 ["edit","<em>","Italic, emphasized text","Leaning on one word when you say it"],
 ["edit","<br>","A line break with no closing tag","Pressing Enter in a text message"],
 ["edit","<hr>","A horizontal line with no closing tag","Drawing a divider across your notebook page"],
 ["edit","<span>","Styles just part of a line; does nothing without a style","Using a highlighter on a few words"],
 ["edit","Inline element","Does not start a new line, like span","Coloring one word in a sentence without moving it"]
]],
["3.5","Google Fonts",[
 ["family","Serif","Letters with little feet; formal","The type in a printed novel"],
 ["family","Sans-serif","No feet; modern","Clean lettering on a phone app"],
 ["family","Monospace","Every letter the same width, like code","An old typewriter"],
 ["family","Cursive","Looks handwritten","A signature on a birthday card"],
 ["fontuse","Google Fonts <link>","Loads a font and goes in the head","Downloading a song before you can play it"],
 ["fontuse","font-family","Uses a font, with the name in single quotes","Pressing play on the song you downloaded"],
 ["fontuse","How many fonts","Use 2 to 4 on a page","An outfit with a few colors, not twelve"],
 ["fontuse","Heading and paragraph fonts","A bold display font for headings, an easy one for paragraphs","A flashy store sign with a plain, readable menu"],
 ["fontuse","Where to get a Google Font","fonts.google.com, then copy the link code into the head","Picking a book at the library and taking its checkout slip home"]
]],
["3.6","Borders",[
 ["border","border","Written as thickness, style, color","A picture frame: how wide, what design, what color"],
 ["border","Missing border style","No border shows without a word like solid","Ordering a frame without saying what kind"],
 ["border","Border styles","solid, dashed, dotted, double, groove and ridge","The different line designs on a coupon or certificate"],
 ["border","Thick border styles","double, groove and ridge need at least 3px","Two lines need room before you can see both"],
 ["border","One-side borders","border-top, border-right, border-bottom, border-left","Underlining a heading instead of boxing it"]
]],
["3.7","Images and the favicon",[
 ["img","<img>","Shows a picture and has no closing tag","Taping a photo onto a page"],
 ["img","src","The address of the picture","The directions to where the photo is stored"],
 ["img","alt","Describes the picture for screen readers or if it fails to load","Telling a friend on the phone what a photo shows"],
 ["img","Aspect ratio","Set width OR height so the picture keeps its shape","Stretching a photo one way makes faces look squished"],
 ["img","Pixels or percent","Pixels are an exact size; percent grows and shrinks with the page","A 12-inch ruler compared with \"half of the table\""],
 ["img","Royalty-free picture sites","Unsplash, Pexels, Pixabay and Wikimedia Commons; read the rules","A lending library with its own rules"],
 ["img","Save image as","Saves a picture file; the one to use","Keeping your own printed copy"],
 ["img","Copy image","Copies the picture itself","Photocopying the photo to your clipboard"],
 ["img","Copy image address","Copies the picture's web address","Writing down where a poster hangs instead of taking it"],
 ["filetype",".jpg / .jpeg","Best for photos; small files","A vacation snapshot that sends quickly"],
 ["filetype",".png","Sharp and can be see-through; logos and screenshots","A clear sticker of a team logo"],
 ["filetype",".webp","Not the best here; convert it to PNG","A video format your old player can't handle well"],
 ["filetype",".gif","Short animations with only 256 colors","A looping reaction clip"],
 ["img","Favicon","Tiny tab picture added with a link tag in the head","A team's mini logo on a jersey sleeve"],
 ["img","Good favicon design","Simple, bold shapes","A road sign you can read even when it looks tiny"]
]],
["3.8","Emojis and symbols",[
 ["emoji","Emojis are text","Characters, so no img, src or alt is needed","Typing a heart is like typing a letter"],
 ["emoji","Where to paste an emoji","Between the tags, never inside the angle brackets","Writing inside the card, not on the envelope's flap"],
 ["emoji","Sizing an emoji","font-size makes it bigger","Zooming in on one letter"],
 ["emoji","Coloring symbols","color changes symbols but not emojis","You can paint a plain star, but not a sticker"],
 ["emoji","Emojis across devices","They can look different, so use words too","The same smiley looks different on two phones"],
 ["emoji","How much to use emojis","Do not overdo it","Sprinkles on a cupcake, not the whole jar"]
]],
["3.9","Links",[
 ["link","<a>","The anchor tag; it needs a closing tag","A doorway from one page to another"],
 ["link","href","Hypertext reference: holds the link's address","The street address written on an envelope"],
 ["link","https://","What a web address to another site starts with","The country code you add to call far away"],
 ["link","Link to your own page","Needs only the file name, like about.html","Telling family \"the kitchen\" instead of your full address"],
 ["link","target=\"_blank\"","Opens in a new tab, for other websites","Opening a second window so you don't lose your place"],
 ["link","No target or _self","Uses the current tab, for your own pages","Turning the page in the same book"],
 ["link","href=\"#\"","A placeholder link","An \"under construction\" sign on a future door"],
 ["link","Good link text","Says where it goes, not \"click here\"","A road sign that names the town"],
 ["link","Picture link","Wrap the whole img tag inside an a tag","Turning a poster into a button"],
 ["link","Closing order","Close the inside tag first","Closing the small box before closing the big one"]
]],
["3.x","Spot the mistake",[
 ["fix","Missing quotes","style=color: red; needs quotes around the value","A sentence with speech and no quotation marks"],
 ["fix","Missing semicolon","color: red background-color: blue; needs a ; in the middle","Two instructions run together with no stop between them"],
 ["fix","Missing px","font-size: 20; needs a unit","Saying a board is \"20\" long without inches or feet"],
 ["fix","Style on the closing tag","</p style=...> is wrong; style the opening tag","Putting the shipping label inside the box"],
 ["fix","Unquoted two-word font","Bebas Neue needs single quotes around it","Two first names that need to be kept together"],
 ["fix","<img></img>","Wrong, because img has no closing tag","Adding a closing cover to a single sticker"],
 ["fix","href=\"www.site.org\"","Wrong, because https:// is missing","A phone number without its area code"],
 ["fix","target=\"blank\"","Wrong, because the underscore is missing","A password with one character left off"]
]]
];
// Flash cards use only these vocabulary words and their definitions.
var VOCAB = ["Confidentiality","Integrity","Availability","Ransomware","DDoS attack","Deepfake","OSINT","Wayback Machine","Spear phishing","Doxxing","EXIF data","Police blotter","Sex offender registry","Data aggregators","Public records","Social media scraping","Hope of benefit","Fear of injury","Plain view","Warrant","Metadata","Entropy","Brute-force attack","Dictionary attack","Leetspeak","Keylogger","Multi-factor authentication","Passphrase","Password manager","Hardware layer","Software layer","Market layer","LiDAR","Barometer","TrueDepth camera","Ambient light sensor","Accelerometer","Ad auction","Warrant loophole","Incognito mode","Browser fingerprinting","Copyright","Derivative work","Transformative use","Public domain","CC BY","CC BY-SA","CC BY-NC","CC0","Royalty-free","Plagiarism","Copyright infringement","First-degree murder","Second-degree murder","Voluntary manslaughter","Involuntary manslaughter","Petty theft","Grand theft","Robbery","Burglary","White hat","Grey hat","Black hat","Green access","Amber access","Red access","HTTPS","Plain HTTP","CAPTCHA","OWASP","Two-factor authentication (2FA)","HTML","CSS","Element","Closing tag","<!DOCTYPE html>","<html>","<head>","<title>","<body>","<h1>","<h2> to <h6>","<p>","Nesting","Whitespace insensitive","Container tag","Attribute","Inline styling","color","background-color","Chaining","font-size","Pixel (px)","text-align","text-transform","Visual hierarchy","<strong>","<em>","<br>","<hr>","<span>","Inline element","Serif","Sans-serif","Monospace","Cursive","Google Fonts <link>","font-family","border","<img>","src","alt","Aspect ratio",".jpg / .jpeg",".png",".webp",".gif","Favicon","<a>","href","https://","target=\"_blank\"","href=\"#\""];
// The bold words in the study guide are the main focus of every game. All other cards are the supporting facts that explain them.
var BOLD = ["Confidentiality","Integrity","Availability","Ransomware","DDoS attack","OSINT","Spear phishing","Doxxing","EXIF data","Police blotter","Sex offender registry","Data aggregators","Public records","Social media scraping","Bought data","Magic words","Warrant","Metadata","Multi-factor authentication","Passphrase","Password manager","Hardware layer","Software layer","Market layer","Warrant loophole","Incognito mode","Browser fingerprinting","Copyright","Derivative work","Transformative use","Public domain","Plagiarism","Copyright infringement","White hat","Grey hat","Black hat","The key hacking question","HTTPS","https://","CAPTCHA","Two-factor authentication (2FA)","Something you know","Something you have","Something you are","OWASP","HTML","<html>","CSS","Element","Nesting","Whitespace insensitive","Attribute","Inline styling","Chaining","Pixel (px)","Visual hierarchy","Inline element","Serif","Sans-serif","Monospace","Cursive","<head>","Aspect ratio","Save image as","Copy image","Copy image address","Favicon","Emojis are text","<a>","Good link text","Fair use factors","border","Hope of benefit","Fear of injury","Entropy","Brute-force attack","Dictionary attack","Leetspeak","Keylogger","LiDAR","Barometer","TrueDepth camera","Ambient light sensor","Accelerometer","CC BY","CC BY-SA","CC BY-NC","CC0","First-degree murder","Second-degree murder","Voluntary manslaughter","Involuntary manslaughter","Petty theft","Grand theft","Robbery","Burglary","font-family","Google Fonts <link>",".jpg / .jpeg",".png",".webp",".gif","Missing quotes","Missing semicolon","Missing px"];
var CARDS = [], TITLES = {};
LESSONS.forEach(function (l) {
  TITLES[l[0]] = l[1];
  l[2].forEach(function (r, i) { CARDS.push({ id: l[0] + "-" + (i + 1), lesson: l[0], unit: l[0].charAt(0), group: r[0], term: r[1], mean: r[2], real: r[3], bold: BOLD.indexOf(r[1]) > -1, vocab: VOCAB.indexOf(r[1]) > -1 || BOLD.indexOf(r[1]) > -1 }); });
});
// Each supporting card remembers the bold words it goes with (same topic group), so a game can show the connection.
CARDS.forEach(function (c) {
  c.rel = c.bold ? [] : CARDS.filter(function (o) { return o.bold && o.group === c.group; }).map(function (o) { return o.term; }).slice(0, 2);
});
(typeof window !== "undefined" ? window : globalThis).IST_FINAL = { cards: CARDS, titles: TITLES, lessons: LESSONS.map(function (l) { return l[0]; }) };
})();
