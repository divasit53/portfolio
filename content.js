// ─────────────────────────────────────────────────────────────
//  Everything you might want to change lives in this file.
//  Edit the text between the quotes, save, and refresh the page.
// ─────────────────────────────────────────────────────────────
window.SITE = {
  name: "Divas Kushwaha",
  role: "AI visual creator & motion artist",
  location: "Based in India",
  // The big line under the first screen. Words between *stars* show in red.
  tagline: "I create performance-driven video ads for *8–9 figure DTC brands*, with experience across campaigns backed by *$500K+* in ad spend. Combining powerful hooks, strategic pacing, and conversion-focused storytelling, I turn raw footage into creatives designed to drive results.",
  intro: "I'm Divas, an AI visual creator and motion artist. I cut scroll-stopping ads for direct-to-consumer brands: AI-animated stories, UGC, mascot ads and street formats. Every ad ships with several opening hooks, so the brand can test what stops the scroll.",

  // The toolkit section. Add or remove items freely.
  skills: [
    { group: "Tools", items: ["Adobe After Effects", "Adobe Premiere Pro", "Adobe Photoshop", "Canva"] },
    { group: "AI tools", items: ["Suno AI", "HeyGen", "Claude", "Higgsfield AI", "Descript", "Runway ML", "ChatGPT", "Sora", "ElevenLabs"] },
    { group: "Creative skills", items: ["Storytelling", "Color grading", "Typography & design", "Speed ramping"] },
    { group: "Editing", items: ["3D camera", "Motion graphics", "Audio mixing", "Rotoscoping"] }
  ],
  // The green "Connect Now" buttons open this link. Leave it empty to hide them.
  booking: "https://calendly.com/divasit52/30min",
  email: "divasit52@gmail.com",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/divas-kushwaha-606504454" }
  ],
  services: [
    { title: "Hook testing", text: "Several opening hooks per ad so you can A/B test what stops the scroll." },
    { title: "AI animated stories", text: "Pixar-style 3D stories built with AI video tools, cut for Reels, TikTok and Shorts." },
    { title: "UGC editing", text: "Creator footage turned into tight, captioned ads built to convert." },
    { title: "Mascot & character ads", text: "Giving your product a face, a voice and a personality." }
  ],

  // The clips, in timeline order. Each "video" name matches
  // videos/<name>.mp4 and posters/<name>.jpg (+ <name>-1..6.jpg frames).
  projects: [
    { video: "glow-up-hook-2", title: "The Glow-Up Story", type: "AI Animated Story", brand: "Mida Theory", duration: "4:15", version: "Hook 2",
      blurb: "A 3D-animated, Pixar-style story: a guy goes from rejected to irresistible over a few days. Word-by-word kinetic captions." },
    { video: "jar-mascot", title: "The Jar Has Opinions", type: "Mascot Ad", brand: "Mida Theory", duration: "1:23", version: "Hook 2",
      blurb: "The product becomes a character: a cheeky animated jar roasting $300 colognes in a luxury store." },
    { video: "blind-smell-test", title: "Blind Smell Test", type: "Street Format", brand: "Mida Theory", duration: "1:14", version: "Hook 3",
      blurb: "Street-interview format: blindfolded women react to the scent. Fast cuts and bold uppercase captions." },
    { video: "ugc-cologne", title: "Better Than $300 Cologne?", type: "UGC Ad", brand: "Mida Theory", duration: "0:34", version: "Hook 1",
      blurb: "Creator-led UGC with a price-anchor hook banner, built to convert in under 35 seconds." },
    { video: "day-nine", title: "Day Nine", type: "AI Animated Story", brand: "Mida Theory", duration: "3:27", version: "Hook 2 · v3",
      blurb: "A gym-to-date storyline told in 3D animation, ending on a $35 price reveal." },
    { video: "couch-review", title: "The Couch Review", type: "Presenter Ad", brand: "Mida Theory", duration: "1:24", version: "Hook 5",
      blurb: "Talking-head review with a product demo and a buy-3-get-2-free offer to close." },
    { video: "glow-up-hook-3", title: "The Glow-Up Story (alt hook)", type: "AI Animated Story", brand: "Mida Theory", duration: "4:13", version: "Hook 3",
      blurb: "Same story, different first three seconds: an example of the hook variations made for testing." }
  ],

  // ── Motion graphics section ──
  // HOW TO ADD A VIDEO:
  //   1. Put the file in the  videos/motion/  folder, e.g. videos/motion/logo-reveal.mp4
  //   2. Copy one line below, set  video  to the file name WITHOUT ".mp4"
  //   3. shape: "16:9" (wide), "9:16" (phone), "1:1" (square) or "4:5"
  //   4. Optional: a cover image at posters/motion/logo-reveal.jpg, then set poster: true
  // Delete the two // at the start of a line to switch it on.
  // While this list is empty the section shows "coming soon" tiles.
  motion: [
    // { video: "logo-reveal", title: "Logo Reveal", type: "Logo animation", brand: "Client name", shape: "16:9", poster: true, blurb: "One line about the piece." },
    { video: "drake-story", title: "Drake, by the Numbers", type: "Artist profile", shape: "9:16", poster: true,
      blurb: "A clean, white-space bio: Toronto roots, five Grammys, $400M net worth and an orbit of album covers." },
    { video: "vanco-ai", title: "AI Demand Forecasting", type: "Product explainer", brand: "Vanco", shape: "16:9", poster: true,
      blurb: "A software story told with a glowing India map, icon flows, animated charts and product screens." },
    { video: "masterclass-intro", title: "Masterclass Intro", type: "Talking-head edit", shape: "16:9", poster: true,
      blurb: "3D titles set behind the speaker, word-by-word captions and an animated profit-and-loss graph." },
    { video: "watch-story", title: "The Watch Collection", type: "Talking-head edit", shape: "16:9", poster: true,
      blurb: "A watch lover's story with kinetic captions, a name bar and big blue titles for the Patek Philippe reveal." },
    { video: "new-york-numbers", title: "New York in Numbers", type: "Travel explainer", shape: "16:9", poster: true,
      blurb: "Bridges, skyscrapers and Central Park with hand-drawn labels and stats animated into the scene." },
    { video: "football-tribute", title: "Football Tribute", type: "Cinematic edit", shape: "16:9", poster: true,
      blurb: "A moody tribute that moves from a moonlit pitch to a cemetery, an Argentina flag and a film-strip transition." },
    { video: "creatortube-edit", title: "AI Agency Explainer", type: "YouTube edit", brand: "CreatorTube", shape: "16:9", poster: true,
      blurb: "Talking-head edit with animated captions, a 3D money hit, a chat-UI mockup and a sliding chapter list." },
    { video: "ui-checkout", title: "Checkout UI Animation", type: "UI animation", shape: "16:9", poster: true,
      blurb: "A four-second product micro-interaction: toggle, product card, Pay, then Track Order." },
  ]
};
