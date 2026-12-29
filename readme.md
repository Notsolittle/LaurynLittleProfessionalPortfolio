# Lauryn Little Portfolio

**Live site:** https://web01.gccis.rit.edu/~lbl1781/iste-645/professionalPortfolio/index.html

My portfolio has a homepage and a page for each of my five projects:
- **index.html** is my homepage with my intro, about me, resume, projects, and contact info
- **projects/password-checker.html** is my password strength checker, and you can actually use it on the page
- **projects/frt-on-trial.html** is my Project 03 for this class, my facial recognition research paper turned into a multipage website
- **projects/smart-home-security.html** is my research project website from ISTE 140
- **projects/iste645-homepage.html** is my personal homepage for this class
- **projects/little-chronicles.html** is my newspaper homepage from ISTE 140

**Folders:**
- **css** has my one stylesheet (styles.css)
- **js** has my password checker code (password-checker.js)
- **fonts** has my Lora and Atkinson Hyperlegible font files
- **images** has my photo and all my project screenshots
- **files** has my resume PDF

## How I designed it

**Fonts:** I really wanted this site to still feel like me, so I brought back Lora from The Little Chronicles for my headings. For the regular text I went with Atkinson Hyperlegible. It was made by the Braille Institute so letters that usually look alike (like I, l, and 1) are easy to tell apart. Being easy to read is really important to me, and honestly that's kind of the whole point of my work anyway. I want things to make sense for everybody.

**A little bit of The Little Chronicles:** I didn't want to just copy my newspaper site, but I did add a few small touches from it. The spaced out labels above my headings are based on the section headings from my newspaper, and the double lines under the menu, above the footer, and around my photo are based on my masthead. I only used a few so it doesn't take over.

**Colors:** I used the same dark colors as my online resume so everything matches. It's a dark navy background with light gray text and blue for buttons and links. I made sure everything was easy to read, and I put dark text on my blue buttons because white text on that blue was too hard to see. Blue is the only bright color on the site, so if something is blue, you can click it.

**Contrast:** The first thing you see is my name in big letters and a View my work button. Headings are in a different font and a lot bigger than the regular text so they stand out when you're skimming. Under my photo I have two little pills, one for my Dean's List semesters and a smaller one for Rochester, NY, just like on my online resume.

**Repetition:** All five project cards look the same (screenshot, title, short description, tags), and all the project pages are set up in the same order. That way once you've seen one, you know how the rest of them work.

**Alignment and spacing:** Everything lines up on the left side in the middle of the page. Stuff that goes together is close together, and every section has a big space above it so it's easy to tell where one ends and the next one starts.

**How people read it:** The top of my homepage goes in a Z pattern. Your eyes go from my name, to the menu, down to my intro, and then to the View my work button. After that it's more of an F pattern since most people (especially recruiters) skim down the left side where the headings are.

**Getting around:** The menu stays at the top when you scroll. On my project pages, Work is underlined so you know where you are. There's a Back to all work link at the top, and rounded Previous project and Next project buttons at the bottom so you can go through all five projects without going back to the homepage.

**Responsive design:** I kept the CSS simple and used flexbox with two media queries. On tablets and smaller laptops, the project cards go two in a row. On phones, everything stacks into one column, my photo moves above my intro, and the menu links go under my name. I checked it at a bunch of screen sizes, from a big computer screen down to a phone, and nothing scrolls sideways.

**Printing:** I added print styles so if you print my site it looks like the actual site instead of plain black and white. It keeps my dark background and colors, the menu only prints once at the top, and screenshots and the password checker don't get cut in half between pages.

## My JavaScript feature

My password strength checker works right on its project page. You can type in a password and watch the meter, checklist, entropy, and crack time change as you type. You can also make a strong password with the generator. I think letting people actually try it shows what it does way better than me just explaining it.

I took the code from my original demo and changed it to fit this site. I made it match my colors, cleaned up some code that was repeated, and fixed it so an empty box shows a score of 0 (before it showed part of the meter filled in for no reason). I also changed the Create Account button. Before it showed a pop up, but now it shows a message on the page that says it's just pretend and no account was actually made. That way it's clear what really works and what's just for show.

## Tools I used

- Plain HTML, CSS, and JavaScript. No templates or frameworks.
- Lora and Atkinson Hyperlegible fonts. I saved the font files in my fonts folder and loaded them with @font-face, so my site doesn't depend on Google Fonts.
- My password checker code from my own project on GitHub (github.com/notsolittle/LaurynLittleResume).
- I used Claude (AI) to help me build the site. I picked the content, layout, fonts, colors, and JavaScript feature, and Claude helped write the code and change my checker to fit. Then I went through it, tested it, and made changes until it felt like mine.
- I made a new one page resume PDF for this site (files/LaurynLittleResume2026.pdf) with my updated Dean's List, coursework, and projects.
- I ran my pages through the W3C validator and didn't get any errors.

## What changed from my Milestone 03 plan

- **Heading font:** I switched from Space Grotesk to Lora so it connects back to The Little Chronicles.
- **Colors:** I switched from off white and teal to the dark colors from my online resume so they match.
- **Order of my homepage:** I moved my education, skills, and relevant coursework above my projects. I wanted people to see my background first and then see what I've done with it. I also gave relevant coursework its own heading so it's easy to find.
- **Phone menu:** I didn't end up needing a menu button. I only have four links, so they just go under my name on smaller screens.
- **Password checker:** Instead of putting it in a frame, I built it right into the page so it works the same on every screen.
- **Project cards:** I planned for the whole card to be clickable, but I kept it simple and just made the title the link.
- **More projects:** My plan only had two projects, but I added three more: my Project 03 from this class (FRT on Trial), my personal homepage for this class, and my Smart Home Security research project from ISTE 140. I wanted to show more of what I've built, especially the security research. The cards are three in a row now so they all fit.

## What's not done yet

- My password checker still has a few things I want to fix, and they're listed on its page. The estimates are pretty rough, long passphrases in all lowercase don't get enough credit, and really big crack times show up as these giant numbers. I want to make the crack times easier to read and add tips for each rule you miss, but I haven't built that part yet.
