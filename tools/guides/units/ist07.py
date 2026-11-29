"""IST Unit 7 (Complete Website Project) study guide: the capstone lesson 7.1."""
import os
from ist_lib import *
from units.ist_conc import brand
NAV = '<nav class="navbar navbar-expand navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="index.html">My Site</a>\n    <a class="nav-link" href="index.html">Home</a>\n    <a class="nav-link" href="about.html">About</a>\n    <a class="nav-link" href="gallery.html">Gallery</a>\n  </div>\n</nav>'
C71 = L("7.1", "Plan, build and check a real multi-page website that uses the HTML, CSS and Bootstrap skills from the whole year.",
  [("capstone", "a big project that shows everything you learned"), ("multi-page site", "a site with several pages linked together"), ("external stylesheet", "all the styling in one style.css file linked from every page"), ("navbar", "the navigation bar, the same on every page"), ("minimum", "the least a requirement asks for; strong sites go past it"), ("alt text", "a description of an image for people who cannot see it")],
  [("What the project is", """This is a project, not a lesson: there is no new vocabulary. It is your capstone, one real **multi-page website** that proves you can use everything from the HTML, CSS and Bootstrap units together, on your own, with no step-by-step instructions telling you which tag goes where. You submit it in CodeHS and show it in a class showcase. The schedule is three weeks: plan and build in week 1, keep building in week 2, then finish, submit and showcase in week 3."""),
   ("Pick your site", """Choose one, or pitch your own to Mr. Norman.

| Site | What it is |
| A personal portfolio | About you, your interests and things you have made or done |
| A fan site | A game, show, movie, band or artist you like |
| A small business concept | A made-up shop, restaurant or service, like a real company's site |
| A hobby or team site | A sport, club or hobby you are part of |
| Something fully your own | The topic is open as long as it meets every requirement |

Whatever you pick, every requirement has to show up somewhere. The topic only decides what the content says."""),
   ("The requirements (the minimums)", """| Group | Requirement |
| Structure | At least **3 pages**: a homepage that introduces the site and links to the others, and 2 or more pages each linked from the homepage and linking back. Every page has a real title tag, a heading 1 and a consistent look (same nav, same color scheme) |
| HTML skills (Units 3 and 4) | Headings, paragraphs, bold and italic text and at least one list. At least one **horizontal line** and one **span** that styles a few words. At least **6 images**, each with real alt text and a set width. At least **4 links to other websites** (https://) with real link text. At least **one table** for real tabular data, not layout. The box model used on purpose: padding, border and margin |
| CSS skills (Unit 5), in your own style.css | All styling in an **external style.css** linked from every page, with no style attributes doing the heavy lifting. At least **one class** rule and **one id** rule. At least **one hover effect with a smooth transition**. At least **one section laid out with flexbox or grid** |
| Bootstrap skills (Unit 6) | The Bootstrap link in every page's head. A **navbar** that is the same on every page with working links. The **grid system** (container, row, columns) in at least one section. At least **2 cards**. A **form** with at least 2 labeled fields and a submit button |

These are minimums. A site that only hits the minimums will look thin. Use color, spacing and real content to make it look like a site you would want to visit."""),
   ("Plan before you type", """1. **Pick the topic** and write one sentence about who the site is for.
2. **List the pages** (home plus at least two more) and what each one says.
3. **Sketch the navbar** once: the same links on every page.
4. **Choose a color scheme and fonts** and keep them on every page.
5. **Match the requirements to pages**: where will the table go? the form? the cards? the hover effect?
6. **Build one page**, check it, then copy the working skeleton for the next page.

!tip: Build the homepage first with the navbar and style.css linked, then copy it for the other pages. Every page then starts with the same head and the same nav."""),
   ("Keep every page consistent", """Every page needs the same head: a real title, the Bootstrap link and your style.css link. Every page needs the same navbar with working links. The example shows one navbar. Put the same navbar on every page, and change only the content below it."""),
   ("Check it before you submit", """The Project Requirements Checker on the site runs in your browser, and your files are never uploaded. Choose all of your files (every .html page and style.css), then press Check my site. The homepage is the file named index.html, and every page counts for the "every page" checks.

!warn: A passing check means the requirement is **present**, not that your site is good. The checker looks for the minimums. Your grade still comes from your teacher in CodeHS, who looks at the whole site."""),
  ],
  [annot_code("The same navbar on every page", NAV, [(0, "navbar", "Bootstrap's navbar classes make the bar."), (2, "index.html", "A real, working link to the homepage."), (4, "about.html", "A link to a second page."), (5, "gallery.html", "A link to a third page.")], caption="Copy this block to the top of every page so the nav is identical.", lang="HTML")],
  [tbl(["Requirement", "Where it might live", "How to check it"], [
       ["Table for real data", "A schedule or price list on a page", "It holds data in rows and columns, not layout"],
       ["Six images with alt and width", "Home and gallery", "Each img has alt text and a width"],
       ["Hover with transition", "The links or cards in style.css", "Hover and watch it glide"],
       ["Grid or flexbox section", "The card row or gallery", "A flex or grid container in style.css"],
       ["Form with two labeled fields", "A contact page", "Each field has a label"],
       ["External style.css on every page", "The head of each page", "Each page links style.css"]]),
   tbl(["Week", "Goal", "Done when"], [
       ["1", "Plan and build the homepage", "Home page, navbar and style.css work"],
       ["2", "Keep building the other pages", "At least 3 pages, all linked"],
       ["3", "Finish, check, submit and show", "The checker passes and the site is on CodeHS"]])],
  [("Only hitting the minimums", "The site looks thin.", "Add color, spacing and real content."),
   ("Different navbars on different pages", "The links break or the look changes.", "Copy one navbar to every page."),
   ("Styling with style attributes", "The requirement says no style attributes doing the heavy lifting.", "Move styling into style.css."),
   ("Images with no alt text or no width", "They fail the requirement.", "Give each image alt text and a set width."),
   ("Using a table for page layout", "The table is for real tabular data.", "Use flexbox, grid or Bootstrap for layout."),
   ("Forgetting the Bootstrap or style.css link on one page", "That page looks plain.", "Use the same head on every page.")],
  [], [
   Q("Which is the minimum number of pages?", ["Three", "One", "Two", "Five"], 0, "A homepage plus at least two more pages."),
   Q("Where must all your styling live?", ["In an external style.css linked from every page", "In style attributes on each tag", "Only in the Bootstrap file", "In the title tag"], 0, "The requirement is an external stylesheet."),
   Q("How many images are required, and what must each have?", ["At least 6, each with alt text and a width", "At least 1, with no alt text", "At least 2, with a border", "None, only text"], 0, "At least six images with real alt text and a set width."),
   Q("What is a table for on this site?", ["Real tabular data", "Page layout", "Navigation", "Colors"], 0, "A table holds data in rows and columns."),
   Q("What must be the same on every page?", ["The navbar, with working links", "The heading text", "The image", "The table"], 0, "A consistent nav and look."),
   Q("What does a passing result from the checker mean?", ["The requirement is present, not that the site is good", "The site will get an A", "The site is finished", "The teacher has graded it"], 0, "It checks for the minimums only."),
   Q("Which is a CSS requirement?", ["A hover effect with a smooth transition", "A form", "Two cards", "A navbar"], 0, "Hover with transition is a CSS unit skill."),
   Q("Which is a Bootstrap requirement?", ["At least 2 cards", "A class rule", "A list", "An id rule"], 0, "Cards are a Bootstrap skill."),
   Q("A form needs at least how many labeled fields?", ["2 and a submit button", "1 and no button", "5 and a table", "None"], 0, "At least 2 labeled fields and a submit button."),
   Q("What does the box model in action mean?", ["Padding, border and margin used on purpose", "A box drawn on the page by hand", "A table with borders", "A Bootstrap card"], 0, "Padding, border and margin on purpose, not by accident.")],
  title="Homepage: Your First Website", kick="One real multi-page site that uses everything from the HTML, CSS and Bootstrap units.",
  site="<b>Notes:</b> the 7.1 project page &nbsp;·&nbsp; <b>Checker:</b> Project Requirements Checker &nbsp;·&nbsp; <b>Submit:</b> CodeHS", noonline=True)
C71["trace_intro"] = "Use these tables to plan your pages and your weeks. Fill them in for your own site before you start building."
CHS = [C71]
UNIT = Unit(7, "Complete Website Project", "Build one real multi-page website that uses HTML, CSS and Bootstrap together.", "Unit 7: Complete Website Project", "#B45309", "#92400E", "#FCD34D", "#FEF3C7", "html",
    ["Choose a site and plan its pages", "Meet every requirement from the HTML, CSS and Bootstrap units", "Keep every page consistent", "Check the site against the requirements before submitting"],
    CHS, glossary=[], brand=brand("CodeHS and Bootstrap"), seed=53)
