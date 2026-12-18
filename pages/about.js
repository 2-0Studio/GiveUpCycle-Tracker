// About Me biography chapters
const chapters = [['WHO IS 2.0GIVEUPCYCLE?', 'about', `<p>I am 2.0GiveUpCycle, and instead of focusing on being the best, I decided to do the exact opposite. My goal? To one day become the #1 loser in Clash Royale.</p>
    <p>It all started out of pure boredom. One day, I thought to myself:</p>
    <div class="quote">“Why push to be the best when I can do the exact opposite?”</div>
    <p>And how do I accomplish this? The answer is quite simple: loss farming.</p>`], ['THE ORIGIN STORY', 'history', `<h3>2021 — THE ORDINARY PLAYER</h3>
    <p>I originally started playing Clash Royale around August 2021. Like many players, I progressed through Trophy Road and ranked. I struggled with card levels, became stuck in Serenity Peak, and reached Master I before taking a break.</p>
    <h3>2025 — THE RETURN</h3>
    <p>I returned around September or October 2025. I had to adapt to Evolutions, new cards, and a different meta. My main priority was completing Trophy Road.</p>
    <h3>2026 — THE BIRTH OF GIVEUPCYCLE</h3>
    <p>After experiencing frustrating losing streaks, I decided to intentionally lose a match. Eventually, I turned losing into my own unconventional gaming challenge.</p>`], ['BEHIND THE NAME', 'decks', `<div class="name-panel"><strong><span class="elixir">2.0</span>GiveUpCycle</strong>
    <p>AVERAGE ELIXIR + DECK NAME</p>
    </div>
    <p>The name 2.0GiveUpCycle originally came from my loss-farming deck.</p>
    <p>Since the deck had an average elixir cost of 2.0, I thought, why not call it 2.0GiveUpCycle?</p>
    <p>What started as a simple deck name became the identity behind this entire project.</p>`], ['FROM AN IDEA TO A PROJECT', 'hall', `<p>When I first started loss farming, I primarily played Classic 1v1s. After discovering the official Clash Royale Discord server, I shared my deck and received attention from curious players.</p>
    <p>On February 3, 2026, I began publicly documenting my journey.</p>
    <div class="quote">“Day 1 of this every day till I find a way to show I’ve lost 100+ battles with this”</div>
    <p><a href="https://discord.com/channels/178281233233608705/179670411980570625/1468443938867122350" target="_blank" rel="noopener noreferrer">View original Day 1 message</a></p>
    <p>Starting with approximately 5,000 wins and 5,000 losses, I eventually reached 10,000 total losses after approximately 130 days.</p>
    <p><a href="https://discord.com/channels/178281233233608705/179670411980570625/1525378672989835364" target="_blank" rel="noopener noreferrer">View 10K milestone message</a></p>
    <p>I also introduced leaderboards dedicated to players who managed to make me win. Each new goal introduces a new leaderboard, while previous leaderboards are preserved.</p>
    <p>At the end of the day, it's my own challenge, with my own goals and my own interests.</p>`], ['WHAT MAKES ME DIFFERENT?', 'rules', `<p>I don't go AFK or use bots. I manually participate in every match because I enjoy seeing how opponents react to my unusual gameplay.</p>
    <p>My challenge isn't intended to boost specific players through coordinated matchmaking. I primarily play against randomly matched opponents in Classic 1v1s.</p>
    <p>I also have plans for a separate Ultimate Champion zero-medal challenge, subject to the game's fair-play rules.</p>
    <div class="traits">
    <div class="tile">NO BOTS</div>
    <div class="tile">NO AFK</div>
    <div class="tile">RANDOM MATCHES</div>
    <div class="tile">PLAYER REACTIONS</div>
    </div>`], ['THE FUTURE', 'community', `<p>After reaching 20,000 total losses, I plan to begin the Road to 30K with a fresh leaderboard and day count.</p>
    <p>I want to become recognized for my unconventional approach to Clash Royale and start a YouTube channel documenting my journey, memorable encounters, and ranked progression.</p>
    <p>This website is intended to be an evolving biography of who I am, what I do, and why I do it.</p>
    <p>Will I expand beyond Clash Royale? That's to be determined. For now, my journey continues.</p>
    <div class="quote">YOUTUBE CHANNEL — COMING SOON</div>`]];

// Expandable chapters
chapters.forEach(([title, k, body], i) => { const d = document.createElement('details'); d.className = 'chapter'; d.open = i === 0; d.innerHTML = `<summary><span class="nav-icon">${icon(k)}</span><span>${title}<small>CHAPTER 0${i + 1}</small></span></summary>
    <div class="chapter-body">${body}</div>`; d.addEventListener('toggle', syncExpand); $('chapters').append(d); });
function syncExpand() { $('expandAll').textContent = [...document.querySelectorAll('.chapter')].every(d => d.open) ? 'COLLAPSE ALL' : 'EXPAND ALL'; }
function toggleChapters() { const ds = [...document.querySelectorAll('.chapter')]; const open = !ds.every(d => d.open); ds.forEach(d => d.open = open); syncExpand(); }

