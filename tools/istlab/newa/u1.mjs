// New fun assignments for Unit 1 (lessons 1.1 to 1.9). Applied by tools/istlab/newa/apply.mjs
export default {
"1.1": { pts: 100, company: "Spotify", color: "#1DB954",
  tagline: "You are a Spotify trust and safety intern. Five incidents hit your desk before lunch, and each one broke a different pillar.",
  from: "Noor Haddad, Trust & Safety Lead", subject: "Five incidents, three pillars. Name the pillar that broke.",
  email: "<p>Welcome to the team. Every incident we handle breaks at least one of three things: confidentiality, integrity or availability. If you can name which pillar failed, you already know what to fix first.</p><p>This is a classroom simulation, so the incidents and people are made up.</p>",
  steps: [
    { h: "Which pillar broke?",
      read: "<p>Read each incident and name the pillar that failed.</p>",
      items: [
        { t: "match", q: "Match each incident to the pillar that failed.", pairs: [["A teen lends a friend an unlocked phone and the friend reads private messages", "Confidentiality"], ["Someone quietly rewrites a teammate's paragraph in a shared document", "Integrity"], ["Ransomware locks every computer at a school until a payment is made", "Availability"], ["A DDoS attack crowds out real visitors, so the site is up but unreachable", "Availability"], ["A deepfaked video makes a person say something they never said", "Integrity"]], why: "Confidentiality is about secrecy, integrity is about accuracy, and availability is about being there when you need it." },
        { t: "mc", q: "Which question goes with integrity?", c: "Is it accurate?", w: ["Is it secret?", "Is it there when I need it?", "Is it expensive to fix?"], why: "Confidentiality asks if it is secret, integrity asks if it is accurate, availability asks if it is there." }
      ] },
    { h: "The balancing act",
      read: "<p>Noor wants you to see that pushing one pillar too hard costs another.</p>",
      items: [
        { t: "mc", q: "A hospital locks its records so tightly that doctors cannot pull them up fast in an emergency. What was traded away?", c: "Availability, to get more confidentiality", w: ["Integrity, to get more availability", "Confidentiality, to get more integrity", "Nothing: more locks are always better"], why: "Good security is about choosing the right balance for the situation, not maxing out one pillar." },
        { t: "multi", q: "Which of these are real examples of integrity failing? Pick all that apply.", c: ["A Photoshopped photo passed off as real", "Autocorrect changing what you typed", "A text thread forwarded without the rest of the conversation"], w: ["A site down because of a DDoS attack", "A phone left unlocked on a table"], why: "Integrity is about whether data is accurate and untouched." }
      ] },
    { h: "Write the incident report",
      read: "<p>Noor needs a short report for the team.</p>",
      items: [
        { t: "write", q: "Pick one incident from step one. Name the pillar that failed, explain why, and say one thing that would make it harder to happen again.", min: 50, kw: [["confidentiality", "integrity", "availability", "pillar"], ["because", "since", "failed", "broke", "so"], ["lock", "2fa", "password", "backup", "version history", "unlock", "turn off", "fix", "prevent"]], need: 3, why: "A strong report names the pillar, ties it to what actually went wrong, and gives one realistic fix." }
      ] }
  ] },
"1.2": { pts: 100, company: "Zillow", color: "#006AFF",
  tagline: "You are a privacy analyst at Zillow. A homeowner wants to know what a stranger can learn about them in twenty minutes, and the answer is a lot.",
  from: "Priya Desai, Privacy & Data Team", subject: "What can a stranger learn about Jordan in under an hour?",
  email: "<p>Jordan is a made-up teen who has never been hacked. Their posts, property records and photos are all public, though, and that is enough. Your job is to show what an outsider can piece together without breaking into anything.</p><p>This is a classroom simulation, so Jordan and the posts are made up.</p>",
  steps: [
    { h: "Where the data comes from",
      read: "<p>OSINT means open source intelligence: information anyone can find.</p>",
      items: [
        { t: "mc", q: "What does \"open source\" mean when we say OSINT?", c: "Available to anyone who knows where to look", w: ["Code that anyone may copy and change", "Information leaked from a hacked database", "Data that only the police are allowed to see"], why: "OSINT is information that is technically public, no hacking required." },
        { t: "match", q: "Match each user of OSINT to what they do with it.", pairs: [["Journalists", "Verify stories and uncover what powerful people hide"], ["Cybersecurity professionals", "Find what an attacker would see first, then fix it"], ["Scammers", "Learn names and schedules to make a convincing trick"]], why: "OSINT is like a kitchen knife. What changes is the intent, not the information." }
      ] },
    { h: "Jordan's five posts",
      read: "<p>Each post looks harmless on its own.</p>",
      items: [
        { t: "match", q: "Match each harmless-looking post to what it gives away.", pairs: [["A photo caption with the dog's name", "Dog names are often used in passwords"], ["\"Happy birthday Mom!\"", "Her name and birthday are common security questions"], ["A photo posted straight from a phone", "Hidden EXIF data can include GPS coordinates"]], why: "Five posts that each look harmless can add up to a complete picture." },
        { t: "text", q: "What do scammers call a fake email, built from OSINT, that is aimed at one specific person? Type two words.", a: ["spear phishing", "spear-phishing", "spearphishing"], ph: "Two words", why: "Spear phishing uses personal details to look shockingly real." }
      ] },
    { h: "Clean it up",
      read: "<p>Priya wants Jordan's family to have a plan.</p>",
      items: [
        { t: "mc", q: "What is the goal of OSINT hygiene?", c: "Making sure what is out there is what you chose", w: ["Deleting every account you have ever made", "Making every post private forever", "Hiding from the internet completely"], why: "The goal is control, not disappearing." },
        { t: "write", q: "Write a short note to Jordan. Explain how five harmless posts can add up to a risk, and give two things Jordan can do about it.", min: 55, kw: [["together", "add up", "combine", "piece", "picture", "five"], ["password", "security question", "gps", "exif", "birthday", "dog", "location"], ["private", "delete", "turn off", "check", "settings", "remove", "limit"]], need: 3, why: "A strong note says the posts combine into a profile, names the specific risks, and gives concrete fixes like privacy settings or removing location data." }
      ] }
  ] },
"1.3": { pts: 100, company: "Discord", color: "#5865F2",
  tagline: "You moderate a Discord server about your rights. A member just asked a question that could change a real person's night.",
  from: "Marcus Bell, Community Moderator", subject: "The #know-your-rights channel: answer four questions accurately",
  email: "<p>Welcome to the mod team. People ask serious questions here, and a wrong answer could really hurt someone. I need accurate, calm answers, not legal advice, just the rules the notes teach.</p><p>This is a classroom simulation, so the members and situations are made up.</p>",
  steps: [
    { h: "What police can and cannot do",
      read: "<p>A member asks whether police can lie during questioning.</p>",
      items: [
        { t: "mc", q: "In Georgia and most of the U.S., what can police legally do during questioning?", c: "Use trickery, bluffing and even lies to get a confession", w: ["Only ask yes or no questions about the case", "Never mention evidence they do not have", "Question you for as long as they like after you ask for a lawyer"], why: "Deception is legal. Interrogations are designed to secure a confession, not hold a casual chat." },
        { t: "mc", q: "Which sentence matches the pattern in the notes?", c: "Lying about facts is allowed; lying about consequences is not", w: ["Lying about consequences is allowed; lying about facts is not", "Police may never lie about anything", "Police may lie about everything, including your rights"], why: "Claiming your fingerprints were found is allowed. Offering a lighter sentence for talking, a hope of benefit, is not." }
      ] },
    { h: "Where are you?",
      read: "<p>The rules change depending on where the conversation happens.</p>",
      items: [
        { t: "match", q: "Match each place to the rule the notes gives.", pairs: [["On school grounds", "Administrators have lower search rules than police"], ["At a traffic stop", "You owe ID, registration and insurance"], ["At your door (a knock and talk)", "You never have to let them in"]], why: "The same rights apply differently in different places." },
        { t: "mc", q: "At a knock and talk, what happens to things officers see once they are inside?", c: "What they see in plain view can be used", w: ["Nothing they see can ever be used", "Only things in the kitchen count", "Only things they ask permission to look at count"], why: "That is one reason you never have to let them in." }
      ] },
    { h: "How to say it",
      read: "<p>A member asks exactly how to invoke their rights.</p>",
      items: [
        { t: "order", q: "Put the four steps in order.", items: ["Police questioning begins", "Say clearly that you invoke your right to remain silent and want a lawyer", "Stop talking: do not explain, guess or make small talk", "All legal questioning must stop"], why: "Say it clearly, then stop talking." },
        { t: "write", q: "Write the reply to the member. Say the sentence to use, and explain why short is safest.", min: 45, kw: [["invoking", "remain silent", "lawyer", "attorney"], ["short", "shorter", "safest", "stop talking", "nothing else", "explain"], ["right", "rights", "police", "talk", "again"]], need: 3, why: "A strong reply gives the sentence, says to stop talking, and explains that explaining or arguing gives police more to use." }
      ] }
  ] },
"1.4": { pts: 100, company: "Apple", color: "#555555",
  tagline: "You work on privacy at Apple. A teen asks the question every phone owner should ask: what does my phone actually know about me?",
  from: "Elena Marsh, Privacy Engineering", subject: "Location, habits, hidden data: sort what the phone knows",
  email: "<p>Your phone records more than you think, and it all falls into three buckets: location, habits and hidden data. A few famous cases show how that data has caught people, and cleared them.</p><p>Walk through the evidence like an analyst. This is a classroom simulation, so the questions are made up, though the cases in the notes are real.</p>",
  steps: [
    { h: "Three buckets",
      read: "<p>Sort what a phone records.</p>",
      items: [
        { t: "match", q: "Match each thing a phone records to its bucket.", pairs: [["Cell towers your phone connected to overnight", "Location"], ["Which apps you open and when", "Habits"], ["Who last saved a file, tucked inside the file", "Hidden data"]], why: "Location, habits and hidden data are the three categories from the notes." },
        { t: "text", q: "What one word means hidden data about a file, such as who last saved it?", a: ["metadata"], ph: "One word", why: "Metadata is data about data." }
      ] },
    { h: "Match the evidence",
      read: "<p>Elena has four cases from the notes.</p>",
      items: [
        { t: "match", q: "Match each case to the data that mattered.", pairs: [["BTK (Dennis Rader)", "Hidden file properties on a floppy disk"], ["Bryan Kohberger", "Cell-tower records: a gap and a pattern"], ["Golden State Killer", "A cousin's DNA on a genealogy site"], ["Rodney Bradford", "Data that cleared an innocent person"]], why: "Each case shows a different kind of digital trail." },
        { t: "mc", q: "What does \"an absence is also data\" mean?", c: "A phone that stops connecting leaves a gap in the log", w: ["Deleting a file removes all trace of it", "Turning a phone off makes it untraceable", "Missing data cannot be used as evidence"], why: "A gap in the records can be just as telling as a record." }
      ] },
    { h: "The fair warning",
      read: "<p>The same three categories apply to an ordinary person.</p>",
      items: [
        { t: "mc", q: "What made the Rodney Bradford case different from the others?", c: "The data cleared an innocent person", w: ["The data was deleted before anyone saw it", "The data was collected without a phone", "The data identified the wrong person"], why: "Digital trails can protect the innocent as well as catch the guilty." },
        { t: "write", q: "Pick one category (location, habits or hidden data). Explain how it could be used to help someone and how it could be used against someone, in two or three sentences.", min: 50, kw: [["location", "habits", "hidden data", "metadata", "phone"], ["help", "cleared", "alibi", "innocent", "protect", "prove"], ["against", "track", "caught", "follow", "privacy", "stalk", "harm"]], need: 3, why: "A strong answer gives one helpful use and one harmful use of the same data." }
      ] }
  ] },
"1.5": { pts: 100, company: "Netflix", color: "#E50914",
  tagline: "You are on the Netflix account security team. Millions of accounts have weak passwords, and an attacker has a list of leaked ones.",
  from: "Theo Nakamura, Account Security", subject: "Why your password is probably weaker than you think",
  email: "<p>When one site gets breached, attackers try the same email and password on every other site. They do not need to be clever. They need people to reuse passwords. Today you will see what makes a password strong, and what actually beats attackers.</p><p>This is a classroom simulation, so the accounts are made up.</p>",
  steps: [
    { h: "How attackers get in",
      read: "<p>Seven ways in, three ways to stop them.</p>",
      items: [
        { t: "match", q: "Match each attack to what it is.", pairs: [["Brute force", "Trying every possible combination until one works"], ["Dictionary attack", "Starting from real words and leaked lists, then adding predictable tweaks"], ["Credential stuffing", "Trying a leaked password from one site on many other sites"], ["Keylogger", "Reading what you type, so no guessing is needed"]], why: "Different attacks defeat different mistakes." },
        { t: "mc", q: "Why does a password like P@ssw0rd! barely slow an attacker down?", c: "Cracking tools check those swaps automatically", w: ["Special characters are not allowed by most sites", "Attackers never try passwords with symbols", "The exclamation mark is easy for tools to skip"], why: "Leetspeak swaps are predictable, so the entropy is low." }
      ] },
    { h: "What actually works",
      read: "<p>Theo wants the defenses.</p>",
      items: [
        { t: "match", q: "Match each defense to what it does.", pairs: [["MFA", "A second proof of identity beyond the password"], ["Passphrase", "A string of random, unrelated words"], ["Password manager", "Creates and remembers a different password for every site"]], why: "A password manager solves the reuse problem that makes credential stuffing possible." },
        { t: "text", q: "Sites do not store your actual password. They store a scrambled version called a what? Type one word.", a: ["hash"], ph: "One word", why: "A hash is a scrambled version of your password." }
      ] },
    { h: "The recommendation",
      read: "<p>Theo needs a short recommendation for new users.</p>",
      items: [
        { t: "mc", q: "What does the notes say beats trying to out-clever any single attack?", c: "Layering a passphrase, a password manager and MFA together", w: ["Making one very long password and reusing it", "Changing your password every week", "Adding more symbols to your current password"], why: "Layers beat cleverness." },
        { t: "write", q: "Write a recommendation for a new Netflix user. Name three layers of defense and say what each one does in one short phrase.", min: 50, kw: [["passphrase", "random words", "long"], ["password manager", "manager"], ["mfa", "2fa", "second", "two-factor", "code"]], need: 3, why: "A strong recommendation names a passphrase, a password manager and MFA, and says what each does." }
      ] }
  ] },
"1.6": { pts: 100, company: "Instagram", color: "#C13584",
  tagline: "You are on Instagram's privacy team. The map feature, the ad auction and your phone's sensors all want to know where you are.",
  from: "Camila Ortiz, Privacy Product Manager", subject: "Three layers of tracking. Where does your data actually go?",
  email: "<p>Tracking happens in three layers: the hardware in your phone, the apps you install, and the market that buys and resells your data. Most people only think about the middle one.</p><p>Walk the layers with me and tell me which settings matter. This is a classroom simulation, so the people are made up.</p>",
  steps: [
    { h: "Three layers",
      read: "<p>Start with the big picture.</p>",
      items: [
        { t: "match", q: "Match each layer to what it is.", pairs: [["Layer 1: Hardware", "Built-in sensors that are always on"], ["Layer 2: Apps", "The apps you install and the permissions you give them"], ["Layer 3: The market", "Brokers who buy and resell data about you"]], why: "Tracking starts at the sensors and ends in a market." },
        { t: "mc", q: "Which layer does the page say most people only think about?", c: "The middle one, the apps and their permissions", w: ["The first one, the hardware", "The last one, the market", "None of them, since nobody thinks about tracking"], why: "People think about apps, but the hardware and market layers matter too." }
      ] },
    { h: "The ad auction",
      read: "<p>Camila wants you to understand the market layer.</p>",
      items: [
        { t: "order", q: "Put the warrant loophole in order.", items: ["Your app sells your location data to a broker", "The government buys the data from the broker", "No warrant was ever required"], why: "That is the loophole: buying data avoids the warrant." },
        { t: "mc", q: "In a pharmacy ad auction example, what happens to the bidders who lose?", c: "They may keep the data they received", w: ["They are required to delete it immediately", "They pay a fine for losing", "They are sent the winner's data"], why: "Losing bidders can keep what they saw, which is why auctions spread your data." }
      ] },
    { h: "Lock it down",
      read: "<p>Camila wants three settings you would change.</p>",
      items: [
        { t: "match", q: "Match each setting to what it limits.", pairs: [["Precise Location off for social apps", "Keeps apps from learning your exact room"], ["Motion and Fitness off for social apps", "Shuts down identifying you by your walk"], ["Allow Apps to Request to Track off", "Stops apps from following you across other apps"]], why: "Each setting closes one tracking layer." },
        { t: "write", q: "Explain the saying \"If the app is free, the price is the map of your life.\" Use one example from the notes.", min: 50, kw: [["free", "price", "paid", "you are the product", "product"], ["data", "location", "map", "track", "auction", "broker", "sell"], ["example", "instagram", "tiktok", "ads", "advertis", "barometer", "map"]], need: 3, why: "A strong answer says free apps earn money from data, and gives a real example such as ad auctions or location sold to brokers." }
      ] }
  ] },
"1.7": { pts: 100, company: "YouTube", color: "#FF0000",
  tagline: "You are a creator-support intern at YouTube. Your team helps young creators avoid takedowns, mutes and strikes.",
  from: "Marcus Bell, Creator Support Lead", subject: "Four creator questions for this week's help article",
  email: "<p>I am writing a short help article for teen creators. Each question below came from a real kind of post. I need you to give the right answer so the article is accurate.</p><p>This is a classroom simulation, so the posts are made up.</p>",
  steps: [
    { h: "Fair use check",
      read: "<p>Use the four factors: why you used it, what kind of work it is, how much you used, and whether it hurts sales.</p>",
      items: [
        { t: "match", q: "Match each post to the likely verdict.", pairs: [["A short parody with a few clips and your own jokes", "Usually fair use"], ["Almost an entire 20-minute video with a few comments", "Usually not fair use"], ["A cropped movie screenshot with a joke caption", "A grey area, usually tolerated"]], why: "Transformative uses with small pieces are the safest." },
        { t: "mc", q: "A creator uses a full song, unedited, as background music. Which factor hurts them most?", c: "Factor 3, because they used the whole thing", w: ["Factor 2, because songs are always facts", "Factor 1, because music is never transformative", "None, because the song is popular"], why: "Using the whole track is the opposite of a short clip." }
      ] },
    { h: "Which license?",
      read: "<p>Marcus has four photos creators want to reuse.</p>",
      items: [
        { t: "match", q: "Match each situation to the right license or status.", pairs: [["Use it if you credit the photographer, even for a paid ad", "CC BY"], ["Free for a school video but not a paid ad", "CC BY-NC"], ["A photo made by a NASA employee as part of their job", "Public domain (U.S. government work)"], ["The creator waived every right on purpose", "CC0"]], why: "NC means non-commercial. CC0 and public domain need no permission." },
        { t: "mc", q: "A stock site says \"royalty-free.\" What should a creator do?", c: "Read the actual license, because royalty-free is not free", w: ["Use it anywhere with no limits", "Assume it is in the public domain", "Credit the site and ignore the terms"], why: "Royalty-free usually means you pay once instead of every time." }
      ] },
    { h: "Write the answer",
      read: "<p>Marcus needs a short answer to publish.</p>",
      items: [
        { t: "write", q: "A teen asks: \"Can I use a clip of my favorite show in my video?\" Answer using at least two fair use factors, and mention one safer option.", min: 45, kw: [["fair use", "factor", "transform", "how much", "short", "sales", "kind of work"], ["clip", "show", "movie", "video", "episode"], ["license", "creative commons", "public domain", "permission", "ask", "cc", "free to use", "original"]], need: 3, why: "A strong answer weighs two factors and offers a safer path such as permission or CC-licensed material." }
      ] }
  ] },
"1.8": { pts: 100, company: "Google", color: "#4285F4",
  tagline: "You are a security intern at Google. Today you learn the one question that separates a paid job from a federal crime.",
  from: "Kwame Asante, Security Researcher", subject: "Green, amber, red: what color is the access?",
  email: "<p>Two people can do the exact same thing on a computer. One gets a paycheck and a thank-you. The other gets handcuffs. The difference is not skill and it is not even intent. It is permission.</p><p>This is a classroom simulation, so the people and scenarios are made up.</p>",
  steps: [
    { h: "What color is it?",
      read: "<p>Green, amber and red describe access.</p>",
      items: [
        { t: "match", q: "Match each color to the access it describes.", pairs: [["Green", "Authorized: somebody said yes in writing first"], ["Amber", "Grey area: nobody meant harm, but nobody said yes"], ["Red", "Unauthorized: nobody said yes, whatever the reason"]], why: "The color depends on permission." },
        { t: "text", q: "Type the one-word answer: what do you do to a friend's account \"just to look around\" that puts it in the red category?", a: ["guess", "guessing", "guess their password", "guess the password"], re: "guess", ph: "One word", why: "Guessing a password is unauthorized access, even if you mean no harm." }
      ] },
    { h: "Hats",
      read: "<p>Kwame wants the hat colors straight.</p>",
      items: [
        { t: "match", q: "Match each hat to its description.", pairs: [["White hat", "Hired or invited to find weak spots, and reports them"], ["Grey hat", "Breaks in without asking but says they meant well"], ["Black hat", "Breaks in to steal, damage, spy or make illegal money"]], why: "The hat color answers one question: did they have permission?" },
        { t: "mc", q: "Why can a well-meaning grey hat and a harmful black hat be charged under the same law?", c: "The law cares about permission, not how good your reason was", w: ["Both of them always cause the same amount of damage", "Grey hats secretly work for black hats", "Intent is the only thing a court looks at"], why: "Good intentions do not replace permission." }
      ] },
    { h: "What to do instead",
      read: "<p>Kwame asks what a curious student should do when they find a weakness.</p>",
      items: [
        { t: "write", q: "A student finds a way into their school's website by accident. Write what they should do, and explain why \"I only looked and meant well\" is not enough.", min: 55, kw: [["permission", "authorized", "authorization", "yes", "allowed"], ["report", "tell", "email", "contact", "responsible", "safe", "bug bounty"], ["law", "crime", "illegal", "charged", "still", "even if"]], need: 3, why: "A strong answer says to stop, report it through a safe channel, and that unauthorized access is still against the law even with good intentions." }
      ] }
  ] },
"1.9": { pts: 100, company: "Ticketmaster", color: "#026CDF",
  tagline: "You are a web-security intern at Ticketmaster. Your team is inspecting a ticket site before a big on-sale.",
  from: "Chris Vance, Web Security Lead", subject: "Inspect four test pages before the on-sale starts",
  email: "<p>Tickets for a very popular show go on sale Friday. Before then I want you to inspect the site and tell me which of the four locks is missing, working, or being attacked.</p><p>The four locks are HTTPS, CAPTCHA, 2FA and OWASP. This is a classroom simulation, so the pages and findings are made up.</p>",
  steps: [
    { h: "Inspect the pages",
      read: "<p>For each test page, pick the lock that is missing, working or under attack.</p>",
      items: [
        { t: "match", q: "Match each finding to the lock it is about.", pairs: [["The checkout page uses http:// and asks for a credit card number", "HTTPS"], ["A script tries ten thousand password guesses in a second with no slowdown", "CAPTCHA"], ["A leaked password cannot log in because the account also asks for a phone code", "2FA"], ["A search box runs whatever commands visitors type into it", "OWASP (injection)"]], why: "Each finding points at a different lock." },
        { t: "mc", q: "A test page shows a padlock and https://, but the address is a near-perfect misspelling of a real ticket seller. What is the right finding?", c: "HTTPS is present, but the site can still be fake", w: ["The site is safe because of the padlock", "The padlock is fake, so https:// is broken", "CAPTCHA is missing on the page"], why: "The padlock only proves nobody in the middle can read the connection. It says nothing about whether the site is honest." }
      ] },
    { h: "On-sale day problems",
      read: "<p>Chris wants to know which lock handles each problem.</p>",
      items: [
        { t: "mc", q: "Bots buy out the first 5,000 tickets in two seconds. Which lock is meant to slow them down?", c: "CAPTCHA, the doorman", w: ["HTTPS, the lock on the connection", "OWASP, the building code", "2FA, the second deadbolt"], why: "Ticket bots are one of the things CAPTCHA is built for." },
        { t: "order", q: "Rank these 2FA options from weakest to strongest.", items: ["Text message code", "Email code", "Authenticator app", "Push approval", "Security key"], why: "SMS can be stolen with SIM-swapping. Security keys are extremely hard to steal remotely." },
        { t: "mc", q: "A fan changes the number at the end of an order address and sees a stranger's tickets. Which OWASP flaw is that?", c: "Broken access control", w: ["Injection", "A missing certificate", "A CAPTCHA failure"], why: "The site never checked whether the fan was allowed to see that order." }
      ] },
    { h: "Write the summary",
      read: "<p>Chris needs a short summary for the launch meeting.</p>",
      items: [
        { t: "write", q: "Write the summary. Name the four locks, say what each one protects, and give one reason a fake site can still have a padlock.", min: 45, kw: [["https", "captcha", "2fa", "owasp"], ["bot", "encrypt", "password", "second", "factor", "access", "injection", "scramble", "connection"], ["honest", "fake", "not prove", "doesn't prove", "does not prove", "look-alike", "misspell", "padlock"]], need: 3, why: "A strong summary names all four locks with one job each and says HTTPS only protects the connection, not the site's honesty." }
      ] }
  ] }
};
