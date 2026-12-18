/* Data and content for bella vita photography */
/* ═══════════════════════════════════════════════════════════════════════
   EDITABLE CONTENT — Rebecca, change any text below!
   To edit: Go to GitHub → src/App.jsx → pencil icon → find this section
   → change text → click "Commit changes". Site updates automatically.
   ═══════════════════════════════════════════════════════════════════════ */
export const SITE_CONTENT = {
  /* HERO SECTION */
  tagline: "Photography \u00b7 Est. 2009 \u00b7 Michigan",
  headline: "Your story is",
  headlineAccent: "worth telling",
  headlineKicker: "Senior and Family Photographer in Livingston County, Michigan",
  heroDescription: "I'm Rebecca, a Michigan mom and natural light photographer, specializing in family and high school senior sessions. I am passionate about photography and absolutely love capturing special moments for my clients.",
  heroButton: "Capture Your Moment",

  /* ABOUT SECTION */
  aboutTagline: "Meet Rebecca",
  aboutTitle: "It's All About Connection",
  aboutBio: "I started bella vita photography back in 2009 with a camera, a marketing degree from Davenport University, and a heart full of love for freezing beautiful moments in time. Over fifteen years later, I still get butterflies before every single session.",
  aboutBio2: "I'm a natural light, on location photographer. There's something magical about Michigan seasons \u2014 the way the flowers bloom in the spring and the trees change colors in the fall. I'm not a fan of winter (like at all), but I even get excited about those outdoor sessions in the snow!",
  aboutStats: [
    { number: "500+", label: "Sessions" },
    { number: "15+", label: "Years" },
    { number: "5.0", label: "Google" },
  ],

  /* PORTFOLIO SECTION */
  portfolioTagline: "",
  portfolioTitle: "My Portfolio",
  portfolioDescription: "Most sessions start with someone saying, \"I hate myself in pictures\" and ending with \"OMG...I love these.\"",

  /* SERVICES SECTION */
  servicesTagline: "What I Offer",
  servicesTitle: "Collections",

  /* AVAILABILITY BANNER */
  availabilityLabel: "\u2727 Now Booking",
  availabilityTitle: "Class of 2027 Seniors",
  availabilitySlots: [
    { label: "Senior Slots", count: "4", sub: "remaining" },
    { label: "Family Slots", count: "6", sub: "remaining" },
    { label: "Mini Sessions", count: "Oct 19", sub: "next date" },
  ],

  /* PRODUCTS SECTION */
  productsTagline: "Beyond the Gallery",
  productsTitle: "Products",

  /* GIFT CERTIFICATES */
  giftTitle: "Give the Gift of",
  giftTitleAccent: "bella",
  giftDescription: "Your recipient(s) will receive a personalized bella digital gift certificate straight to their inbox.",

  /* TESTIMONIALS */
  testimonialsTagline: "Kind Words",
  testimonialsTitle: "What Clients Say",

  /* FAQ */
  faqTagline: "Common Questions",
  faqTitle: "Frequently Asked Questions",

  /* CONTACT */
  contactTagline: "Let's Connect",
  contactTitle: "I Can't Wait to Meet You",
  contactDescription: "Tell me your story. I read every message personally and reply within 24 hours.",

  /* QUOTE */
  quote: "Every session is designed around your style, your personality, your story.",
  quoteAttribution: "\u2014 Rebecca, Est. 2009",

  /* PROCESS STEPS */
  processSteps: [
    { step: "01", title: "Let's Chat", icon: "\u2709", desc: "Fill out the contact form or email me. I'll reply within 24 hours with availability and ideas. No pressure \u2014 just a conversation." },
    { step: "02", title: "The Session", icon: "\u2600", desc: "We'll choose a beautiful location, you show up and be yourselves. I'll guide you through it and capture every real moment." },
    { step: "03", title: "Your Gallery", icon: "\u2727", desc: "Within 2\u20133 weeks you'll receive a private online gallery and print release. You can download and share - all from the comfort of your own home. (Products such as canvas gallery wraps, acrylic and metals, even prints are also available...just reach out)." },
  ],

  /* INSTAGRAM */
  instagramHandle: "@bellavitabyrebecca",
  instagramUrl: "https://www.instagram.com/bellavitabyrebecca/",
  facebookUrl: "https://www.facebook.com/bellavitaphotography2",

  /* FOOTER */
  footerTagline: "Natural light portrait photography for seniors and families in Michigan. Est. 2009.",
  email: "bellavitabyrebecca@gmail.com",

  /* PAYMENT METHODS — Rebecca, update these with your own links/handles! */
  payments: {
    venmo: { handle: "@Rebecca-BellaVita", url: "https://venmo.com/Rebecca-BellaVita" },
    paypal: { handle: "bellavitabyrebecca@gmail.com", url: "https://paypal.me/bellavitabyrebecca" },
    zelle: { handle: "bellavitabyrebecca@gmail.com" },
  },
};

/* ─── PORTFOLIO DATA ─── */
/* REPLACE these URLs with your real photos. For max quality, use full-resolution URLs
   from your image host (Cloudinary, SmugMug, etc.) without width/quality limits.
   "src" = display size, "full" = download/lightbox size */
export const PORTFOLIO = [
  { id: 1, src: "/Senior1.JPG", full: "/Senior1.JPG", title: "Senior Portrait", aspect: "landscape" },
  { id: 2, src: "/Family1.JPG", full: "/Family1.JPG", title: "Family Session", aspect: "landscape" },
  { id: 6, src: "/Wedding1.JPG", full: "/Wedding1.JPG", title: "Wedding Day", aspect: "landscape" },
  { id: 9, src: "/M00.JPG", full: "/M00.JPG", title: "Maternity Glow", aspect: "landscape" },
  { id: 8, src: "/F21.JPG", full: "/F21.JPG", title: "Beach Family", aspect: "landscape" },
  { id: 4, src: "/Newborn1.JPG", full: "/Newborn1.JPG", title: "Newborn", aspect: "landscape" },
  { id: 5, src: "/Engagement1.JPG", full: "/Engagement1.JPG", title: "The Proposal", aspect: "landscape" },
  { id: 7, src: "/Mini.jpg", full: "/Mini.jpg", title: "Mommy & Me", aspect: "landscape" },
  { id: 3, src: "/Maternity1.JPG", full: "/Maternity1.JPG", title: "Gender Reveal", aspect: "landscape" },
  { id: 125, src: "/IMG_13.jpg", full: "/IMG_13.jpg", title: "Beach Golden Hour", category: "Seniors", aspect: "portrait" },
  { id: 126, src: "/IMG_6520.jpg", full: "/IMG_6520.jpg", title: "Wildflower Field", category: "Seniors", aspect: "landscape" },
  { id: 127, src: "/IMG_6730.jpg", full: "/IMG_6730.jpg", title: "Sunset Portrait", category: "Seniors", aspect: "portrait" },
  { id: 100, src: "/0.JPG", full: "/0.JPG", title: "Autumn Creek", category: "Seniors", aspect: "portrait" },
  { id: 101, src: "/1.JPG", full: "/1.JPG", title: "Colorful", category: "Seniors", aspect: "landscape" },
  { id: 102, src: "/2.JPG", full: "/2.JPG", title: "Natural Beauty", category: "Seniors", aspect: "landscape" },
  { id: 103, src: "/3.JPG", full: "/3.JPG", title: "Game Day", category: "Seniors", aspect: "landscape" },
  { id: 104, src: "/4.JPG", full: "/4.JPG", title: "Snow Day", category: "Seniors", aspect: "portrait" },
  { id: 105, src: "/5.JPG", full: "/5.JPG", title: "Guitar Girl", category: "Seniors", aspect: "landscape" },
  { id: 106, src: "/6.JPG", full: "/6.JPG", title: "Fall Walk", category: "Seniors", aspect: "landscape" },
  { id: 107, src: "/7.JPG", full: "/7.JPG", title: "Rainy Day Duo", category: "Seniors", aspect: "landscape" },
  { id: 108, src: "/8.jpg", full: "/8.jpg", title: "Close Up", category: "Seniors", aspect: "landscape" },
  { id: 109, src: "/9.JPG", full: "/9.JPG", title: "Downtown", category: "Seniors", aspect: "portrait" },
  { id: 110, src: "/10.JPG", full: "/10.JPG", title: "Red Barn", category: "Seniors", aspect: "landscape" },
  { id: 111, src: "/11.JPG", full: "/11.JPG", title: "Skater", category: "Seniors", aspect: "landscape" },
  { id: 112, src: "/12.JPG", full: "/12.JPG", title: "Summer Vibes", category: "Seniors", aspect: "portrait" },
  { id: 113, src: "/13.jpg", full: "/13.jpg", title: "By the Fountain", category: "Seniors", aspect: "landscape" },
  { id: 114, src: "/14.JPG", full: "/14.JPG", title: "On the Steps", category: "Seniors", aspect: "portrait" },
  { id: 115, src: "/15.JPG", full: "/15.JPG", title: "Blue Sky", category: "Seniors", aspect: "landscape" },
  { id: 116, src: "/16.JPG", full: "/16.JPG", title: "En Pointe", category: "Seniors", aspect: "portrait" },
  { id: 117, src: "/17.JPG", full: "/17.JPG", title: "Varsity", category: "Seniors", aspect: "landscape" },
  { id: 118, src: "/18.jpg", full: "/18.jpg", title: "Letterman", category: "Seniors", aspect: "landscape" },
  { id: 119, src: "/19.JPG", full: "/19.JPG", title: "Fall Leaves", category: "Seniors", aspect: "landscape" },
  { id: 120, src: "/20.JPG", full: "/20.JPG", title: "Storefront", category: "Seniors", aspect: "portrait" },
  { id: 121, src: "/21.JPG", full: "/21.JPG", title: "SRT", category: "Seniors", aspect: "landscape" },
  { id: 122, src: "/22.jpg", full: "/22.jpg", title: "Sunflower", category: "Seniors", aspect: "portrait" },
  { id: 123, src: "/23.JPG", full: "/23.JPG", title: "Volleyball", category: "Seniors", aspect: "landscape" },
  { id: 124, src: "/24.JPG", full: "/24.JPG", title: "Reflection", category: "Seniors", aspect: "portrait" },
  { id: 200, src: "/f1.JPG", full: "/f1.JPG", title: "Barn Family", category: "Families", aspect: "landscape" },
  { id: 201, src: "/f2.JPG", full: "/f2.JPG", title: "Sisters", category: "Families", aspect: "landscape" },
  { id: 202, src: "/f3.JPG", full: "/f3.JPG", title: "Stripes & Smiles", category: "Families", aspect: "landscape" },
  { id: 203, src: "/f4.JPG", full: "/f4.JPG", title: "Tall Grass", category: "Families", aspect: "landscape" },
  { id: 204, src: "/f5.JPG", full: "/f5.JPG", title: "Hand in Hand", category: "Families", aspect: "landscape" },
  { id: 205, src: "/f6.JPG", full: "/f6.JPG", title: "Siblings", category: "Families", aspect: "landscape" },
  { id: 206, src: "/f7.JPG", full: "/f7.JPG", title: "Pine Trees", category: "Families", aspect: "landscape" },
  { id: 207, src: "/f8.JPG", full: "/f8.JPG", title: "Mommy & Son", category: "Families", aspect: "portrait" },
  { id: 208, src: "/f9.JPG", full: "/f9.JPG", title: "Little Ones", category: "Families", aspect: "landscape" },
  { id: 209, src: "/f10.JPG", full: "/f10.JPG", title: "Walking Together", category: "Families", aspect: "landscape" },
  { id: 210, src: "/f11.JPG", full: "/f11.JPG", title: "Autumn Family", category: "Families", aspect: "landscape" },
  { id: 211, src: "/f12.JPG", full: "/f12.JPG", title: "Fall Laughs", category: "Families", aspect: "landscape" },
  { id: 212, src: "/f13.JPG", full: "/f13.JPG", title: "Front Porch", category: "Families", aspect: "landscape" },
  { id: 213, src: "/f14.JPG", full: "/f14.JPG", title: "Upside Down", category: "Families", aspect: "landscape" },
  { id: 214, src: "/f15.JPG", full: "/f15.JPG", title: "Holiday Cuties", category: "Families", aspect: "landscape" },
  { id: 215, src: "/f16.JPG", full: "/f16.JPG", title: "First Steps", category: "Families", aspect: "landscape" },
  { id: 216, src: "/f17.JPG", full: "/f17.JPG", title: "Daddy's Girl", category: "Families", aspect: "landscape" },
  { id: 217, src: "/f18.JPG", full: "/f18.JPG", title: "Summer Family", category: "Families", aspect: "landscape" },
  { id: 218, src: "/f19.JPG", full: "/f19.JPG", title: "Looking Up", category: "Families", aspect: "landscape" },
  { id: 219, src: "/f20.JPG", full: "/f20.JPG", title: "The Whole Crew", category: "Families", aspect: "landscape" },
  { id: 220, src: "/F21.JPG", full: "/F21.JPG", title: "Beach Family", category: "Families", aspect: "landscape" },
  { id: 298, src: "/M00.JPG", full: "/M00.JPG", title: "Maternity Glow", category: "Milestones & Minis", aspect: "landscape" },
  { id: 299, src: "/M0.jpg", full: "/M0.jpg", title: "Mommy & Me", category: "Milestones & Minis", aspect: "landscape" },
  { id: 300, src: "/M1.JPG", full: "/M1.JPG", title: "Cake Smash", category: "Milestones & Minis", aspect: "landscape" },
  { id: 301, src: "/M2.JPG", full: "/M2.JPG", title: "Gender Reveal", category: "Milestones & Minis", aspect: "landscape" },
  { id: 303, src: "/M3.JPG", full: "/M3.JPG", title: "Fall Mini", category: "Milestones & Minis", aspect: "landscape" },
  { id: 304, src: "/M4.JPG", full: "/M4.JPG", title: "Newborn", category: "Milestones & Minis", aspect: "landscape" },
  { id: 305, src: "/M5.JPG", full: "/M5.JPG", title: "Little Boy", category: "Milestones & Minis", aspect: "landscape" },
  { id: 306, src: "/M6.JPG", full: "/M6.JPG", title: "Winter Maternity", category: "Milestones & Minis", aspect: "portrait" },
  { id: 307, src: "/M7.JPG", full: "/M7.JPG", title: "Holiday Mini", category: "Milestones & Minis", aspect: "landscape" },
  { id: 308, src: "/M8.JPG", full: "/M8.JPG", title: "Nose to Nose", category: "Milestones & Minis", aspect: "landscape" },
  { id: 309, src: "/M9.JPG", full: "/M9.JPG", title: "Back to School", category: "Milestones & Minis", aspect: "landscape" },
  { id: 310, src: "/M10.JPG", full: "/M10.JPG", title: "Sisters", category: "Milestones & Minis", aspect: "landscape" },
  { id: 311, src: "/M11.JPG", full: "/M11.JPG", title: "Engagement Pup", category: "Milestones & Minis", aspect: "landscape" },
  { id: 312, src: "/M12.JPG", full: "/M12.JPG", title: "In Love", category: "Milestones & Minis", aspect: "landscape" },
  { id: 313, src: "/M13.JPG", full: "/M13.JPG", title: "Breaking News", category: "Milestones & Minis", aspect: "landscape" },
  { id: 314, src: "/M14.jpg", full: "/M14.jpg", title: "Baby Aviator", category: "Milestones & Minis", aspect: "landscape" },
  { id: 315, src: "/M15.JPG", full: "/M15.JPG", title: "Merry Christmas", category: "Milestones & Minis", aspect: "landscape" },
  { id: 316, src: "/M16.JPG", full: "/M16.JPG", title: "Holiday Trio", category: "Milestones & Minis", aspect: "landscape" },
  { id: 317, src: "/M17.jpg", full: "/M17.jpg", title: "Little Adventurers", category: "Milestones & Minis", aspect: "landscape" },
  { id: 318, src: "/M18.JPG", full: "/M18.JPG", title: "Fall Kiss", category: "Milestones & Minis", aspect: "landscape" },
  { id: 319, src: "/M19.JPG", full: "/M19.JPG", title: "Little Diva", category: "Milestones & Minis", aspect: "landscape" },
  { id: 320, src: "/M20.JPG", full: "/M20.JPG", title: "Lilac Love", category: "Milestones & Minis", aspect: "landscape" },
  { id: 400, src: "/W0.JPG", full: "/W0.JPG", title: "Classic Getaway", category: "Weddings", aspect: "landscape" },
  { id: 401, src: "/W1.JPG", full: "/W1.JPG", title: "First Look", category: "Weddings", aspect: "landscape" },
  { id: 402, src: "/W2.JPG", full: "/W2.JPG", title: "Wedding Party", category: "Weddings", aspect: "landscape" },
  { id: 403, src: "/W3.JPG", full: "/W3.JPG", title: "Full Crew", category: "Weddings", aspect: "landscape" },
  { id: 404, src: "/W4.JPG", full: "/W4.JPG", title: "The Dress", category: "Weddings", aspect: "landscape" },
  { id: 405, src: "/W5.JPG", full: "/W5.JPG", title: "Down the Aisle", category: "Weddings", aspect: "landscape" },
  { id: 406, src: "/W6.jpg", full: "/W6.jpg", title: "Golden Couple", category: "Weddings", aspect: "landscape" },
  { id: 407, src: "/W7.JPG", full: "/W7.JPG", title: "Bride & Bouquet", category: "Weddings", aspect: "landscape" },
  { id: 408, src: "/W8.JPG", full: "/W8.JPG", title: "Getting Ready", category: "Weddings", aspect: "landscape" },
  { id: 409, src: "/W9.JPG", full: "/W9.JPG", title: "On the Dock", category: "Weddings", aspect: "landscape" },
  { id: 410, src: "/W10.JPG", full: "/W10.JPG", title: "Golf Cart Exit", category: "Weddings", aspect: "landscape" },
  { id: 411, src: "/W11.JPG", full: "/W11.JPG", title: "The Rings", category: "Weddings", aspect: "landscape" },
  { id: 412, src: "/W12.JPG", full: "/W12.JPG", title: "Fire Truck", category: "Weddings", aspect: "landscape" },
  { id: 413, src: "/W13.JPG", full: "/W13.JPG", title: "Firefighter Bride", category: "Weddings", aspect: "landscape" },
  { id: 414, src: "/W14.JPG", full: "/W14.JPG", title: "Boots & Dresses", category: "Weddings", aspect: "landscape" },
  { id: 415, src: "/W15.JPG", full: "/W15.JPG", title: "In His Hands", category: "Weddings", aspect: "landscape" },
  { id: 416, src: "/W16.JPG", full: "/W16.JPG", title: "Red Barn First Look", category: "Weddings", aspect: "landscape" },
  { id: 417, src: "/W17.JPG", full: "/W17.JPG", title: "String Lights", category: "Weddings", aspect: "landscape" },
  { id: 418, src: "/W18.JPG", full: "/W18.JPG", title: "The Ceremony", category: "Weddings", aspect: "landscape" },
  { id: 419, src: "/W19.JPG", full: "/W19.JPG", title: "Under the Veil", category: "Weddings", aspect: "landscape" },
];

export const TESTIMONIALS = [
  { name: "The Martinez Family", text: "Rebecca is the kind of person who remembers your kids\u2019 names, asks about your dog, and somehow captures your family in a way that makes you think \u2018oh wow, we actually look like THAT.\u2019 Our Kensington session last fall is framed all over our house now. Obsessed.", event: "Annual Family Session \u00b7 Brighton" },
  { name: "Jennifer, Mom of Emma", text: "My daughter told me she\u2019d hate the whole thing. She ended up not wanting to leave. Rebecca played her favorite music, hyped her up the whole time, and made her feel like a literal supermodel. Every single photo from Island Lake is a keeper.", event: "Senior Portrait Session \u00b7 White Lake" },
  { name: "The Thompsons", text: "We\u2019ve been going back to Rebecca every year since 2017. She\u2019s basically part of our family at this point. Her natural light style makes every session feel effortless, and the photos somehow keep getting better every single year.", event: "Family Sessions \u00b7 Howell" },
];

export const SERVICES = [
  { category: <>
    <span style={{ display: "block" }}>Senior Sessions</span>
    <span style={{
      display: "block",
      fontFamily: "var(--font-body)",
      fontSize: "0.72rem",
      color: "var(--muted)",
      fontWeight: 300,
      fontStyle: "italic",
      lineHeight: 1.6,
      marginTop: "8px",
    }}>
      (all senior collections include a private online gallery for sharing and download and print release)
    </span>
    <span style={{
      display: "block",
      fontFamily: "var(--font-body)",
      fontSize: "0.72rem",
      color: "var(--muted)",
      fontWeight: 300,
      fontStyle: "italic",
      lineHeight: 1.6,
      marginTop: "6px",
    }}>
      Specific locations may require a rental fee.
    </span>
  </>, icon: "\u2727", collections: [
    { name: "Senior Mini Session", price: "$350", desc: "45 minutes. 1 location. 15 digital images — fast, fun, and affordable." },
    { name: "Senior Full Session", price: "$600", desc: "The ultimate senior experience \u2014 2 hours. 1 location. 25+ digital images. $20 product credit." },
    { name: "Senior Split Session", price: "$700", desc: "Same full session split across two dates \u2014 perfect for seasonal variety or a second look.\n2 sessions. 2 dates. 50+ digital images. $30 product credit." },
    { name: "Senior DUO Session", price: "$700", desc: "Grab your best friend! Two seniors, one epic session. Individual and duo shots included.\n2 hours. 1 location. 25+ digital images each. $20 product credit each." },
  ]},
  { category: <>
    <span style={{ display: "block" }}>Family Sessions</span>
    <span style={{
      display: "block",
      fontFamily: "var(--font-body)",
      fontSize: "0.72rem",
      color: "var(--muted)",
      fontWeight: 300,
      fontStyle: "italic",
      lineHeight: 1.6,
      marginTop: "8px",
    }}>
      (all family collections include a private online gallery for sharing and download and print release)
    </span>
    <span style={{
      display: "block",
      fontFamily: "var(--font-body)",
      fontSize: "0.72rem",
      color: "var(--muted)",
      fontWeight: 300,
      fontStyle: "italic",
      lineHeight: 1.6,
      marginTop: "6px",
    }}>
      Specific locations may require a rental fee.
    </span>
  </>, icon: "\u2727", collections: [
    { name: "Family Mini Session", price: "$175", desc: "Perfect for holiday cards, announcements or just because your kiddos are growing too fast!\n30 minutes. 1 location. 10 digital images." },
    { name: "Family Full Session", price: "$350", desc: "Bring the family and let's have some fun!\n1 hour. 1 location. 25+ digital images. $20 product credit." },
    { name: "Milestone Session", price: "$350", desc: "Maternity, engagements, birthdays - life's biggest chapters.\n1 hour. 1 location. 25+ digital images. $20 product credit." },
  ]},
  { category: "Weddings", icon: "\u2727", collections: [
    { name: "Silver", price: "$1200", desc: "6 hours of coverage on your wedding day." },
    { name: "Gold", price: "$2500", desc: "engagement session. 8 hours of coverage on your wedding day. $50 product credit." },
    { name: "Platinum", price: "$3500", desc: "engagement session. full day coverage on your wedding day. second photographer. $100 product credit." },
    { name: "The Bronze", price: "Micro Wedding Collections", desc: "More and more couples are skipping the big wedding and just getting married — courthouse steps, a backyard with their parents, even a cupcake shop with their best friend as the witness. These collections capture those intimate, no-fuss celebrations with the same quality and care as a full wedding — just scaled to fit the moment." },
    { name: "The Signing", price: "$150", desc: "Micro wedding. Quick, beautiful, done. Your marriage deserves at least this.\n20 minutes. The ceremony, the signing, the first kiss. One location. 15+ digital images." },
    { name: "The Moment", price: "Starting at $350", desc: "The ceremony, the signing and portraits of the new couple afterward. 25+ digital images" },
  ]},
];

export const FAQS = [
  { q: "How far in advance should I book?", a: "As soon as you know what season you would like, please reach out to get on the schedule. For senior portraits, 3\u20136 months ahead is ideal. Family sessions usually book 1\u20133 months out. Mini sessions sell out within DAYS of advertising a special (due to limited spots). Follow on Facebook and Instagram @bellavitabyrebecca or join my email list for first dibs!" },
  { q: "How many outfit changes can I bring?", a: "Depending on the session you choose...Senior's should bring up to 3 outfit changes. For families, one coordination look usually works. If you are booking a family full, a backup for the kiddos is always a good idea. Feel free to send me option choices if you are looking for some input. You will receive a detailed style guide with tips once you have booked your session!" },
  { q: "What happens if it rains?", a: "Welcome to Michigan! I\u2019ll text you 24 hours before and we\u2019ll reschedule \u2014 no extra charge. A little overcast? Chef\u2019s kiss for photos." },
  { q: "Where do sessions take place?", a: "Depending on the season and your vibe...I've got lots of ideas for locations. I have shot at dozens of locations in Southeast Michigan and beyond and I am always up for new places if you have a specific location in mind!" },
  { q: "When will I receive my photos?", a: "I will send you a link to your private gallery, along with a print release within 2\u20133 weeks. You can view, download and share the link with family and friends. This will allow parents, grandparents and family members to download their favorites as well and even order products if they chose." },
];

export const GOOGLE_REVIEWS = [
  { name: "Sarah M.", stars: 5, text: "If you\u2019re on the fence \u2014 just book her. My daughter came home glowing. The photos are unreal.", date: "2 months ago" },
  { name: "The Nguyen Family", stars: 5, text: "Tried two other photographers before Rebecca. Night and day difference. Her natural light style is SO much better than a studio.", date: "3 months ago" },
  { name: "Amanda K.", stars: 5, text: "The whole experience is incredible start to finish. She sends a style guide, texts about outfits, remembers every detail.", date: "1 month ago" },
  { name: "David & Lisa T.", stars: 5, text: "She photographed our family of 7 including a toddler who refused to sit still and a teenager who refused to smile. Amazing shots of BOTH.", date: "4 months ago" },
];

export const PRODUCTS = [
  { name: "Gallery Wraps", description: "High quality, rich, textured canvas products that are fade resistant and ready to hang.", icon: "\u2727" },
  { name: "Acrylics", description: "Crafted premium plexiglass showcasing vivid and modern design.", icon: "\u2727" },
  { name: "Metals", description: "Sleek and modern aluminum products that are fade and scratch resistant.", icon: "\u2727" },
  { name: "Albums", description: "Personalized photobooks to luxurious Heirloom albums.", icon: "\u2727" },
  { name: "Grad Gear", description: "Announcements, Invites, Banners and Thank you cards featuring your senior's favorite images.", icon: "\u2727" },
  { name: "Other Awesome Goods", description: "", icon: "\u2727" },
];

export const DEFAULT_CLIENT_GALLERIES = [
  {
    "id": "diya-grad-party",
    "clientName": "Diya Grad Party",
    "password": "diya",
    "sessionType": "Other",
    "date": "2026-06-20",
    "coverImage": "/clients/diya-grad-party/IMG_7190.JPG",
    "images": [
      {
        "src": "/clients/diya-grad-party/IMG_7190.JPG",
        "full": "/clients/diya-grad-party/IMG_7190.JPG",
        "title": "Diya Grad Party 01"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7192.JPG",
        "full": "/clients/diya-grad-party/IMG_7192.JPG",
        "title": "Diya Grad Party 02"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7193.JPG",
        "full": "/clients/diya-grad-party/IMG_7193.JPG",
        "title": "Diya Grad Party 03"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7194.JPG",
        "full": "/clients/diya-grad-party/IMG_7194.JPG",
        "title": "Diya Grad Party 04"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7195.JPG",
        "full": "/clients/diya-grad-party/IMG_7195.JPG",
        "title": "Diya Grad Party 05"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7196.JPG",
        "full": "/clients/diya-grad-party/IMG_7196.JPG",
        "title": "Diya Grad Party 06"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7198.JPG",
        "full": "/clients/diya-grad-party/IMG_7198.JPG",
        "title": "Diya Grad Party 07"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7199.JPG",
        "full": "/clients/diya-grad-party/IMG_7199.JPG",
        "title": "Diya Grad Party 08"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7200.JPG",
        "full": "/clients/diya-grad-party/IMG_7200.JPG",
        "title": "Diya Grad Party 09"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7201.JPG",
        "full": "/clients/diya-grad-party/IMG_7201.JPG",
        "title": "Diya Grad Party 10"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7202.JPG",
        "full": "/clients/diya-grad-party/IMG_7202.JPG",
        "title": "Diya Grad Party 11"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7205.JPG",
        "full": "/clients/diya-grad-party/IMG_7205.JPG",
        "title": "Diya Grad Party 12"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7206.JPG",
        "full": "/clients/diya-grad-party/IMG_7206.JPG",
        "title": "Diya Grad Party 13"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7209.JPG",
        "full": "/clients/diya-grad-party/IMG_7209.JPG",
        "title": "Diya Grad Party 14"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7210.JPG",
        "full": "/clients/diya-grad-party/IMG_7210.JPG",
        "title": "Diya Grad Party 15"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7213.JPG",
        "full": "/clients/diya-grad-party/IMG_7213.JPG",
        "title": "Diya Grad Party 16"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7214.JPG",
        "full": "/clients/diya-grad-party/IMG_7214.JPG",
        "title": "Diya Grad Party 17"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7215.JPG",
        "full": "/clients/diya-grad-party/IMG_7215.JPG",
        "title": "Diya Grad Party 18"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7216.JPG",
        "full": "/clients/diya-grad-party/IMG_7216.JPG",
        "title": "Diya Grad Party 19"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7217.JPG",
        "full": "/clients/diya-grad-party/IMG_7217.JPG",
        "title": "Diya Grad Party 20"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7218.JPG",
        "full": "/clients/diya-grad-party/IMG_7218.JPG",
        "title": "Diya Grad Party 21"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7219.JPG",
        "full": "/clients/diya-grad-party/IMG_7219.JPG",
        "title": "Diya Grad Party 22"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7220.JPG",
        "full": "/clients/diya-grad-party/IMG_7220.JPG",
        "title": "Diya Grad Party 23"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7221.JPG",
        "full": "/clients/diya-grad-party/IMG_7221.JPG",
        "title": "Diya Grad Party 24"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7222.JPG",
        "full": "/clients/diya-grad-party/IMG_7222.JPG",
        "title": "Diya Grad Party 25"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7224.JPG",
        "full": "/clients/diya-grad-party/IMG_7224.JPG",
        "title": "Diya Grad Party 26"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7225.JPG",
        "full": "/clients/diya-grad-party/IMG_7225.JPG",
        "title": "Diya Grad Party 27"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7227.JPG",
        "full": "/clients/diya-grad-party/IMG_7227.JPG",
        "title": "Diya Grad Party 28"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7229.JPG",
        "full": "/clients/diya-grad-party/IMG_7229.JPG",
        "title": "Diya Grad Party 29"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7230.JPG",
        "full": "/clients/diya-grad-party/IMG_7230.JPG",
        "title": "Diya Grad Party 30"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7232.JPG",
        "full": "/clients/diya-grad-party/IMG_7232.JPG",
        "title": "Diya Grad Party 31"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7233.JPG",
        "full": "/clients/diya-grad-party/IMG_7233.JPG",
        "title": "Diya Grad Party 32"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7234.JPG",
        "full": "/clients/diya-grad-party/IMG_7234.JPG",
        "title": "Diya Grad Party 33"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7235.JPG",
        "full": "/clients/diya-grad-party/IMG_7235.JPG",
        "title": "Diya Grad Party 34"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7236.JPG",
        "full": "/clients/diya-grad-party/IMG_7236.JPG",
        "title": "Diya Grad Party 35"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7237.JPG",
        "full": "/clients/diya-grad-party/IMG_7237.JPG",
        "title": "Diya Grad Party 36"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7238.JPG",
        "full": "/clients/diya-grad-party/IMG_7238.JPG",
        "title": "Diya Grad Party 37"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7239.JPG",
        "full": "/clients/diya-grad-party/IMG_7239.JPG",
        "title": "Diya Grad Party 38"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7240.JPG",
        "full": "/clients/diya-grad-party/IMG_7240.JPG",
        "title": "Diya Grad Party 39"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7242.JPG",
        "full": "/clients/diya-grad-party/IMG_7242.JPG",
        "title": "Diya Grad Party 40"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7243.JPG",
        "full": "/clients/diya-grad-party/IMG_7243.JPG",
        "title": "Diya Grad Party 41"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7244.JPG",
        "full": "/clients/diya-grad-party/IMG_7244.JPG",
        "title": "Diya Grad Party 42"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7245.JPG",
        "full": "/clients/diya-grad-party/IMG_7245.JPG",
        "title": "Diya Grad Party 43"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7246.JPG",
        "full": "/clients/diya-grad-party/IMG_7246.JPG",
        "title": "Diya Grad Party 44"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7247.JPG",
        "full": "/clients/diya-grad-party/IMG_7247.JPG",
        "title": "Diya Grad Party 45"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7248.JPG",
        "full": "/clients/diya-grad-party/IMG_7248.JPG",
        "title": "Diya Grad Party 46"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7250.JPG",
        "full": "/clients/diya-grad-party/IMG_7250.JPG",
        "title": "Diya Grad Party 47"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7254.JPG",
        "full": "/clients/diya-grad-party/IMG_7254.JPG",
        "title": "Diya Grad Party 48"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7255.JPG",
        "full": "/clients/diya-grad-party/IMG_7255.JPG",
        "title": "Diya Grad Party 49"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7257.JPG",
        "full": "/clients/diya-grad-party/IMG_7257.JPG",
        "title": "Diya Grad Party 50"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7258.JPG",
        "full": "/clients/diya-grad-party/IMG_7258.JPG",
        "title": "Diya Grad Party 51"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7260.JPG",
        "full": "/clients/diya-grad-party/IMG_7260.JPG",
        "title": "Diya Grad Party 52"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7265.JPG",
        "full": "/clients/diya-grad-party/IMG_7265.JPG",
        "title": "Diya Grad Party 53"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7266.JPG",
        "full": "/clients/diya-grad-party/IMG_7266.JPG",
        "title": "Diya Grad Party 54"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7269.JPG",
        "full": "/clients/diya-grad-party/IMG_7269.JPG",
        "title": "Diya Grad Party 55"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7271.JPG",
        "full": "/clients/diya-grad-party/IMG_7271.JPG",
        "title": "Diya Grad Party 56"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7272.JPG",
        "full": "/clients/diya-grad-party/IMG_7272.JPG",
        "title": "Diya Grad Party 57"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7273.JPG",
        "full": "/clients/diya-grad-party/IMG_7273.JPG",
        "title": "Diya Grad Party 58"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7274.JPG",
        "full": "/clients/diya-grad-party/IMG_7274.JPG",
        "title": "Diya Grad Party 59"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7275.JPG",
        "full": "/clients/diya-grad-party/IMG_7275.JPG",
        "title": "Diya Grad Party 60"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7276.JPG",
        "full": "/clients/diya-grad-party/IMG_7276.JPG",
        "title": "Diya Grad Party 61"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7278.JPG",
        "full": "/clients/diya-grad-party/IMG_7278.JPG",
        "title": "Diya Grad Party 62"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7283.JPG",
        "full": "/clients/diya-grad-party/IMG_7283.JPG",
        "title": "Diya Grad Party 63"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7284.JPG",
        "full": "/clients/diya-grad-party/IMG_7284.JPG",
        "title": "Diya Grad Party 64"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7288.JPG",
        "full": "/clients/diya-grad-party/IMG_7288.JPG",
        "title": "Diya Grad Party 65"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7290.JPG",
        "full": "/clients/diya-grad-party/IMG_7290.JPG",
        "title": "Diya Grad Party 66"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7291.JPG",
        "full": "/clients/diya-grad-party/IMG_7291.JPG",
        "title": "Diya Grad Party 67"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7292.JPG",
        "full": "/clients/diya-grad-party/IMG_7292.JPG",
        "title": "Diya Grad Party 68"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7293.JPG",
        "full": "/clients/diya-grad-party/IMG_7293.JPG",
        "title": "Diya Grad Party 69"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7296.JPG",
        "full": "/clients/diya-grad-party/IMG_7296.JPG",
        "title": "Diya Grad Party 70"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7297.JPG",
        "full": "/clients/diya-grad-party/IMG_7297.JPG",
        "title": "Diya Grad Party 71"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7299.JPG",
        "full": "/clients/diya-grad-party/IMG_7299.JPG",
        "title": "Diya Grad Party 72"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7300.JPG",
        "full": "/clients/diya-grad-party/IMG_7300.JPG",
        "title": "Diya Grad Party 73"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7301.JPG",
        "full": "/clients/diya-grad-party/IMG_7301.JPG",
        "title": "Diya Grad Party 74"
      },
      {
        "src": "/clients/diya-grad-party/IMG_7303.JPG",
        "full": "/clients/diya-grad-party/IMG_7303.JPG",
        "title": "Diya Grad Party 75"
      }
    ]
  },
  {
    "id": "casper-family",
    "clientName": "Casper Family",
    "password": "casper2026",
    "sessionType": "Family Session",
    "date": "2026-08-10",
    "coverImage": "/clients/casper-family/IMG_7400.JPG",
    "images": [
      {
        "src": "/clients/casper-family/IMG_7400.JPG",
        "full": "/clients/casper-family/IMG_7400.JPG",
        "title": "Casper Family 01"
      },
      {
        "src": "/clients/casper-family/IMG_7401.jpg",
        "full": "/clients/casper-family/IMG_7401.jpg",
        "title": "Casper Family 02"
      },
      {
        "src": "/clients/casper-family/IMG_7403.jpg",
        "full": "/clients/casper-family/IMG_7403.jpg",
        "title": "Casper Family 03"
      },
      {
        "src": "/clients/casper-family/IMG_7454 (2).jpg",
        "full": "/clients/casper-family/IMG_7454 (2).jpg",
        "title": "Casper Family 04"
      },
      {
        "src": "/clients/casper-family/IMG_7454.jpg",
        "full": "/clients/casper-family/IMG_7454.jpg",
        "title": "Casper Family 05"
      },
      {
        "src": "/clients/casper-family/IMG_7463 (2).jpg",
        "full": "/clients/casper-family/IMG_7463 (2).jpg",
        "title": "Casper Family 06"
      },
      {
        "src": "/clients/casper-family/IMG_7463.jpg",
        "full": "/clients/casper-family/IMG_7463.jpg",
        "title": "Casper Family 07"
      },
      {
        "src": "/clients/casper-family/IMG_7464.jpg",
        "full": "/clients/casper-family/IMG_7464.jpg",
        "title": "Casper Family 08"
      },
      {
        "src": "/clients/casper-family/IMG_7471.JPG",
        "full": "/clients/casper-family/IMG_7471.JPG",
        "title": "Casper Family 09"
      },
      {
        "src": "/clients/casper-family/IMG_7473.jpg",
        "full": "/clients/casper-family/IMG_7473.jpg",
        "title": "Casper Family 10"
      },
      {
        "src": "/clients/casper-family/IMG_7477.jpg",
        "full": "/clients/casper-family/IMG_7477.jpg",
        "title": "Casper Family 11"
      },
      {
        "src": "/clients/casper-family/IMG_7479.jpg",
        "full": "/clients/casper-family/IMG_7479.jpg",
        "title": "Casper Family 12"
      },
      {
        "src": "/clients/casper-family/IMG_7484.jpg",
        "full": "/clients/casper-family/IMG_7484.jpg",
        "title": "Casper Family 13"
      },
      {
        "src": "/clients/casper-family/IMG_7497.jpg",
        "full": "/clients/casper-family/IMG_7497.jpg",
        "title": "Casper Family 14"
      },
      {
        "src": "/clients/casper-family/IMG_7517 (2).jpg",
        "full": "/clients/casper-family/IMG_7517 (2).jpg",
        "title": "Casper Family 15"
      },
      {
        "src": "/clients/casper-family/IMG_7517.jpg",
        "full": "/clients/casper-family/IMG_7517.jpg",
        "title": "Casper Family 16"
      },
      {
        "src": "/clients/casper-family/IMG_7521.jpg",
        "full": "/clients/casper-family/IMG_7521.jpg",
        "title": "Casper Family 17"
      },
      {
        "src": "/clients/casper-family/IMG_7547.jpg",
        "full": "/clients/casper-family/IMG_7547.jpg",
        "title": "Casper Family 18"
      },
      {
        "src": "/clients/casper-family/IMG_7548.jpg",
        "full": "/clients/casper-family/IMG_7548.jpg",
        "title": "Casper Family 19"
      },
      {
        "src": "/clients/casper-family/IMG_7551.jpg",
        "full": "/clients/casper-family/IMG_7551.jpg",
        "title": "Casper Family 20"
      },
      {
        "src": "/clients/casper-family/IMG_7557.jpg",
        "full": "/clients/casper-family/IMG_7557.jpg",
        "title": "Casper Family 21"
      },
      {
        "src": "/clients/casper-family/IMG_7569.jpg",
        "full": "/clients/casper-family/IMG_7569.jpg",
        "title": "Casper Family 22"
      },
      {
        "src": "/clients/casper-family/IMG_7579.jpg",
        "full": "/clients/casper-family/IMG_7579.jpg",
        "title": "Casper Family 23"
      },
      {
        "src": "/clients/casper-family/IMG_7580.jpg",
        "full": "/clients/casper-family/IMG_7580.jpg",
        "title": "Casper Family 24"
      },
      {
        "src": "/clients/casper-family/IMG_7586.jpg",
        "full": "/clients/casper-family/IMG_7586.jpg",
        "title": "Casper Family 25"
      },
      {
        "src": "/clients/casper-family/IMG_7593.jpg",
        "full": "/clients/casper-family/IMG_7593.jpg",
        "title": "Casper Family 26"
      },
      {
        "src": "/clients/casper-family/IMG_7607 (2).jpg",
        "full": "/clients/casper-family/IMG_7607 (2).jpg",
        "title": "Casper Family 27"
      },
      {
        "src": "/clients/casper-family/IMG_7607.jpg",
        "full": "/clients/casper-family/IMG_7607.jpg",
        "title": "Casper Family 28"
      },
      {
        "src": "/clients/casper-family/IMG_7608.jpg",
        "full": "/clients/casper-family/IMG_7608.jpg",
        "title": "Casper Family 29"
      },
      {
        "src": "/clients/casper-family/IMG_7609.jpg",
        "full": "/clients/casper-family/IMG_7609.jpg",
        "title": "Casper Family 30"
      }
    ]
  },
  {
    "id": "media-day-lhs-varisty-pom",
    "clientName": "Media Day LHS Varisty POM",
    "password": "lhsvarsity26",
    "sessionType": "Other",
    "date": "2026-08-20",
    "coverImage": "/clients/media-day-lhs-varisty-pom/BANNER ADRIANNA.jpg",
    "images": [
      {
        "src": "/clients/media-day-lhs-varisty-pom/BANNER ADRIANNA.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/BANNER ADRIANNA.jpg",
        "title": "Media Day LHS Varisty POM 01"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/BANNER CAM.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/BANNER CAM.jpg",
        "title": "Media Day LHS Varisty POM 02"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/BANNER GABBY.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/BANNER GABBY.jpg",
        "title": "Media Day LHS Varisty POM 03"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/BANNER PRESLEY.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/BANNER PRESLEY.jpg",
        "title": "Media Day LHS Varisty POM 04"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/BANNER VALENTINA.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/BANNER VALENTINA.jpg",
        "title": "Media Day LHS Varisty POM 05"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7669.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7669.jpg",
        "title": "Media Day LHS Varisty POM 06"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7708.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7708.jpg",
        "title": "Media Day LHS Varisty POM 07"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7724.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7724.jpg",
        "title": "Media Day LHS Varisty POM 08"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7732.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7732.jpg",
        "title": "Media Day LHS Varisty POM 09"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7733.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7733.jpg",
        "title": "Media Day LHS Varisty POM 10"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7740.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7740.jpg",
        "title": "Media Day LHS Varisty POM 11"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7741.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7741.jpg",
        "title": "Media Day LHS Varisty POM 12"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7743.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7743.jpg",
        "title": "Media Day LHS Varisty POM 13"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7753.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7753.jpg",
        "title": "Media Day LHS Varisty POM 14"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7756.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7756.jpg",
        "title": "Media Day LHS Varisty POM 15"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7767.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7767.jpg",
        "title": "Media Day LHS Varisty POM 16"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7770.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7770.jpg",
        "title": "Media Day LHS Varisty POM 17"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7777.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7777.jpg",
        "title": "Media Day LHS Varisty POM 18"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7778.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7778.jpg",
        "title": "Media Day LHS Varisty POM 19"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7785.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7785.jpg",
        "title": "Media Day LHS Varisty POM 20"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7786.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7786.jpg",
        "title": "Media Day LHS Varisty POM 21"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7788.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7788.jpg",
        "title": "Media Day LHS Varisty POM 22"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7801 (1).jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7801 (1).jpg",
        "title": "Media Day LHS Varisty POM 23"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7801.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7801.jpg",
        "title": "Media Day LHS Varisty POM 24"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7805.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7805.jpg",
        "title": "Media Day LHS Varisty POM 25"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7818.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7818.jpg",
        "title": "Media Day LHS Varisty POM 26"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7821.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7821.jpg",
        "title": "Media Day LHS Varisty POM 27"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7831.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7831.jpg",
        "title": "Media Day LHS Varisty POM 28"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7832 (2).jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7832 (2).jpg",
        "title": "Media Day LHS Varisty POM 29"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7832.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7832.jpg",
        "title": "Media Day LHS Varisty POM 30"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7840.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7840.jpg",
        "title": "Media Day LHS Varisty POM 31"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7868 (1).jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7868 (1).jpg",
        "title": "Media Day LHS Varisty POM 32"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7868.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7868.jpg",
        "title": "Media Day LHS Varisty POM 33"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7872.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7872.jpg",
        "title": "Media Day LHS Varisty POM 34"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7878.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7878.jpg",
        "title": "Media Day LHS Varisty POM 35"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7898.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7898.jpg",
        "title": "Media Day LHS Varisty POM 36"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7903.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7903.jpg",
        "title": "Media Day LHS Varisty POM 37"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7915.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7915.jpg",
        "title": "Media Day LHS Varisty POM 38"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7916.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7916.jpg",
        "title": "Media Day LHS Varisty POM 39"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7919.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7919.jpg",
        "title": "Media Day LHS Varisty POM 40"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7931.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7931.jpg",
        "title": "Media Day LHS Varisty POM 41"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7932.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7932.jpg",
        "title": "Media Day LHS Varisty POM 42"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7937.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7937.jpg",
        "title": "Media Day LHS Varisty POM 43"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7943 (1).jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7943 (1).jpg",
        "title": "Media Day LHS Varisty POM 44"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7943.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7943.jpg",
        "title": "Media Day LHS Varisty POM 45"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7946.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7946.jpg",
        "title": "Media Day LHS Varisty POM 46"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7948.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7948.jpg",
        "title": "Media Day LHS Varisty POM 47"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7956.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7956.jpg",
        "title": "Media Day LHS Varisty POM 48"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7958.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7958.jpg",
        "title": "Media Day LHS Varisty POM 49"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7963.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7963.jpg",
        "title": "Media Day LHS Varisty POM 50"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7971 (1).jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7971 (1).jpg",
        "title": "Media Day LHS Varisty POM 51"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_7971.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_7971.jpg",
        "title": "Media Day LHS Varisty POM 52"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8053.JPG",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8053.JPG",
        "title": "Media Day LHS Varisty POM 53"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8056.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8056.jpg",
        "title": "Media Day LHS Varisty POM 54"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8074.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8074.jpg",
        "title": "Media Day LHS Varisty POM 55"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8083.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8083.jpg",
        "title": "Media Day LHS Varisty POM 56"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8085.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8085.jpg",
        "title": "Media Day LHS Varisty POM 57"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8091.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8091.jpg",
        "title": "Media Day LHS Varisty POM 58"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8099.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8099.jpg",
        "title": "Media Day LHS Varisty POM 59"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8113.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8113.jpg",
        "title": "Media Day LHS Varisty POM 60"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8118.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8118.jpg",
        "title": "Media Day LHS Varisty POM 61"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8140.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8140.jpg",
        "title": "Media Day LHS Varisty POM 62"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8146.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8146.jpg",
        "title": "Media Day LHS Varisty POM 63"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8149 (1).jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8149 (1).jpg",
        "title": "Media Day LHS Varisty POM 64"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8149.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8149.jpg",
        "title": "Media Day LHS Varisty POM 65"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8154.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8154.jpg",
        "title": "Media Day LHS Varisty POM 66"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8165.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8165.jpg",
        "title": "Media Day LHS Varisty POM 67"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8169.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8169.jpg",
        "title": "Media Day LHS Varisty POM 68"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8172.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8172.jpg",
        "title": "Media Day LHS Varisty POM 69"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8182.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8182.jpg",
        "title": "Media Day LHS Varisty POM 70"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8185.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8185.jpg",
        "title": "Media Day LHS Varisty POM 71"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8188.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8188.jpg",
        "title": "Media Day LHS Varisty POM 72"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8191.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8191.jpg",
        "title": "Media Day LHS Varisty POM 73"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8194.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8194.jpg",
        "title": "Media Day LHS Varisty POM 74"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8199.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8199.jpg",
        "title": "Media Day LHS Varisty POM 75"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8201.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8201.jpg",
        "title": "Media Day LHS Varisty POM 76"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8209.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8209.jpg",
        "title": "Media Day LHS Varisty POM 77"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8214.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8214.jpg",
        "title": "Media Day LHS Varisty POM 78"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8218.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8218.jpg",
        "title": "Media Day LHS Varisty POM 79"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8220.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8220.jpg",
        "title": "Media Day LHS Varisty POM 80"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8232.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8232.jpg",
        "title": "Media Day LHS Varisty POM 81"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8245.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8245.jpg",
        "title": "Media Day LHS Varisty POM 82"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8249.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8249.jpg",
        "title": "Media Day LHS Varisty POM 83"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8265.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8265.jpg",
        "title": "Media Day LHS Varisty POM 84"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8270.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8270.jpg",
        "title": "Media Day LHS Varisty POM 85"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8274.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8274.jpg",
        "title": "Media Day LHS Varisty POM 86"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8275.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8275.jpg",
        "title": "Media Day LHS Varisty POM 87"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8286.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8286.jpg",
        "title": "Media Day LHS Varisty POM 88"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8297.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8297.jpg",
        "title": "Media Day LHS Varisty POM 89"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8298.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8298.jpg",
        "title": "Media Day LHS Varisty POM 90"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8305.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8305.jpg",
        "title": "Media Day LHS Varisty POM 91"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8308.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8308.jpg",
        "title": "Media Day LHS Varisty POM 92"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8310.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8310.jpg",
        "title": "Media Day LHS Varisty POM 93"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8312.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8312.jpg",
        "title": "Media Day LHS Varisty POM 94"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8315.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8315.jpg",
        "title": "Media Day LHS Varisty POM 95"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8316.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8316.jpg",
        "title": "Media Day LHS Varisty POM 96"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8322.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8322.jpg",
        "title": "Media Day LHS Varisty POM 97"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8325.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8325.jpg",
        "title": "Media Day LHS Varisty POM 98"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8337.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8337.jpg",
        "title": "Media Day LHS Varisty POM 99"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8338.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8338.jpg",
        "title": "Media Day LHS Varisty POM 100"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8358.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8358.jpg",
        "title": "Media Day LHS Varisty POM 101"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8361.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8361.jpg",
        "title": "Media Day LHS Varisty POM 102"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8367.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8367.jpg",
        "title": "Media Day LHS Varisty POM 103"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8370.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8370.jpg",
        "title": "Media Day LHS Varisty POM 104"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8374.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8374.jpg",
        "title": "Media Day LHS Varisty POM 105"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8382.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8382.jpg",
        "title": "Media Day LHS Varisty POM 106"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8387.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8387.jpg",
        "title": "Media Day LHS Varisty POM 107"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8390.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8390.jpg",
        "title": "Media Day LHS Varisty POM 108"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8395.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8395.jpg",
        "title": "Media Day LHS Varisty POM 109"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8396.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8396.jpg",
        "title": "Media Day LHS Varisty POM 110"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8404.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8404.jpg",
        "title": "Media Day LHS Varisty POM 111"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8408.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8408.jpg",
        "title": "Media Day LHS Varisty POM 112"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8416.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8416.jpg",
        "title": "Media Day LHS Varisty POM 113"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8420.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8420.jpg",
        "title": "Media Day LHS Varisty POM 114"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8434.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8434.jpg",
        "title": "Media Day LHS Varisty POM 115"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8438.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8438.jpg",
        "title": "Media Day LHS Varisty POM 116"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8441.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8441.jpg",
        "title": "Media Day LHS Varisty POM 117"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8444.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8444.jpg",
        "title": "Media Day LHS Varisty POM 118"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8449.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8449.jpg",
        "title": "Media Day LHS Varisty POM 119"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8455 (1).jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8455 (1).jpg",
        "title": "Media Day LHS Varisty POM 120"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8455.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8455.jpg",
        "title": "Media Day LHS Varisty POM 121"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8463.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8463.jpg",
        "title": "Media Day LHS Varisty POM 122"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8470.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8470.jpg",
        "title": "Media Day LHS Varisty POM 123"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8476.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8476.jpg",
        "title": "Media Day LHS Varisty POM 124"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8478.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8478.jpg",
        "title": "Media Day LHS Varisty POM 125"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8485.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8485.jpg",
        "title": "Media Day LHS Varisty POM 126"
      },
      {
        "src": "/clients/media-day-lhs-varisty-pom/IMG_8490.jpg",
        "full": "/clients/media-day-lhs-varisty-pom/IMG_8490.jpg",
        "title": "Media Day LHS Varisty POM 127"
      }
    ]
  },
  {
    "id": "media-day-lhs-jv",
    "clientName": "Media Day LHS JV",
    "password": "jvteam26",
    "sessionType": "Other",
    "date": "2026-08-20",
    "coverImage": "/clients/media-day-lhs-jv/IMG_8500 (1).jpg",
    "images": [
      {
        "src": "/clients/media-day-lhs-jv/IMG_8500 (1).jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8500 (1).jpg",
        "title": "Media Day LHS JV 01"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8500.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8500.jpg",
        "title": "Media Day LHS JV 02"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8504.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8504.jpg",
        "title": "Media Day LHS JV 03"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8515.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8515.jpg",
        "title": "Media Day LHS JV 04"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8521.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8521.jpg",
        "title": "Media Day LHS JV 05"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8532.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8532.jpg",
        "title": "Media Day LHS JV 06"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8538.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8538.jpg",
        "title": "Media Day LHS JV 07"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8544 (1).jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8544 (1).jpg",
        "title": "Media Day LHS JV 08"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8544.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8544.jpg",
        "title": "Media Day LHS JV 09"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8548.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8548.jpg",
        "title": "Media Day LHS JV 10"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8551.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8551.jpg",
        "title": "Media Day LHS JV 11"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8557.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8557.jpg",
        "title": "Media Day LHS JV 12"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8561.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8561.jpg",
        "title": "Media Day LHS JV 13"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8567.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8567.jpg",
        "title": "Media Day LHS JV 14"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8574.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8574.jpg",
        "title": "Media Day LHS JV 15"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8586.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8586.jpg",
        "title": "Media Day LHS JV 16"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8590.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8590.jpg",
        "title": "Media Day LHS JV 17"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8597.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8597.jpg",
        "title": "Media Day LHS JV 18"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8605.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8605.jpg",
        "title": "Media Day LHS JV 19"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8609.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8609.jpg",
        "title": "Media Day LHS JV 20"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8614.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8614.jpg",
        "title": "Media Day LHS JV 21"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8619.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8619.jpg",
        "title": "Media Day LHS JV 22"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8623.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8623.jpg",
        "title": "Media Day LHS JV 23"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8633.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8633.jpg",
        "title": "Media Day LHS JV 24"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8637.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8637.jpg",
        "title": "Media Day LHS JV 25"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8646.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8646.jpg",
        "title": "Media Day LHS JV 26"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8648.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8648.jpg",
        "title": "Media Day LHS JV 27"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8650.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8650.jpg",
        "title": "Media Day LHS JV 28"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8659.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8659.jpg",
        "title": "Media Day LHS JV 29"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8668.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8668.jpg",
        "title": "Media Day LHS JV 30"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8677.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8677.jpg",
        "title": "Media Day LHS JV 31"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8678.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8678.jpg",
        "title": "Media Day LHS JV 32"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8681.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8681.jpg",
        "title": "Media Day LHS JV 33"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8684.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8684.jpg",
        "title": "Media Day LHS JV 34"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8691.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8691.jpg",
        "title": "Media Day LHS JV 35"
      },
      {
        "src": "/clients/media-day-lhs-jv/IMG_8693.jpg",
        "full": "/clients/media-day-lhs-jv/IMG_8693.jpg",
        "title": "Media Day LHS JV 36"
      }
    ]
  },
  {
    "id": "jack-h",
    "clientName": "Jack H",
    "password": "jackham27",
    "sessionType": "Senior Portraits",
    "date": "2026-08-23",
    "coverImage": "/clients/jack-h/IMG_8560.jpg",
    "images": [
      {
        "src": "/clients/jack-h/IMG_8560.jpg",
        "full": "/clients/jack-h/IMG_8560.jpg",
        "title": "Jack H 01"
      },
      {
        "src": "/clients/jack-h/IMG_8565 (1).jpg",
        "full": "/clients/jack-h/IMG_8565 (1).jpg",
        "title": "Jack H 02"
      },
      {
        "src": "/clients/jack-h/IMG_8565.jpg",
        "full": "/clients/jack-h/IMG_8565.jpg",
        "title": "Jack H 03"
      },
      {
        "src": "/clients/jack-h/IMG_8566 (1).jpg",
        "full": "/clients/jack-h/IMG_8566 (1).jpg",
        "title": "Jack H 04"
      },
      {
        "src": "/clients/jack-h/IMG_8566.jpg",
        "full": "/clients/jack-h/IMG_8566.jpg",
        "title": "Jack H 05"
      },
      {
        "src": "/clients/jack-h/IMG_8576.jpg",
        "full": "/clients/jack-h/IMG_8576.jpg",
        "title": "Jack H 06"
      },
      {
        "src": "/clients/jack-h/IMG_8587.jpg",
        "full": "/clients/jack-h/IMG_8587.jpg",
        "title": "Jack H 07"
      },
      {
        "src": "/clients/jack-h/IMG_8593 (1).jpg",
        "full": "/clients/jack-h/IMG_8593 (1).jpg",
        "title": "Jack H 08"
      },
      {
        "src": "/clients/jack-h/IMG_8593.jpg",
        "full": "/clients/jack-h/IMG_8593.jpg",
        "title": "Jack H 09"
      },
      {
        "src": "/clients/jack-h/IMG_8595.jpg",
        "full": "/clients/jack-h/IMG_8595.jpg",
        "title": "Jack H 10"
      },
      {
        "src": "/clients/jack-h/IMG_8605.jpg",
        "full": "/clients/jack-h/IMG_8605.jpg",
        "title": "Jack H 11"
      },
      {
        "src": "/clients/jack-h/IMG_8609.jpg",
        "full": "/clients/jack-h/IMG_8609.jpg",
        "title": "Jack H 12"
      },
      {
        "src": "/clients/jack-h/IMG_8612.jpg",
        "full": "/clients/jack-h/IMG_8612.jpg",
        "title": "Jack H 13"
      },
      {
        "src": "/clients/jack-h/IMG_8626.jpg",
        "full": "/clients/jack-h/IMG_8626.jpg",
        "title": "Jack H 14"
      },
      {
        "src": "/clients/jack-h/IMG_8630.jpg",
        "full": "/clients/jack-h/IMG_8630.jpg",
        "title": "Jack H 15"
      },
      {
        "src": "/clients/jack-h/IMG_8632.jpg",
        "full": "/clients/jack-h/IMG_8632.jpg",
        "title": "Jack H 16"
      },
      {
        "src": "/clients/jack-h/IMG_8644.jpg",
        "full": "/clients/jack-h/IMG_8644.jpg",
        "title": "Jack H 17"
      },
      {
        "src": "/clients/jack-h/IMG_8657.jpg",
        "full": "/clients/jack-h/IMG_8657.jpg",
        "title": "Jack H 18"
      },
      {
        "src": "/clients/jack-h/IMG_8658.jpg",
        "full": "/clients/jack-h/IMG_8658.jpg",
        "title": "Jack H 19"
      },
      {
        "src": "/clients/jack-h/IMG_8668 (2).jpg",
        "full": "/clients/jack-h/IMG_8668 (2).jpg",
        "title": "Jack H 20"
      },
      {
        "src": "/clients/jack-h/IMG_8668.jpg",
        "full": "/clients/jack-h/IMG_8668.jpg",
        "title": "Jack H 21"
      },
      {
        "src": "/clients/jack-h/IMG_8676.jpg",
        "full": "/clients/jack-h/IMG_8676.jpg",
        "title": "Jack H 22"
      },
      {
        "src": "/clients/jack-h/IMG_8684.jpg",
        "full": "/clients/jack-h/IMG_8684.jpg",
        "title": "Jack H 23"
      },
      {
        "src": "/clients/jack-h/IMG_8902.jpg",
        "full": "/clients/jack-h/IMG_8902.jpg",
        "title": "Jack H 24"
      }
    ]
  },
  {
    "id": "lola",
    "clientName": "Lola",
    "password": "lolaa27",
    "sessionType": "Senior Portraits",
    "date": "2026-08-24",
    "coverImage": "/clients/lola/IMG_8841.jpg",
    "images": [
      {
        "src": "/clients/lola/IMG_8841.jpg",
        "full": "/clients/lola/IMG_8841.jpg",
        "title": "Lola 01"
      },
      {
        "src": "/clients/lola/IMG_8853.jpg",
        "full": "/clients/lola/IMG_8853.jpg",
        "title": "Lola 02"
      },
      {
        "src": "/clients/lola/IMG_8861.jpg",
        "full": "/clients/lola/IMG_8861.jpg",
        "title": "Lola 03"
      },
      {
        "src": "/clients/lola/IMG_8875.jpg",
        "full": "/clients/lola/IMG_8875.jpg",
        "title": "Lola 04"
      },
      {
        "src": "/clients/lola/IMG_8878.jpg",
        "full": "/clients/lola/IMG_8878.jpg",
        "title": "Lola 05"
      },
      {
        "src": "/clients/lola/IMG_8894.jpg",
        "full": "/clients/lola/IMG_8894.jpg",
        "title": "Lola 06"
      },
      {
        "src": "/clients/lola/IMG_8899 (1).jpg",
        "full": "/clients/lola/IMG_8899 (1).jpg",
        "title": "Lola 07"
      },
      {
        "src": "/clients/lola/IMG_8899.jpg",
        "full": "/clients/lola/IMG_8899.jpg",
        "title": "Lola 08"
      },
      {
        "src": "/clients/lola/IMG_8923.jpg",
        "full": "/clients/lola/IMG_8923.jpg",
        "title": "Lola 09"
      },
      {
        "src": "/clients/lola/IMG_8925.jpg",
        "full": "/clients/lola/IMG_8925.jpg",
        "title": "Lola 10"
      },
      {
        "src": "/clients/lola/IMG_8931.jpg",
        "full": "/clients/lola/IMG_8931.jpg",
        "title": "Lola 11"
      },
      {
        "src": "/clients/lola/IMG_8934.jpg",
        "full": "/clients/lola/IMG_8934.jpg",
        "title": "Lola 12"
      },
      {
        "src": "/clients/lola/IMG_8936 (1).jpg",
        "full": "/clients/lola/IMG_8936 (1).jpg",
        "title": "Lola 13"
      },
      {
        "src": "/clients/lola/IMG_8936.jpg",
        "full": "/clients/lola/IMG_8936.jpg",
        "title": "Lola 14"
      },
      {
        "src": "/clients/lola/IMG_8952.jpg",
        "full": "/clients/lola/IMG_8952.jpg",
        "title": "Lola 15"
      },
      {
        "src": "/clients/lola/IMG_8959.jpg",
        "full": "/clients/lola/IMG_8959.jpg",
        "title": "Lola 16"
      },
      {
        "src": "/clients/lola/IMG_8960.jpg",
        "full": "/clients/lola/IMG_8960.jpg",
        "title": "Lola 17"
      },
      {
        "src": "/clients/lola/IMG_8979.jpg",
        "full": "/clients/lola/IMG_8979.jpg",
        "title": "Lola 18"
      },
      {
        "src": "/clients/lola/IMG_8991.jpg",
        "full": "/clients/lola/IMG_8991.jpg",
        "title": "Lola 19"
      },
      {
        "src": "/clients/lola/IMG_8996.jpg",
        "full": "/clients/lola/IMG_8996.jpg",
        "title": "Lola 20"
      },
      {
        "src": "/clients/lola/IMG_8999.jpg",
        "full": "/clients/lola/IMG_8999.jpg",
        "title": "Lola 21"
      },
      {
        "src": "/clients/lola/IMG_9014.jpg",
        "full": "/clients/lola/IMG_9014.jpg",
        "title": "Lola 22"
      },
      {
        "src": "/clients/lola/IMG_9018.jpg",
        "full": "/clients/lola/IMG_9018.jpg",
        "title": "Lola 23"
      },
      {
        "src": "/clients/lola/IMG_9021 (1).jpg",
        "full": "/clients/lola/IMG_9021 (1).jpg",
        "title": "Lola 24"
      },
      {
        "src": "/clients/lola/IMG_9021.jpg",
        "full": "/clients/lola/IMG_9021.jpg",
        "title": "Lola 25"
      }
    ]
  },
  {
    "id": "valentina",
    "clientName": "Valentina",
    "password": "tina2027",
    "sessionType": "Senior Portraits",
    "date": "2026-09-03",
    "coverImage": "/clients/valentina/IMG_8703.jpg",
    "images": [
      {
        "src": "/clients/valentina/IMG_8703.jpg",
        "full": "/clients/valentina/IMG_8703.jpg",
        "title": "Valentina 01"
      },
      {
        "src": "/clients/valentina/IMG_8719.jpg",
        "full": "/clients/valentina/IMG_8719.jpg",
        "title": "Valentina 02"
      },
      {
        "src": "/clients/valentina/IMG_8726.jpg",
        "full": "/clients/valentina/IMG_8726.jpg",
        "title": "Valentina 03"
      },
      {
        "src": "/clients/valentina/IMG_8739.jpg",
        "full": "/clients/valentina/IMG_8739.jpg",
        "title": "Valentina 04"
      },
      {
        "src": "/clients/valentina/IMG_8757.jpg",
        "full": "/clients/valentina/IMG_8757.jpg",
        "title": "Valentina 05"
      },
      {
        "src": "/clients/valentina/IMG_8758.jpg",
        "full": "/clients/valentina/IMG_8758.jpg",
        "title": "Valentina 06"
      },
      {
        "src": "/clients/valentina/IMG_8769.jpg",
        "full": "/clients/valentina/IMG_8769.jpg",
        "title": "Valentina 07"
      },
      {
        "src": "/clients/valentina/IMG_8772.jpg",
        "full": "/clients/valentina/IMG_8772.jpg",
        "title": "Valentina 08"
      },
      {
        "src": "/clients/valentina/IMG_8776.jpg",
        "full": "/clients/valentina/IMG_8776.jpg",
        "title": "Valentina 09"
      },
      {
        "src": "/clients/valentina/IMG_8787 (1).jpg",
        "full": "/clients/valentina/IMG_8787 (1).jpg",
        "title": "Valentina 10"
      },
      {
        "src": "/clients/valentina/IMG_8787.jpg",
        "full": "/clients/valentina/IMG_8787.jpg",
        "title": "Valentina 11"
      },
      {
        "src": "/clients/valentina/IMG_8790.jpg",
        "full": "/clients/valentina/IMG_8790.jpg",
        "title": "Valentina 12"
      },
      {
        "src": "/clients/valentina/IMG_8795.jpg",
        "full": "/clients/valentina/IMG_8795.jpg",
        "title": "Valentina 13"
      },
      {
        "src": "/clients/valentina/IMG_8808.jpg",
        "full": "/clients/valentina/IMG_8808.jpg",
        "title": "Valentina 14"
      },
      {
        "src": "/clients/valentina/IMG_8813.jpg",
        "full": "/clients/valentina/IMG_8813.jpg",
        "title": "Valentina 15"
      },
      {
        "src": "/clients/valentina/IMG_8822 (2).jpg",
        "full": "/clients/valentina/IMG_8822 (2).jpg",
        "title": "Valentina 16"
      },
      {
        "src": "/clients/valentina/IMG_8822.jpg",
        "full": "/clients/valentina/IMG_8822.jpg",
        "title": "Valentina 17"
      },
      {
        "src": "/clients/valentina/IMG_8838.jpg",
        "full": "/clients/valentina/IMG_8838.jpg",
        "title": "Valentina 18"
      },
      {
        "src": "/clients/valentina/IMG_8844.jpg",
        "full": "/clients/valentina/IMG_8844.jpg",
        "title": "Valentina 19"
      },
      {
        "src": "/clients/valentina/IMG_8918 (1).jpg",
        "full": "/clients/valentina/IMG_8918 (1).jpg",
        "title": "Valentina 20"
      },
      {
        "src": "/clients/valentina/IMG_8918.jpg",
        "full": "/clients/valentina/IMG_8918.jpg",
        "title": "Valentina 21"
      },
      {
        "src": "/clients/valentina/IMG_8943.jpg",
        "full": "/clients/valentina/IMG_8943.jpg",
        "title": "Valentina 22"
      },
      {
        "src": "/clients/valentina/IMG_9003.jpg",
        "full": "/clients/valentina/IMG_9003.jpg",
        "title": "Valentina 23"
      },
      {
        "src": "/clients/valentina/IMG_9005.jpg",
        "full": "/clients/valentina/IMG_9005.jpg",
        "title": "Valentina 24"
      },
      {
        "src": "/clients/valentina/IMG_9028.jpg",
        "full": "/clients/valentina/IMG_9028.jpg",
        "title": "Valentina 25"
      },
      {
        "src": "/clients/valentina/IMG_9061.jpg",
        "full": "/clients/valentina/IMG_9061.jpg",
        "title": "Valentina 26"
      },
      {
        "src": "/clients/valentina/IMG_9106.jpg",
        "full": "/clients/valentina/IMG_9106.jpg",
        "title": "Valentina 27"
      },
      {
        "src": "/clients/valentina/IMG_9114.jpg",
        "full": "/clients/valentina/IMG_9114.jpg",
        "title": "Valentina 28"
      },
      {
        "src": "/clients/valentina/IMG_9117.jpg",
        "full": "/clients/valentina/IMG_9117.jpg",
        "title": "Valentina 29"
      },
      {
        "src": "/clients/valentina/IMG_9119 (1).jpg",
        "full": "/clients/valentina/IMG_9119 (1).jpg",
        "title": "Valentina 30"
      },
      {
        "src": "/clients/valentina/IMG_9119.jpg",
        "full": "/clients/valentina/IMG_9119.jpg",
        "title": "Valentina 31"
      },
      {
        "src": "/clients/valentina/IMG_9134.jpg",
        "full": "/clients/valentina/IMG_9134.jpg",
        "title": "Valentina 32"
      },
      {
        "src": "/clients/valentina/IMG_9137 (1).jpg",
        "full": "/clients/valentina/IMG_9137 (1).jpg",
        "title": "Valentina 33"
      },
      {
        "src": "/clients/valentina/IMG_9137.jpg",
        "full": "/clients/valentina/IMG_9137.jpg",
        "title": "Valentina 34"
      },
      {
        "src": "/clients/valentina/IMG_9170.jpg",
        "full": "/clients/valentina/IMG_9170.jpg",
        "title": "Valentina 35"
      },
      {
        "src": "/clients/valentina/IMG_9173.jpg",
        "full": "/clients/valentina/IMG_9173.jpg",
        "title": "Valentina 36"
      },
      {
        "src": "/clients/valentina/IMG_9174.jpg",
        "full": "/clients/valentina/IMG_9174.jpg",
        "title": "Valentina 37"
      },
      {
        "src": "/clients/valentina/IMG_9180 (1).jpg",
        "full": "/clients/valentina/IMG_9180 (1).jpg",
        "title": "Valentina 38"
      },
      {
        "src": "/clients/valentina/IMG_9180.jpg",
        "full": "/clients/valentina/IMG_9180.jpg",
        "title": "Valentina 39"
      },
      {
        "src": "/clients/valentina/IMG_9204.jpg",
        "full": "/clients/valentina/IMG_9204.jpg",
        "title": "Valentina 40"
      },
      {
        "src": "/clients/valentina/IMG_9206.jpg",
        "full": "/clients/valentina/IMG_9206.jpg",
        "title": "Valentina 41"
      },
      {
        "src": "/clients/valentina/IMG_9207.jpg",
        "full": "/clients/valentina/IMG_9207.jpg",
        "title": "Valentina 42"
      },
      {
        "src": "/clients/valentina/IMG_9232.jpg",
        "full": "/clients/valentina/IMG_9232.jpg",
        "title": "Valentina 43"
      },
      {
        "src": "/clients/valentina/IMG_9250 (1).jpg",
        "full": "/clients/valentina/IMG_9250 (1).jpg",
        "title": "Valentina 44"
      },
      {
        "src": "/clients/valentina/IMG_9250.jpg",
        "full": "/clients/valentina/IMG_9250.jpg",
        "title": "Valentina 45"
      },
      {
        "src": "/clients/valentina/IMG_9261.jpg",
        "full": "/clients/valentina/IMG_9261.jpg",
        "title": "Valentina 46"
      },
      {
        "src": "/clients/valentina/IMG_9265 (1).jpg",
        "full": "/clients/valentina/IMG_9265 (1).jpg",
        "title": "Valentina 47"
      },
      {
        "src": "/clients/valentina/IMG_9265.jpg",
        "full": "/clients/valentina/IMG_9265.jpg",
        "title": "Valentina 48"
      },
      {
        "src": "/clients/valentina/IMG_9278.jpg",
        "full": "/clients/valentina/IMG_9278.jpg",
        "title": "Valentina 49"
      },
      {
        "src": "/clients/valentina/sneak1.jpg",
        "full": "/clients/valentina/sneak1.jpg",
        "title": "Valentina 50"
      },
      {
        "src": "/clients/valentina/sneak2.jpg",
        "full": "/clients/valentina/sneak2.jpg",
        "title": "Valentina 51"
      },
      {
        "src": "/clients/valentina/sneak3.jpg",
        "full": "/clients/valentina/sneak3.jpg",
        "title": "Valentina 52"
      },
      {
        "src": "/clients/valentina/sneak4.jpg",
        "full": "/clients/valentina/sneak4.jpg",
        "title": "Valentina 53"
      }
    ]
  },
  {
    "id": "presley",
    "clientName": "Presley",
    "password": "pres27",
    "sessionType": "Senior Portraits",
    "date": "2026-09-05",
    "coverImage": "/clients/presley/IMG_6488.jpg",
    "images": [
      {
        "src": "/clients/presley/IMG_6488.jpg",
        "full": "/clients/presley/IMG_6488.jpg",
        "title": "Presley 01"
      },
      {
        "src": "/clients/presley/IMG_6521.jpg",
        "full": "/clients/presley/IMG_6521.jpg",
        "title": "Presley 02"
      },
      {
        "src": "/clients/presley/IMG_6526.jpg",
        "full": "/clients/presley/IMG_6526.jpg",
        "title": "Presley 03"
      },
      {
        "src": "/clients/presley/IMG_6528.jpg",
        "full": "/clients/presley/IMG_6528.jpg",
        "title": "Presley 04"
      },
      {
        "src": "/clients/presley/IMG_6535.jpg",
        "full": "/clients/presley/IMG_6535.jpg",
        "title": "Presley 05"
      },
      {
        "src": "/clients/presley/IMG_6539.jpg",
        "full": "/clients/presley/IMG_6539.jpg",
        "title": "Presley 06"
      },
      {
        "src": "/clients/presley/IMG_6540.jpg",
        "full": "/clients/presley/IMG_6540.jpg",
        "title": "Presley 07"
      },
      {
        "src": "/clients/presley/IMG_6542.jpg",
        "full": "/clients/presley/IMG_6542.jpg",
        "title": "Presley 08"
      },
      {
        "src": "/clients/presley/IMG_6547.jpg",
        "full": "/clients/presley/IMG_6547.jpg",
        "title": "Presley 09"
      },
      {
        "src": "/clients/presley/IMG_6548.jpg",
        "full": "/clients/presley/IMG_6548.jpg",
        "title": "Presley 10"
      },
      {
        "src": "/clients/presley/IMG_6551.jpg",
        "full": "/clients/presley/IMG_6551.jpg",
        "title": "Presley 11"
      },
      {
        "src": "/clients/presley/IMG_6555.jpg",
        "full": "/clients/presley/IMG_6555.jpg",
        "title": "Presley 12"
      },
      {
        "src": "/clients/presley/IMG_6557.jpg",
        "full": "/clients/presley/IMG_6557.jpg",
        "title": "Presley 13"
      },
      {
        "src": "/clients/presley/IMG_6569.jpg",
        "full": "/clients/presley/IMG_6569.jpg",
        "title": "Presley 14"
      },
      {
        "src": "/clients/presley/IMG_6570.jpg",
        "full": "/clients/presley/IMG_6570.jpg",
        "title": "Presley 15"
      },
      {
        "src": "/clients/presley/IMG_6572.jpg",
        "full": "/clients/presley/IMG_6572.jpg",
        "title": "Presley 16"
      },
      {
        "src": "/clients/presley/IMG_6584.jpg",
        "full": "/clients/presley/IMG_6584.jpg",
        "title": "Presley 17"
      },
      {
        "src": "/clients/presley/IMG_6600.jpg",
        "full": "/clients/presley/IMG_6600.jpg",
        "title": "Presley 18"
      },
      {
        "src": "/clients/presley/IMG_6603.jpg",
        "full": "/clients/presley/IMG_6603.jpg",
        "title": "Presley 19"
      },
      {
        "src": "/clients/presley/IMG_6609.jpg",
        "full": "/clients/presley/IMG_6609.jpg",
        "title": "Presley 20"
      },
      {
        "src": "/clients/presley/IMG_6620.jpg",
        "full": "/clients/presley/IMG_6620.jpg",
        "title": "Presley 21"
      },
      {
        "src": "/clients/presley/IMG_6621.jpg",
        "full": "/clients/presley/IMG_6621.jpg",
        "title": "Presley 22"
      },
      {
        "src": "/clients/presley/IMG_6665.jpg",
        "full": "/clients/presley/IMG_6665.jpg",
        "title": "Presley 23"
      },
      {
        "src": "/clients/presley/IMG_6672.jpg",
        "full": "/clients/presley/IMG_6672.jpg",
        "title": "Presley 24"
      },
      {
        "src": "/clients/presley/IMG_6680.jpg",
        "full": "/clients/presley/IMG_6680.jpg",
        "title": "Presley 25"
      },
      {
        "src": "/clients/presley/IMG_6681.jpg",
        "full": "/clients/presley/IMG_6681.jpg",
        "title": "Presley 26"
      },
      {
        "src": "/clients/presley/IMG_6700.jpg",
        "full": "/clients/presley/IMG_6700.jpg",
        "title": "Presley 27"
      },
      {
        "src": "/clients/presley/IMG_6705.jpg",
        "full": "/clients/presley/IMG_6705.jpg",
        "title": "Presley 28"
      },
      {
        "src": "/clients/presley/IMG_6725.jpg",
        "full": "/clients/presley/IMG_6725.jpg",
        "title": "Presley 29"
      },
      {
        "src": "/clients/presley/IMG_6726.jpg",
        "full": "/clients/presley/IMG_6726.jpg",
        "title": "Presley 30"
      },
      {
        "src": "/clients/presley/IMG_6730.jpg",
        "full": "/clients/presley/IMG_6730.jpg",
        "title": "Presley 31"
      },
      {
        "src": "/clients/presley/IMG_6735.jpg",
        "full": "/clients/presley/IMG_6735.jpg",
        "title": "Presley 32"
      },
      {
        "src": "/clients/presley/IMG_6738.jpg",
        "full": "/clients/presley/IMG_6738.jpg",
        "title": "Presley 33"
      },
      {
        "src": "/clients/presley/IMG_6741.jpg",
        "full": "/clients/presley/IMG_6741.jpg",
        "title": "Presley 34"
      },
      {
        "src": "/clients/presley/IMG_6747.jpg",
        "full": "/clients/presley/IMG_6747.jpg",
        "title": "Presley 35"
      },
      {
        "src": "/clients/presley/IMG_6749.jpg",
        "full": "/clients/presley/IMG_6749.jpg",
        "title": "Presley 36"
      },
      {
        "src": "/clients/presley/IMG_6755.jpg",
        "full": "/clients/presley/IMG_6755.jpg",
        "title": "Presley 37"
      },
      {
        "src": "/clients/presley/IMG_6760.jpg",
        "full": "/clients/presley/IMG_6760.jpg",
        "title": "Presley 38"
      },
      {
        "src": "/clients/presley/IMG_6765.jpg",
        "full": "/clients/presley/IMG_6765.jpg",
        "title": "Presley 39"
      },
      {
        "src": "/clients/presley/IMG_8721.jpg",
        "full": "/clients/presley/IMG_8721.jpg",
        "title": "Presley 40"
      },
      {
        "src": "/clients/presley/IMG_8722.jpg",
        "full": "/clients/presley/IMG_8722.jpg",
        "title": "Presley 41"
      },
      {
        "src": "/clients/presley/IMG_8724.jpg",
        "full": "/clients/presley/IMG_8724.jpg",
        "title": "Presley 42"
      },
      {
        "src": "/clients/presley/IMG_8728.jpg",
        "full": "/clients/presley/IMG_8728.jpg",
        "title": "Presley 43"
      },
      {
        "src": "/clients/presley/IMG_8732.jpg",
        "full": "/clients/presley/IMG_8732.jpg",
        "title": "Presley 44"
      },
      {
        "src": "/clients/presley/IMG_8734.jpg",
        "full": "/clients/presley/IMG_8734.jpg",
        "title": "Presley 45"
      },
      {
        "src": "/clients/presley/IMG_8736.jpg",
        "full": "/clients/presley/IMG_8736.jpg",
        "title": "Presley 46"
      },
      {
        "src": "/clients/presley/IMG_8738.jpg",
        "full": "/clients/presley/IMG_8738.jpg",
        "title": "Presley 47"
      },
      {
        "src": "/clients/presley/IMG_8743.jpg",
        "full": "/clients/presley/IMG_8743.jpg",
        "title": "Presley 48"
      },
      {
        "src": "/clients/presley/IMG_8745.jpg",
        "full": "/clients/presley/IMG_8745.jpg",
        "title": "Presley 49"
      },
      {
        "src": "/clients/presley/IMG_8752.jpg",
        "full": "/clients/presley/IMG_8752.jpg",
        "title": "Presley 50"
      },
      {
        "src": "/clients/presley/IMG_8754.jpg",
        "full": "/clients/presley/IMG_8754.jpg",
        "title": "Presley 51"
      },
      {
        "src": "/clients/presley/IMG_8758.jpg",
        "full": "/clients/presley/IMG_8758.jpg",
        "title": "Presley 52"
      },
      {
        "src": "/clients/presley/IMG_8760.jpg",
        "full": "/clients/presley/IMG_8760.jpg",
        "title": "Presley 53"
      },
      {
        "src": "/clients/presley/IMG_8765.jpg",
        "full": "/clients/presley/IMG_8765.jpg",
        "title": "Presley 54"
      },
      {
        "src": "/clients/presley/IMG_8767.jpg",
        "full": "/clients/presley/IMG_8767.jpg",
        "title": "Presley 55"
      },
      {
        "src": "/clients/presley/IMG_8769.jpg",
        "full": "/clients/presley/IMG_8769.jpg",
        "title": "Presley 56"
      },
      {
        "src": "/clients/presley/IMG_8776.jpg",
        "full": "/clients/presley/IMG_8776.jpg",
        "title": "Presley 57"
      },
      {
        "src": "/clients/presley/IMG_8777.jpg",
        "full": "/clients/presley/IMG_8777.jpg",
        "title": "Presley 58"
      },
      {
        "src": "/clients/presley/IMG_8782.jpg",
        "full": "/clients/presley/IMG_8782.jpg",
        "title": "Presley 59"
      },
      {
        "src": "/clients/presley/IMG_8788.jpg",
        "full": "/clients/presley/IMG_8788.jpg",
        "title": "Presley 60"
      },
      {
        "src": "/clients/presley/IMG_8790.jpg",
        "full": "/clients/presley/IMG_8790.jpg",
        "title": "Presley 61"
      },
      {
        "src": "/clients/presley/IMG_8791.jpg",
        "full": "/clients/presley/IMG_8791.jpg",
        "title": "Presley 62"
      },
      {
        "src": "/clients/presley/IMG_8800.jpg",
        "full": "/clients/presley/IMG_8800.jpg",
        "title": "Presley 63"
      },
      {
        "src": "/clients/presley/IMG_8807.jpg",
        "full": "/clients/presley/IMG_8807.jpg",
        "title": "Presley 64"
      },
      {
        "src": "/clients/presley/IMG_8808.jpg",
        "full": "/clients/presley/IMG_8808.jpg",
        "title": "Presley 65"
      },
      {
        "src": "/clients/presley/IMG_8811.jpg",
        "full": "/clients/presley/IMG_8811.jpg",
        "title": "Presley 66"
      },
      {
        "src": "/clients/presley/IMG_8814.jpg",
        "full": "/clients/presley/IMG_8814.jpg",
        "title": "Presley 67"
      },
      {
        "src": "/clients/presley/IMG_8818.jpg",
        "full": "/clients/presley/IMG_8818.jpg",
        "title": "Presley 68"
      },
      {
        "src": "/clients/presley/IMG_8821.jpg",
        "full": "/clients/presley/IMG_8821.jpg",
        "title": "Presley 69"
      },
      {
        "src": "/clients/presley/IMG_8823.jpg",
        "full": "/clients/presley/IMG_8823.jpg",
        "title": "Presley 70"
      },
      {
        "src": "/clients/presley/IMG_8825.jpg",
        "full": "/clients/presley/IMG_8825.jpg",
        "title": "Presley 71"
      },
      {
        "src": "/clients/presley/IMG_8828.jpg",
        "full": "/clients/presley/IMG_8828.jpg",
        "title": "Presley 72"
      },
      {
        "src": "/clients/presley/IMG_8830.jpg",
        "full": "/clients/presley/IMG_8830.jpg",
        "title": "Presley 73"
      },
      {
        "src": "/clients/presley/IMG_8836.jpg",
        "full": "/clients/presley/IMG_8836.jpg",
        "title": "Presley 74"
      },
      {
        "src": "/clients/presley/IMG_8923.jpg",
        "full": "/clients/presley/IMG_8923.jpg",
        "title": "Presley 75"
      },
      {
        "src": "/clients/presley/IMG_8924 (1).jpg",
        "full": "/clients/presley/IMG_8924 (1).jpg",
        "title": "Presley 76"
      },
      {
        "src": "/clients/presley/IMG_8933.jpg",
        "full": "/clients/presley/IMG_8933.jpg",
        "title": "Presley 77"
      },
      {
        "src": "/clients/presley/IMG_8956.jpg",
        "full": "/clients/presley/IMG_8956.jpg",
        "title": "Presley 78"
      },
      {
        "src": "/clients/presley/IMG_8957 (1).jpg",
        "full": "/clients/presley/IMG_8957 (1).jpg",
        "title": "Presley 79"
      },
      {
        "src": "/clients/presley/IMG_8960.jpg",
        "full": "/clients/presley/IMG_8960.jpg",
        "title": "Presley 80"
      },
      {
        "src": "/clients/presley/IMG_9009.jpg",
        "full": "/clients/presley/IMG_9009.jpg",
        "title": "Presley 81"
      },
      {
        "src": "/clients/presley/IMG_9039.jpg",
        "full": "/clients/presley/IMG_9039.jpg",
        "title": "Presley 82"
      },
      {
        "src": "/clients/presley/IMG_9041.jpg",
        "full": "/clients/presley/IMG_9041.jpg",
        "title": "Presley 83"
      },
      {
        "src": "/clients/presley/IMG_9045.jpg",
        "full": "/clients/presley/IMG_9045.jpg",
        "title": "Presley 84"
      },
      {
        "src": "/clients/presley/IMG_9046.jpg",
        "full": "/clients/presley/IMG_9046.jpg",
        "title": "Presley 85"
      },
      {
        "src": "/clients/presley/IMG_9047.jpg",
        "full": "/clients/presley/IMG_9047.jpg",
        "title": "Presley 86"
      },
      {
        "src": "/clients/presley/IMG_9050.jpg",
        "full": "/clients/presley/IMG_9050.jpg",
        "title": "Presley 87"
      },
      {
        "src": "/clients/presley/IMG_9087.jpg",
        "full": "/clients/presley/IMG_9087.jpg",
        "title": "Presley 88"
      },
      {
        "src": "/clients/presley/IMG_9089.jpg",
        "full": "/clients/presley/IMG_9089.jpg",
        "title": "Presley 89"
      },
      {
        "src": "/clients/presley/IMG_9090.jpg",
        "full": "/clients/presley/IMG_9090.jpg",
        "title": "Presley 90"
      },
      {
        "src": "/clients/presley/IMG_9095.jpg",
        "full": "/clients/presley/IMG_9095.jpg",
        "title": "Presley 91"
      },
      {
        "src": "/clients/presley/IMG_9121.jpg",
        "full": "/clients/presley/IMG_9121.jpg",
        "title": "Presley 92"
      },
      {
        "src": "/clients/presley/IMG_9124.jpg",
        "full": "/clients/presley/IMG_9124.jpg",
        "title": "Presley 93"
      },
      {
        "src": "/clients/presley/IMG_9140.jpg",
        "full": "/clients/presley/IMG_9140.jpg",
        "title": "Presley 94"
      },
      {
        "src": "/clients/presley/IMG_9143.jpg",
        "full": "/clients/presley/IMG_9143.jpg",
        "title": "Presley 95"
      },
      {
        "src": "/clients/presley/IMG_9145.jpg",
        "full": "/clients/presley/IMG_9145.jpg",
        "title": "Presley 96"
      },
      {
        "src": "/clients/presley/IMG_9148.jpg",
        "full": "/clients/presley/IMG_9148.jpg",
        "title": "Presley 97"
      },
      {
        "src": "/clients/presley/IMG_9149.jpg",
        "full": "/clients/presley/IMG_9149.jpg",
        "title": "Presley 98"
      },
      {
        "src": "/clients/presley/IMG_9154 (1).jpg",
        "full": "/clients/presley/IMG_9154 (1).jpg",
        "title": "Presley 99"
      },
      {
        "src": "/clients/presley/IMG_9162.jpg",
        "full": "/clients/presley/IMG_9162.jpg",
        "title": "Presley 100"
      },
      {
        "src": "/clients/presley/IMG_9167.jpg",
        "full": "/clients/presley/IMG_9167.jpg",
        "title": "Presley 101"
      },
      {
        "src": "/clients/presley/IMG_9181.jpg",
        "full": "/clients/presley/IMG_9181.jpg",
        "title": "Presley 102"
      },
      {
        "src": "/clients/presley/IMG_9183.jpg",
        "full": "/clients/presley/IMG_9183.jpg",
        "title": "Presley 103"
      },
      {
        "src": "/clients/presley/IMG_9190.jpg",
        "full": "/clients/presley/IMG_9190.jpg",
        "title": "Presley 104"
      },
      {
        "src": "/clients/presley/IMG_9192.jpg",
        "full": "/clients/presley/IMG_9192.jpg",
        "title": "Presley 105"
      },
      {
        "src": "/clients/presley/IMG_9194 (1).jpg",
        "full": "/clients/presley/IMG_9194 (1).jpg",
        "title": "Presley 106"
      },
      {
        "src": "/clients/presley/IMG_9210 (1).jpg",
        "full": "/clients/presley/IMG_9210 (1).jpg",
        "title": "Presley 107"
      },
      {
        "src": "/clients/presley/IMG_9213.jpg",
        "full": "/clients/presley/IMG_9213.jpg",
        "title": "Presley 108"
      },
      {
        "src": "/clients/presley/IMG_9240.jpg",
        "full": "/clients/presley/IMG_9240.jpg",
        "title": "Presley 109"
      },
      {
        "src": "/clients/presley/IMG_9242.jpg",
        "full": "/clients/presley/IMG_9242.jpg",
        "title": "Presley 110"
      },
      {
        "src": "/clients/presley/IMG_9253.jpg",
        "full": "/clients/presley/IMG_9253.jpg",
        "title": "Presley 111"
      },
      {
        "src": "/clients/presley/IMG_9255 (1).jpg",
        "full": "/clients/presley/IMG_9255 (1).jpg",
        "title": "Presley 112"
      },
      {
        "src": "/clients/presley/IMG_9269.jpg",
        "full": "/clients/presley/IMG_9269.jpg",
        "title": "Presley 113"
      },
      {
        "src": "/clients/presley/IMG_9272.jpg",
        "full": "/clients/presley/IMG_9272.jpg",
        "title": "Presley 114"
      },
      {
        "src": "/clients/presley/IMG_9273.jpg",
        "full": "/clients/presley/IMG_9273.jpg",
        "title": "Presley 115"
      },
      {
        "src": "/clients/presley/IMG_9279.jpg",
        "full": "/clients/presley/IMG_9279.jpg",
        "title": "Presley 116"
      }
    ]
  },
  {
    "id": "isabelle",
    "clientName": "Isabelle",
    "password": "belles27",
    "sessionType": "Senior Portraits",
    "date": "2026-09-05",
    "coverImage": "/clients/isabelle/IMG_9282.jpg",
    "images": [
      {
        "src": "/clients/isabelle/IMG_9282.jpg",
        "full": "/clients/isabelle/IMG_9282.jpg",
        "title": "Isabelle 01"
      },
      {
        "src": "/clients/isabelle/IMG_9291.jpg",
        "full": "/clients/isabelle/IMG_9291.jpg",
        "title": "Isabelle 02"
      },
      {
        "src": "/clients/isabelle/IMG_9295.jpg",
        "full": "/clients/isabelle/IMG_9295.jpg",
        "title": "Isabelle 03"
      },
      {
        "src": "/clients/isabelle/IMG_9299.jpg",
        "full": "/clients/isabelle/IMG_9299.jpg",
        "title": "Isabelle 04"
      },
      {
        "src": "/clients/isabelle/IMG_9306.jpg",
        "full": "/clients/isabelle/IMG_9306.jpg",
        "title": "Isabelle 05"
      },
      {
        "src": "/clients/isabelle/IMG_9309.jpg",
        "full": "/clients/isabelle/IMG_9309.jpg",
        "title": "Isabelle 06"
      },
      {
        "src": "/clients/isabelle/IMG_9316.jpg",
        "full": "/clients/isabelle/IMG_9316.jpg",
        "title": "Isabelle 07"
      },
      {
        "src": "/clients/isabelle/IMG_9318.jpg",
        "full": "/clients/isabelle/IMG_9318.jpg",
        "title": "Isabelle 08"
      },
      {
        "src": "/clients/isabelle/IMG_9319.jpg",
        "full": "/clients/isabelle/IMG_9319.jpg",
        "title": "Isabelle 09"
      },
      {
        "src": "/clients/isabelle/IMG_9321.jpg",
        "full": "/clients/isabelle/IMG_9321.jpg",
        "title": "Isabelle 10"
      },
      {
        "src": "/clients/isabelle/IMG_9326.jpg",
        "full": "/clients/isabelle/IMG_9326.jpg",
        "title": "Isabelle 11"
      },
      {
        "src": "/clients/isabelle/IMG_9329.jpg",
        "full": "/clients/isabelle/IMG_9329.jpg",
        "title": "Isabelle 12"
      },
      {
        "src": "/clients/isabelle/IMG_9339 (1).jpg",
        "full": "/clients/isabelle/IMG_9339 (1).jpg",
        "title": "Isabelle 13"
      },
      {
        "src": "/clients/isabelle/IMG_9339.jpg",
        "full": "/clients/isabelle/IMG_9339.jpg",
        "title": "Isabelle 14"
      },
      {
        "src": "/clients/isabelle/IMG_9340.jpg",
        "full": "/clients/isabelle/IMG_9340.jpg",
        "title": "Isabelle 15"
      },
      {
        "src": "/clients/isabelle/IMG_9343.jpg",
        "full": "/clients/isabelle/IMG_9343.jpg",
        "title": "Isabelle 16"
      },
      {
        "src": "/clients/isabelle/IMG_9347.jpg",
        "full": "/clients/isabelle/IMG_9347.jpg",
        "title": "Isabelle 17"
      },
      {
        "src": "/clients/isabelle/IMG_9351 (1).jpg",
        "full": "/clients/isabelle/IMG_9351 (1).jpg",
        "title": "Isabelle 18"
      },
      {
        "src": "/clients/isabelle/IMG_9351.jpg",
        "full": "/clients/isabelle/IMG_9351.jpg",
        "title": "Isabelle 19"
      },
      {
        "src": "/clients/isabelle/IMG_9352.jpg",
        "full": "/clients/isabelle/IMG_9352.jpg",
        "title": "Isabelle 20"
      },
      {
        "src": "/clients/isabelle/IMG_9355.jpg",
        "full": "/clients/isabelle/IMG_9355.jpg",
        "title": "Isabelle 21"
      },
      {
        "src": "/clients/isabelle/IMG_9356.jpg",
        "full": "/clients/isabelle/IMG_9356.jpg",
        "title": "Isabelle 22"
      },
      {
        "src": "/clients/isabelle/IMG_9367.jpg",
        "full": "/clients/isabelle/IMG_9367.jpg",
        "title": "Isabelle 23"
      },
      {
        "src": "/clients/isabelle/IMG_9373 (1).jpg",
        "full": "/clients/isabelle/IMG_9373 (1).jpg",
        "title": "Isabelle 24"
      },
      {
        "src": "/clients/isabelle/IMG_9373.jpg",
        "full": "/clients/isabelle/IMG_9373.jpg",
        "title": "Isabelle 25"
      },
      {
        "src": "/clients/isabelle/IMG_9376.jpg",
        "full": "/clients/isabelle/IMG_9376.jpg",
        "title": "Isabelle 26"
      },
      {
        "src": "/clients/isabelle/IMG_9378.jpg",
        "full": "/clients/isabelle/IMG_9378.jpg",
        "title": "Isabelle 27"
      },
      {
        "src": "/clients/isabelle/IMG_9383.jpg",
        "full": "/clients/isabelle/IMG_9383.jpg",
        "title": "Isabelle 28"
      },
      {
        "src": "/clients/isabelle/IMG_9389 (1).jpg",
        "full": "/clients/isabelle/IMG_9389 (1).jpg",
        "title": "Isabelle 29"
      },
      {
        "src": "/clients/isabelle/IMG_9389.jpg",
        "full": "/clients/isabelle/IMG_9389.jpg",
        "title": "Isabelle 30"
      },
      {
        "src": "/clients/isabelle/IMG_9391.jpg",
        "full": "/clients/isabelle/IMG_9391.jpg",
        "title": "Isabelle 31"
      },
      {
        "src": "/clients/isabelle/IMG_9404.jpg",
        "full": "/clients/isabelle/IMG_9404.jpg",
        "title": "Isabelle 32"
      },
      {
        "src": "/clients/isabelle/IMG_9407.jpg",
        "full": "/clients/isabelle/IMG_9407.jpg",
        "title": "Isabelle 33"
      }
    ]
  },
  {
    "id": "shelby",
    "clientName": "Shelby",
    "password": "shelbs27",
    "sessionType": "Senior Portraits",
    "date": "2026-09-08",
    "coverImage": "/clients/shelby/IMG_9414 (1).jpg",
    "images": [
      {
        "src": "/clients/shelby/IMG_9414 (1).jpg",
        "full": "/clients/shelby/IMG_9414 (1).jpg",
        "title": "Shelby 01"
      },
      {
        "src": "/clients/shelby/IMG_9414.jpg",
        "full": "/clients/shelby/IMG_9414.jpg",
        "title": "Shelby 02"
      },
      {
        "src": "/clients/shelby/IMG_9421.jpg",
        "full": "/clients/shelby/IMG_9421.jpg",
        "title": "Shelby 03"
      },
      {
        "src": "/clients/shelby/IMG_9423.jpg",
        "full": "/clients/shelby/IMG_9423.jpg",
        "title": "Shelby 04"
      },
      {
        "src": "/clients/shelby/IMG_9424.jpg",
        "full": "/clients/shelby/IMG_9424.jpg",
        "title": "Shelby 05"
      },
      {
        "src": "/clients/shelby/IMG_9427.jpg",
        "full": "/clients/shelby/IMG_9427.jpg",
        "title": "Shelby 06"
      },
      {
        "src": "/clients/shelby/IMG_9429.jpg",
        "full": "/clients/shelby/IMG_9429.jpg",
        "title": "Shelby 07"
      },
      {
        "src": "/clients/shelby/IMG_9432.jpg",
        "full": "/clients/shelby/IMG_9432.jpg",
        "title": "Shelby 08"
      },
      {
        "src": "/clients/shelby/IMG_9435.jpg",
        "full": "/clients/shelby/IMG_9435.jpg",
        "title": "Shelby 09"
      },
      {
        "src": "/clients/shelby/IMG_9438.jpg",
        "full": "/clients/shelby/IMG_9438.jpg",
        "title": "Shelby 10"
      },
      {
        "src": "/clients/shelby/IMG_9443 (1).jpg",
        "full": "/clients/shelby/IMG_9443 (1).jpg",
        "title": "Shelby 11"
      },
      {
        "src": "/clients/shelby/IMG_9443.jpg",
        "full": "/clients/shelby/IMG_9443.jpg",
        "title": "Shelby 12"
      },
      {
        "src": "/clients/shelby/IMG_9446.jpg",
        "full": "/clients/shelby/IMG_9446.jpg",
        "title": "Shelby 13"
      },
      {
        "src": "/clients/shelby/IMG_9449.jpg",
        "full": "/clients/shelby/IMG_9449.jpg",
        "title": "Shelby 14"
      },
      {
        "src": "/clients/shelby/IMG_9451.jpg",
        "full": "/clients/shelby/IMG_9451.jpg",
        "title": "Shelby 15"
      },
      {
        "src": "/clients/shelby/IMG_9455 (1).jpg",
        "full": "/clients/shelby/IMG_9455 (1).jpg",
        "title": "Shelby 16"
      },
      {
        "src": "/clients/shelby/IMG_9455.jpg",
        "full": "/clients/shelby/IMG_9455.jpg",
        "title": "Shelby 17"
      },
      {
        "src": "/clients/shelby/IMG_9456.jpg",
        "full": "/clients/shelby/IMG_9456.jpg",
        "title": "Shelby 18"
      },
      {
        "src": "/clients/shelby/IMG_9460.jpg",
        "full": "/clients/shelby/IMG_9460.jpg",
        "title": "Shelby 19"
      },
      {
        "src": "/clients/shelby/IMG_9462.jpg",
        "full": "/clients/shelby/IMG_9462.jpg",
        "title": "Shelby 20"
      },
      {
        "src": "/clients/shelby/IMG_9466 (1).jpg",
        "full": "/clients/shelby/IMG_9466 (1).jpg",
        "title": "Shelby 21"
      },
      {
        "src": "/clients/shelby/IMG_9466.jpg",
        "full": "/clients/shelby/IMG_9466.jpg",
        "title": "Shelby 22"
      },
      {
        "src": "/clients/shelby/IMG_9470 (1).jpg",
        "full": "/clients/shelby/IMG_9470 (1).jpg",
        "title": "Shelby 23"
      },
      {
        "src": "/clients/shelby/IMG_9470.jpg",
        "full": "/clients/shelby/IMG_9470.jpg",
        "title": "Shelby 24"
      },
      {
        "src": "/clients/shelby/IMG_9471.jpg",
        "full": "/clients/shelby/IMG_9471.jpg",
        "title": "Shelby 25"
      },
      {
        "src": "/clients/shelby/IMG_9474.jpg",
        "full": "/clients/shelby/IMG_9474.jpg",
        "title": "Shelby 26"
      },
      {
        "src": "/clients/shelby/IMG_9483.jpg",
        "full": "/clients/shelby/IMG_9483.jpg",
        "title": "Shelby 27"
      },
      {
        "src": "/clients/shelby/IMG_9488.jpg",
        "full": "/clients/shelby/IMG_9488.jpg",
        "title": "Shelby 28"
      },
      {
        "src": "/clients/shelby/IMG_9492.jpg",
        "full": "/clients/shelby/IMG_9492.jpg",
        "title": "Shelby 29"
      },
      {
        "src": "/clients/shelby/IMG_9495.jpg",
        "full": "/clients/shelby/IMG_9495.jpg",
        "title": "Shelby 30"
      },
      {
        "src": "/clients/shelby/IMG_9503.jpg",
        "full": "/clients/shelby/IMG_9503.jpg",
        "title": "Shelby 31"
      },
      {
        "src": "/clients/shelby/IMG_9505.jpg",
        "full": "/clients/shelby/IMG_9505.jpg",
        "title": "Shelby 32"
      },
      {
        "src": "/clients/shelby/IMG_9509.jpg",
        "full": "/clients/shelby/IMG_9509.jpg",
        "title": "Shelby 33"
      },
      {
        "src": "/clients/shelby/IMG_9514.jpg",
        "full": "/clients/shelby/IMG_9514.jpg",
        "title": "Shelby 34"
      },
      {
        "src": "/clients/shelby/IMG_9523.jpg",
        "full": "/clients/shelby/IMG_9523.jpg",
        "title": "Shelby 35"
      },
      {
        "src": "/clients/shelby/IMG_9525.jpg",
        "full": "/clients/shelby/IMG_9525.jpg",
        "title": "Shelby 36"
      },
      {
        "src": "/clients/shelby/IMG_9526.jpg",
        "full": "/clients/shelby/IMG_9526.jpg",
        "title": "Shelby 37"
      },
      {
        "src": "/clients/shelby/IMG_9531.jpg",
        "full": "/clients/shelby/IMG_9531.jpg",
        "title": "Shelby 38"
      },
      {
        "src": "/clients/shelby/IMG_9533.jpg",
        "full": "/clients/shelby/IMG_9533.jpg",
        "title": "Shelby 39"
      },
      {
        "src": "/clients/shelby/IMG_9534.jpg",
        "full": "/clients/shelby/IMG_9534.jpg",
        "title": "Shelby 40"
      },
      {
        "src": "/clients/shelby/IMG_9536.jpg",
        "full": "/clients/shelby/IMG_9536.jpg",
        "title": "Shelby 41"
      },
      {
        "src": "/clients/shelby/IMG_9537.jpg",
        "full": "/clients/shelby/IMG_9537.jpg",
        "title": "Shelby 42"
      },
      {
        "src": "/clients/shelby/IMG_9549.jpg",
        "full": "/clients/shelby/IMG_9549.jpg",
        "title": "Shelby 43"
      }
    ]
  },
  {
    "id": "st-mary-s-seniors",
    "clientName": "St. Mary's Seniors",
    "password": "duff27",
    "sessionType": "Senior Portraits",
    "date": "2026-09-24",
    "coverImage": "/clients/st-mary-s-seniors/IMG_9582.jpg",
    "images": [
      {
        "src": "/clients/st-mary-s-seniors/IMG_9582.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9582.jpg",
        "title": "St. Mary's Seniors 01"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9587.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9587.jpg",
        "title": "St. Mary's Seniors 02"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9589.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9589.jpg",
        "title": "St. Mary's Seniors 03"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9603.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9603.jpg",
        "title": "St. Mary's Seniors 04"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9625.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9625.jpg",
        "title": "St. Mary's Seniors 05"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9639.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9639.jpg",
        "title": "St. Mary's Seniors 06"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9659.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9659.jpg",
        "title": "St. Mary's Seniors 07"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9672.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9672.jpg",
        "title": "St. Mary's Seniors 08"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9674.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9674.jpg",
        "title": "St. Mary's Seniors 09"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9676.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9676.jpg",
        "title": "St. Mary's Seniors 10"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9677.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9677.jpg",
        "title": "St. Mary's Seniors 11"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9679.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9679.jpg",
        "title": "St. Mary's Seniors 12"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9683.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9683.jpg",
        "title": "St. Mary's Seniors 13"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9701.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9701.jpg",
        "title": "St. Mary's Seniors 14"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9704.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9704.jpg",
        "title": "St. Mary's Seniors 15"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9722.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9722.jpg",
        "title": "St. Mary's Seniors 16"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9729.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9729.jpg",
        "title": "St. Mary's Seniors 17"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9730.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9730.jpg",
        "title": "St. Mary's Seniors 18"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9737.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9737.jpg",
        "title": "St. Mary's Seniors 19"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9744.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9744.jpg",
        "title": "St. Mary's Seniors 20"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9748.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9748.jpg",
        "title": "St. Mary's Seniors 21"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9763.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9763.jpg",
        "title": "St. Mary's Seniors 22"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9768.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9768.jpg",
        "title": "St. Mary's Seniors 23"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9775.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9775.jpg",
        "title": "St. Mary's Seniors 24"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9783.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9783.jpg",
        "title": "St. Mary's Seniors 25"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9789.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9789.jpg",
        "title": "St. Mary's Seniors 26"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9798.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9798.jpg",
        "title": "St. Mary's Seniors 27"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9804.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9804.jpg",
        "title": "St. Mary's Seniors 28"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9806.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9806.jpg",
        "title": "St. Mary's Seniors 29"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9814.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9814.jpg",
        "title": "St. Mary's Seniors 30"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9838.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9838.jpg",
        "title": "St. Mary's Seniors 31"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9843.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9843.jpg",
        "title": "St. Mary's Seniors 32"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9849.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9849.jpg",
        "title": "St. Mary's Seniors 33"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9862.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9862.jpg",
        "title": "St. Mary's Seniors 34"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9871.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9871.jpg",
        "title": "St. Mary's Seniors 35"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9876.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9876.jpg",
        "title": "St. Mary's Seniors 36"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9880.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9880.jpg",
        "title": "St. Mary's Seniors 37"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9897.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9897.jpg",
        "title": "St. Mary's Seniors 38"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9898.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9898.jpg",
        "title": "St. Mary's Seniors 39"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9900.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9900.jpg",
        "title": "St. Mary's Seniors 40"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9908.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9908.jpg",
        "title": "St. Mary's Seniors 41"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9910.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9910.jpg",
        "title": "St. Mary's Seniors 42"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9925.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9925.jpg",
        "title": "St. Mary's Seniors 43"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9928.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9928.jpg",
        "title": "St. Mary's Seniors 44"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9932.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9932.jpg",
        "title": "St. Mary's Seniors 45"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9933.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9933.jpg",
        "title": "St. Mary's Seniors 46"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9940.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9940.jpg",
        "title": "St. Mary's Seniors 47"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9942.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9942.jpg",
        "title": "St. Mary's Seniors 48"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9950.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9950.jpg",
        "title": "St. Mary's Seniors 49"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9951.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9951.jpg",
        "title": "St. Mary's Seniors 50"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9952.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9952.jpg",
        "title": "St. Mary's Seniors 51"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9955.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9955.jpg",
        "title": "St. Mary's Seniors 52"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9956.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9956.jpg",
        "title": "St. Mary's Seniors 53"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9962.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9962.jpg",
        "title": "St. Mary's Seniors 54"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9967 (1).jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9967 (1).jpg",
        "title": "St. Mary's Seniors 55"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9975.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9975.jpg",
        "title": "St. Mary's Seniors 56"
      },
      {
        "src": "/clients/st-mary-s-seniors/IMG_9977.jpg",
        "full": "/clients/st-mary-s-seniors/IMG_9977.jpg",
        "title": "St. Mary's Seniors 57"
      }
    ]
  },
  {
    "id": "adam-b",
    "clientName": "Adam B",
    "password": "adam27",
    "sessionType": "Senior Portraits",
    "date": "2026-10-11",
    "coverImage": "/clients/adam-b/IMG_0506.jpg",
    "images": [
      {
        "src": "/clients/adam-b/IMG_0506.jpg",
        "full": "/clients/adam-b/IMG_0506.jpg",
        "title": "Adam B 01"
      },
      {
        "src": "/clients/adam-b/IMG_0515.jpg",
        "full": "/clients/adam-b/IMG_0515.jpg",
        "title": "Adam B 02"
      },
      {
        "src": "/clients/adam-b/IMG_0523 (1).jpg",
        "full": "/clients/adam-b/IMG_0523 (1).jpg",
        "title": "Adam B 03"
      },
      {
        "src": "/clients/adam-b/IMG_0523.jpg",
        "full": "/clients/adam-b/IMG_0523.jpg",
        "title": "Adam B 04"
      },
      {
        "src": "/clients/adam-b/IMG_0528.jpg",
        "full": "/clients/adam-b/IMG_0528.jpg",
        "title": "Adam B 05"
      },
      {
        "src": "/clients/adam-b/IMG_0531 (1).jpg",
        "full": "/clients/adam-b/IMG_0531 (1).jpg",
        "title": "Adam B 06"
      },
      {
        "src": "/clients/adam-b/IMG_0539.jpg",
        "full": "/clients/adam-b/IMG_0539.jpg",
        "title": "Adam B 07"
      },
      {
        "src": "/clients/adam-b/IMG_0545.jpg",
        "full": "/clients/adam-b/IMG_0545.jpg",
        "title": "Adam B 08"
      },
      {
        "src": "/clients/adam-b/IMG_0547 (1).jpg",
        "full": "/clients/adam-b/IMG_0547 (1).jpg",
        "title": "Adam B 09"
      },
      {
        "src": "/clients/adam-b/IMG_0547.jpg",
        "full": "/clients/adam-b/IMG_0547.jpg",
        "title": "Adam B 10"
      },
      {
        "src": "/clients/adam-b/IMG_0559.jpg",
        "full": "/clients/adam-b/IMG_0559.jpg",
        "title": "Adam B 11"
      },
      {
        "src": "/clients/adam-b/IMG_0568.jpg",
        "full": "/clients/adam-b/IMG_0568.jpg",
        "title": "Adam B 12"
      },
      {
        "src": "/clients/adam-b/IMG_0571.jpg",
        "full": "/clients/adam-b/IMG_0571.jpg",
        "title": "Adam B 13"
      },
      {
        "src": "/clients/adam-b/IMG_0572.jpg",
        "full": "/clients/adam-b/IMG_0572.jpg",
        "title": "Adam B 14"
      },
      {
        "src": "/clients/adam-b/IMG_0581.jpg",
        "full": "/clients/adam-b/IMG_0581.jpg",
        "title": "Adam B 15"
      },
      {
        "src": "/clients/adam-b/IMG_0582.jpg",
        "full": "/clients/adam-b/IMG_0582.jpg",
        "title": "Adam B 16"
      },
      {
        "src": "/clients/adam-b/IMG_0585-1.jpg",
        "full": "/clients/adam-b/IMG_0585-1.jpg",
        "title": "Adam B 17"
      },
      {
        "src": "/clients/adam-b/IMG_0588-2 (1).jpg",
        "full": "/clients/adam-b/IMG_0588-2 (1).jpg",
        "title": "Adam B 18"
      },
      {
        "src": "/clients/adam-b/IMG_0588-2.jpg",
        "full": "/clients/adam-b/IMG_0588-2.jpg",
        "title": "Adam B 19"
      },
      {
        "src": "/clients/adam-b/IMG_0590 (1).jpg",
        "full": "/clients/adam-b/IMG_0590 (1).jpg",
        "title": "Adam B 20"
      },
      {
        "src": "/clients/adam-b/IMG_0590.jpg",
        "full": "/clients/adam-b/IMG_0590.jpg",
        "title": "Adam B 21"
      },
      {
        "src": "/clients/adam-b/IMG_0599.jpg",
        "full": "/clients/adam-b/IMG_0599.jpg",
        "title": "Adam B 22"
      },
      {
        "src": "/clients/adam-b/IMG_0602-3.jpg",
        "full": "/clients/adam-b/IMG_0602-3.jpg",
        "title": "Adam B 23"
      },
      {
        "src": "/clients/adam-b/IMG_0603-4 (1).jpg",
        "full": "/clients/adam-b/IMG_0603-4 (1).jpg",
        "title": "Adam B 24"
      },
      {
        "src": "/clients/adam-b/IMG_0603-4.jpg",
        "full": "/clients/adam-b/IMG_0603-4.jpg",
        "title": "Adam B 25"
      },
      {
        "src": "/clients/adam-b/IMG_0606-5.jpg",
        "full": "/clients/adam-b/IMG_0606-5.jpg",
        "title": "Adam B 26"
      },
      {
        "src": "/clients/adam-b/IMG_0610-6.jpg",
        "full": "/clients/adam-b/IMG_0610-6.jpg",
        "title": "Adam B 27"
      },
      {
        "src": "/clients/adam-b/IMG_0629-7.jpg",
        "full": "/clients/adam-b/IMG_0629-7.jpg",
        "title": "Adam B 28"
      },
      {
        "src": "/clients/adam-b/IMG_0631-8.jpg",
        "full": "/clients/adam-b/IMG_0631-8.jpg",
        "title": "Adam B 29"
      },
      {
        "src": "/clients/adam-b/IMG_0633-9.jpg",
        "full": "/clients/adam-b/IMG_0633-9.jpg",
        "title": "Adam B 30"
      },
      {
        "src": "/clients/adam-b/IMG_0638-10.jpg",
        "full": "/clients/adam-b/IMG_0638-10.jpg",
        "title": "Adam B 31"
      },
      {
        "src": "/clients/adam-b/IMG_0645-11.jpg",
        "full": "/clients/adam-b/IMG_0645-11.jpg",
        "title": "Adam B 32"
      },
      {
        "src": "/clients/adam-b/IMG_0650-12.jpg",
        "full": "/clients/adam-b/IMG_0650-12.jpg",
        "title": "Adam B 33"
      },
      {
        "src": "/clients/adam-b/IMG_0651.jpg",
        "full": "/clients/adam-b/IMG_0651.jpg",
        "title": "Adam B 34"
      },
      {
        "src": "/clients/adam-b/IMG_0684.jpg",
        "full": "/clients/adam-b/IMG_0684.jpg",
        "title": "Adam B 35"
      },
      {
        "src": "/clients/adam-b/IMG_0685.jpg",
        "full": "/clients/adam-b/IMG_0685.jpg",
        "title": "Adam B 36"
      },
      {
        "src": "/clients/adam-b/IMG_0688 (1).jpg",
        "full": "/clients/adam-b/IMG_0688 (1).jpg",
        "title": "Adam B 37"
      },
      {
        "src": "/clients/adam-b/IMG_0688.jpg",
        "full": "/clients/adam-b/IMG_0688.jpg",
        "title": "Adam B 38"
      },
      {
        "src": "/clients/adam-b/IMG_0689.jpg",
        "full": "/clients/adam-b/IMG_0689.jpg",
        "title": "Adam B 39"
      }
    ]
  },
  {
    "id": "tuttle",
    "clientName": "Tuttle",
    "password": "family27",
    "sessionType": "Family Session",
    "date": "2026-10-11",
    "coverImage": "/clients/tuttle/IMG_0585-1.jpg",
    "images": [
      {
        "src": "/clients/tuttle/IMG_0585-1.jpg",
        "full": "/clients/tuttle/IMG_0585-1.jpg",
        "title": "Tuttle 01"
      },
      {
        "src": "/clients/tuttle/IMG_0588-2 (1).jpg",
        "full": "/clients/tuttle/IMG_0588-2 (1).jpg",
        "title": "Tuttle 02"
      },
      {
        "src": "/clients/tuttle/IMG_0588-2.jpg",
        "full": "/clients/tuttle/IMG_0588-2.jpg",
        "title": "Tuttle 03"
      },
      {
        "src": "/clients/tuttle/IMG_0602-3.jpg",
        "full": "/clients/tuttle/IMG_0602-3.jpg",
        "title": "Tuttle 04"
      },
      {
        "src": "/clients/tuttle/IMG_0603-4 (1).jpg",
        "full": "/clients/tuttle/IMG_0603-4 (1).jpg",
        "title": "Tuttle 05"
      },
      {
        "src": "/clients/tuttle/IMG_0603-4.jpg",
        "full": "/clients/tuttle/IMG_0603-4.jpg",
        "title": "Tuttle 06"
      },
      {
        "src": "/clients/tuttle/IMG_0606-5.jpg",
        "full": "/clients/tuttle/IMG_0606-5.jpg",
        "title": "Tuttle 07"
      },
      {
        "src": "/clients/tuttle/IMG_0610-6.jpg",
        "full": "/clients/tuttle/IMG_0610-6.jpg",
        "title": "Tuttle 08"
      },
      {
        "src": "/clients/tuttle/IMG_0616.jpg",
        "full": "/clients/tuttle/IMG_0616.jpg",
        "title": "Tuttle 09"
      },
      {
        "src": "/clients/tuttle/IMG_0618-1.jpg",
        "full": "/clients/tuttle/IMG_0618-1.jpg",
        "title": "Tuttle 10"
      },
      {
        "src": "/clients/tuttle/IMG_0625-2.jpg",
        "full": "/clients/tuttle/IMG_0625-2.jpg",
        "title": "Tuttle 11"
      },
      {
        "src": "/clients/tuttle/IMG_0629-7.jpg",
        "full": "/clients/tuttle/IMG_0629-7.jpg",
        "title": "Tuttle 12"
      },
      {
        "src": "/clients/tuttle/IMG_0631-8.jpg",
        "full": "/clients/tuttle/IMG_0631-8.jpg",
        "title": "Tuttle 13"
      },
      {
        "src": "/clients/tuttle/IMG_0633-9.jpg",
        "full": "/clients/tuttle/IMG_0633-9.jpg",
        "title": "Tuttle 14"
      },
      {
        "src": "/clients/tuttle/IMG_0638-10.jpg",
        "full": "/clients/tuttle/IMG_0638-10.jpg",
        "title": "Tuttle 15"
      },
      {
        "src": "/clients/tuttle/IMG_0645-11.jpg",
        "full": "/clients/tuttle/IMG_0645-11.jpg",
        "title": "Tuttle 16"
      },
      {
        "src": "/clients/tuttle/IMG_0650-12.jpg",
        "full": "/clients/tuttle/IMG_0650-12.jpg",
        "title": "Tuttle 17"
      },
      {
        "src": "/clients/tuttle/IMG_0667-3.jpg",
        "full": "/clients/tuttle/IMG_0667-3.jpg",
        "title": "Tuttle 18"
      },
      {
        "src": "/clients/tuttle/IMG_0668-4.jpg",
        "full": "/clients/tuttle/IMG_0668-4.jpg",
        "title": "Tuttle 19"
      },
      {
        "src": "/clients/tuttle/IMG_0674-5.jpg",
        "full": "/clients/tuttle/IMG_0674-5.jpg",
        "title": "Tuttle 20"
      },
      {
        "src": "/clients/tuttle/IMG_0678-6.jpg",
        "full": "/clients/tuttle/IMG_0678-6.jpg",
        "title": "Tuttle 21"
      },
      {
        "src": "/clients/tuttle/IMG_0693-7.jpg",
        "full": "/clients/tuttle/IMG_0693-7.jpg",
        "title": "Tuttle 22"
      },
      {
        "src": "/clients/tuttle/IMG_0696-8.jpg",
        "full": "/clients/tuttle/IMG_0696-8.jpg",
        "title": "Tuttle 23"
      },
      {
        "src": "/clients/tuttle/IMG_0702-1.jpg",
        "full": "/clients/tuttle/IMG_0702-1.jpg",
        "title": "Tuttle 24"
      },
      {
        "src": "/clients/tuttle/IMG_0710-9.jpg",
        "full": "/clients/tuttle/IMG_0710-9.jpg",
        "title": "Tuttle 25"
      },
      {
        "src": "/clients/tuttle/IMG_0712-10.jpg",
        "full": "/clients/tuttle/IMG_0712-10.jpg",
        "title": "Tuttle 26"
      },
      {
        "src": "/clients/tuttle/IMG_0721-11.jpg",
        "full": "/clients/tuttle/IMG_0721-11.jpg",
        "title": "Tuttle 27"
      },
      {
        "src": "/clients/tuttle/IMG_0724.jpg",
        "full": "/clients/tuttle/IMG_0724.jpg",
        "title": "Tuttle 28"
      },
      {
        "src": "/clients/tuttle/IMG_0728-12 (1).jpg",
        "full": "/clients/tuttle/IMG_0728-12 (1).jpg",
        "title": "Tuttle 29"
      },
      {
        "src": "/clients/tuttle/IMG_0728-12.jpg",
        "full": "/clients/tuttle/IMG_0728-12.jpg",
        "title": "Tuttle 30"
      },
      {
        "src": "/clients/tuttle/IMG_0733-2.jpg",
        "full": "/clients/tuttle/IMG_0733-2.jpg",
        "title": "Tuttle 31"
      },
      {
        "src": "/clients/tuttle/IMG_0735.jpg",
        "full": "/clients/tuttle/IMG_0735.jpg",
        "title": "Tuttle 32"
      },
      {
        "src": "/clients/tuttle/IMG_0738-3.jpg",
        "full": "/clients/tuttle/IMG_0738-3.jpg",
        "title": "Tuttle 33"
      },
      {
        "src": "/clients/tuttle/IMG_0741-1.jpg",
        "full": "/clients/tuttle/IMG_0741-1.jpg",
        "title": "Tuttle 34"
      },
      {
        "src": "/clients/tuttle/IMG_0754.jpg",
        "full": "/clients/tuttle/IMG_0754.jpg",
        "title": "Tuttle 35"
      },
      {
        "src": "/clients/tuttle/IMG_0763-13.jpg",
        "full": "/clients/tuttle/IMG_0763-13.jpg",
        "title": "Tuttle 36"
      },
      {
        "src": "/clients/tuttle/IMG_0767-14.jpg",
        "full": "/clients/tuttle/IMG_0767-14.jpg",
        "title": "Tuttle 37"
      },
      {
        "src": "/clients/tuttle/IMG_0769-15.jpg",
        "full": "/clients/tuttle/IMG_0769-15.jpg",
        "title": "Tuttle 38"
      },
      {
        "src": "/clients/tuttle/IMG_0770-5.jpg",
        "full": "/clients/tuttle/IMG_0770-5.jpg",
        "title": "Tuttle 39"
      },
      {
        "src": "/clients/tuttle/IMG_0772.jpg",
        "full": "/clients/tuttle/IMG_0772.jpg",
        "title": "Tuttle 40"
      },
      {
        "src": "/clients/tuttle/IMG_0776-3.jpg",
        "full": "/clients/tuttle/IMG_0776-3.jpg",
        "title": "Tuttle 41"
      },
      {
        "src": "/clients/tuttle/IMG_0777-4.jpg",
        "full": "/clients/tuttle/IMG_0777-4.jpg",
        "title": "Tuttle 42"
      },
      {
        "src": "/clients/tuttle/IMG_0794.jpg",
        "full": "/clients/tuttle/IMG_0794.jpg",
        "title": "Tuttle 43"
      },
      {
        "src": "/clients/tuttle/IMG_0799-16.jpg",
        "full": "/clients/tuttle/IMG_0799-16.jpg",
        "title": "Tuttle 44"
      },
      {
        "src": "/clients/tuttle/IMG_0824-1.jpg",
        "full": "/clients/tuttle/IMG_0824-1.jpg",
        "title": "Tuttle 45"
      },
      {
        "src": "/clients/tuttle/IMG_0831.jpg",
        "full": "/clients/tuttle/IMG_0831.jpg",
        "title": "Tuttle 46"
      },
      {
        "src": "/clients/tuttle/IMG_0836-2.jpg",
        "full": "/clients/tuttle/IMG_0836-2.jpg",
        "title": "Tuttle 47"
      },
      {
        "src": "/clients/tuttle/IMG_0842.jpg",
        "full": "/clients/tuttle/IMG_0842.jpg",
        "title": "Tuttle 48"
      },
      {
        "src": "/clients/tuttle/IMG_0846-2.jpg",
        "full": "/clients/tuttle/IMG_0846-2.jpg",
        "title": "Tuttle 49"
      },
      {
        "src": "/clients/tuttle/IMG_0850-3.jpg",
        "full": "/clients/tuttle/IMG_0850-3.jpg",
        "title": "Tuttle 50"
      },
      {
        "src": "/clients/tuttle/IMG_0853-1.jpg",
        "full": "/clients/tuttle/IMG_0853-1.jpg",
        "title": "Tuttle 51"
      },
      {
        "src": "/clients/tuttle/IMG_0856-13.jpg",
        "full": "/clients/tuttle/IMG_0856-13.jpg",
        "title": "Tuttle 52"
      },
      {
        "src": "/clients/tuttle/IMG_0859-14.jpg",
        "full": "/clients/tuttle/IMG_0859-14.jpg",
        "title": "Tuttle 53"
      },
      {
        "src": "/clients/tuttle/IMG_0862-17.jpg",
        "full": "/clients/tuttle/IMG_0862-17.jpg",
        "title": "Tuttle 54"
      },
      {
        "src": "/clients/tuttle/IMG_0866-15.jpg",
        "full": "/clients/tuttle/IMG_0866-15.jpg",
        "title": "Tuttle 55"
      },
      {
        "src": "/clients/tuttle/IMG_0867-16.jpg",
        "full": "/clients/tuttle/IMG_0867-16.jpg",
        "title": "Tuttle 56"
      },
      {
        "src": "/clients/tuttle/IMG_0869-2.jpg",
        "full": "/clients/tuttle/IMG_0869-2.jpg",
        "title": "Tuttle 57"
      },
      {
        "src": "/clients/tuttle/IMG_0872-18.jpg",
        "full": "/clients/tuttle/IMG_0872-18.jpg",
        "title": "Tuttle 58"
      }
    ]
  },
  {
    "id": "vereecke",
    "clientName": "Vereecke",
    "password": "vereecke27",
    "sessionType": "Family Session",
    "date": "2026-10-11",
    "coverImage": "/clients/vereecke/IMG_0252-1.jpg",
    "images": [
      {
        "src": "/clients/vereecke/IMG_0252-1.jpg",
        "full": "/clients/vereecke/IMG_0252-1.jpg",
        "title": "Vereecke 01"
      },
      {
        "src": "/clients/vereecke/IMG_0257-2.jpg",
        "full": "/clients/vereecke/IMG_0257-2.jpg",
        "title": "Vereecke 02"
      },
      {
        "src": "/clients/vereecke/IMG_0263-3.jpg",
        "full": "/clients/vereecke/IMG_0263-3.jpg",
        "title": "Vereecke 03"
      },
      {
        "src": "/clients/vereecke/IMG_0268-4.jpg",
        "full": "/clients/vereecke/IMG_0268-4.jpg",
        "title": "Vereecke 04"
      },
      {
        "src": "/clients/vereecke/IMG_0277-5.jpg",
        "full": "/clients/vereecke/IMG_0277-5.jpg",
        "title": "Vereecke 05"
      },
      {
        "src": "/clients/vereecke/IMG_0297-6.jpg",
        "full": "/clients/vereecke/IMG_0297-6.jpg",
        "title": "Vereecke 06"
      },
      {
        "src": "/clients/vereecke/IMG_0305-7.jpg",
        "full": "/clients/vereecke/IMG_0305-7.jpg",
        "title": "Vereecke 07"
      },
      {
        "src": "/clients/vereecke/IMG_0307-8.jpg",
        "full": "/clients/vereecke/IMG_0307-8.jpg",
        "title": "Vereecke 08"
      },
      {
        "src": "/clients/vereecke/IMG_0314-9.jpg",
        "full": "/clients/vereecke/IMG_0314-9.jpg",
        "title": "Vereecke 09"
      },
      {
        "src": "/clients/vereecke/IMG_0317-10.jpg",
        "full": "/clients/vereecke/IMG_0317-10.jpg",
        "title": "Vereecke 10"
      },
      {
        "src": "/clients/vereecke/IMG_0326-13.jpg",
        "full": "/clients/vereecke/IMG_0326-13.jpg",
        "title": "Vereecke 11"
      },
      {
        "src": "/clients/vereecke/IMG_0331-14.jpg",
        "full": "/clients/vereecke/IMG_0331-14.jpg",
        "title": "Vereecke 12"
      },
      {
        "src": "/clients/vereecke/IMG_0334-15.jpg",
        "full": "/clients/vereecke/IMG_0334-15.jpg",
        "title": "Vereecke 13"
      },
      {
        "src": "/clients/vereecke/IMG_0337-16.jpg",
        "full": "/clients/vereecke/IMG_0337-16.jpg",
        "title": "Vereecke 14"
      },
      {
        "src": "/clients/vereecke/IMG_0340-17.jpg",
        "full": "/clients/vereecke/IMG_0340-17.jpg",
        "title": "Vereecke 15"
      },
      {
        "src": "/clients/vereecke/IMG_0345-18.jpg",
        "full": "/clients/vereecke/IMG_0345-18.jpg",
        "title": "Vereecke 16"
      },
      {
        "src": "/clients/vereecke/IMG_0357-19.jpg",
        "full": "/clients/vereecke/IMG_0357-19.jpg",
        "title": "Vereecke 17"
      },
      {
        "src": "/clients/vereecke/IMG_0361-20.jpg",
        "full": "/clients/vereecke/IMG_0361-20.jpg",
        "title": "Vereecke 18"
      },
      {
        "src": "/clients/vereecke/IMG_0367-21.jpg",
        "full": "/clients/vereecke/IMG_0367-21.jpg",
        "title": "Vereecke 19"
      },
      {
        "src": "/clients/vereecke/IMG_0384-22.jpg",
        "full": "/clients/vereecke/IMG_0384-22.jpg",
        "title": "Vereecke 20"
      },
      {
        "src": "/clients/vereecke/IMG_0389-1.jpg",
        "full": "/clients/vereecke/IMG_0389-1.jpg",
        "title": "Vereecke 21"
      },
      {
        "src": "/clients/vereecke/IMG_0395-2.jpg",
        "full": "/clients/vereecke/IMG_0395-2.jpg",
        "title": "Vereecke 22"
      },
      {
        "src": "/clients/vereecke/IMG_0399-25.jpg",
        "full": "/clients/vereecke/IMG_0399-25.jpg",
        "title": "Vereecke 23"
      },
      {
        "src": "/clients/vereecke/IMG_0404-1.jpg",
        "full": "/clients/vereecke/IMG_0404-1.jpg",
        "title": "Vereecke 24"
      },
      {
        "src": "/clients/vereecke/IMG_0406-27.jpg",
        "full": "/clients/vereecke/IMG_0406-27.jpg",
        "title": "Vereecke 25"
      },
      {
        "src": "/clients/vereecke/IMG_0407-28.jpg",
        "full": "/clients/vereecke/IMG_0407-28.jpg",
        "title": "Vereecke 26"
      },
      {
        "src": "/clients/vereecke/IMG_0410-29.jpg",
        "full": "/clients/vereecke/IMG_0410-29.jpg",
        "title": "Vereecke 27"
      },
      {
        "src": "/clients/vereecke/IMG_0412-30.jpg",
        "full": "/clients/vereecke/IMG_0412-30.jpg",
        "title": "Vereecke 28"
      },
      {
        "src": "/clients/vereecke/IMG_0421-32.jpg",
        "full": "/clients/vereecke/IMG_0421-32.jpg",
        "title": "Vereecke 29"
      },
      {
        "src": "/clients/vereecke/IMG_0446-33.jpg",
        "full": "/clients/vereecke/IMG_0446-33.jpg",
        "title": "Vereecke 30"
      },
      {
        "src": "/clients/vereecke/IMG_0451-34.jpg",
        "full": "/clients/vereecke/IMG_0451-34.jpg",
        "title": "Vereecke 31"
      },
      {
        "src": "/clients/vereecke/IMG_0454-35.jpg",
        "full": "/clients/vereecke/IMG_0454-35.jpg",
        "title": "Vereecke 32"
      },
      {
        "src": "/clients/vereecke/IMG_0457-36.jpg",
        "full": "/clients/vereecke/IMG_0457-36.jpg",
        "title": "Vereecke 33"
      },
      {
        "src": "/clients/vereecke/IMG_0461-37.jpg",
        "full": "/clients/vereecke/IMG_0461-37.jpg",
        "title": "Vereecke 34"
      },
      {
        "src": "/clients/vereecke/IMG_0464-38.jpg",
        "full": "/clients/vereecke/IMG_0464-38.jpg",
        "title": "Vereecke 35"
      },
      {
        "src": "/clients/vereecke/IMG_0471-39.jpg",
        "full": "/clients/vereecke/IMG_0471-39.jpg",
        "title": "Vereecke 36"
      },
      {
        "src": "/clients/vereecke/IMG_0479-2.jpg",
        "full": "/clients/vereecke/IMG_0479-2.jpg",
        "title": "Vereecke 37"
      },
      {
        "src": "/clients/vereecke/IMG_0485-3.jpg",
        "full": "/clients/vereecke/IMG_0485-3.jpg",
        "title": "Vereecke 38"
      },
      {
        "src": "/clients/vereecke/IMG_0493-43.jpg",
        "full": "/clients/vereecke/IMG_0493-43.jpg",
        "title": "Vereecke 39"
      }
    ]
  },
  {
    "id": "christian-lindsay",
    "clientName": "Christian + Lindsay",
    "password": "wedding10926",
    "sessionType": "Wedding",
    "date": "2026-10-14",
    "coverImage": "/clients/christian-lindsay/IMG_1193.jpg",
    "images": [
      {
        "src": "/clients/christian-lindsay/IMG_1193.jpg",
        "full": "/clients/christian-lindsay/IMG_1193.jpg",
        "title": "Christian + Lindsay 01"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1195.jpg",
        "full": "/clients/christian-lindsay/IMG_1195.jpg",
        "title": "Christian + Lindsay 02"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1196.jpg",
        "full": "/clients/christian-lindsay/IMG_1196.jpg",
        "title": "Christian + Lindsay 03"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1200.jpg",
        "full": "/clients/christian-lindsay/IMG_1200.jpg",
        "title": "Christian + Lindsay 04"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1201.jpg",
        "full": "/clients/christian-lindsay/IMG_1201.jpg",
        "title": "Christian + Lindsay 05"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1202.jpg",
        "full": "/clients/christian-lindsay/IMG_1202.jpg",
        "title": "Christian + Lindsay 06"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1203.jpg",
        "full": "/clients/christian-lindsay/IMG_1203.jpg",
        "title": "Christian + Lindsay 07"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1205.jpg",
        "full": "/clients/christian-lindsay/IMG_1205.jpg",
        "title": "Christian + Lindsay 08"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1210.jpg",
        "full": "/clients/christian-lindsay/IMG_1210.jpg",
        "title": "Christian + Lindsay 09"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1212.jpg",
        "full": "/clients/christian-lindsay/IMG_1212.jpg",
        "title": "Christian + Lindsay 10"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1213.jpg",
        "full": "/clients/christian-lindsay/IMG_1213.jpg",
        "title": "Christian + Lindsay 11"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1214.jpg",
        "full": "/clients/christian-lindsay/IMG_1214.jpg",
        "title": "Christian + Lindsay 12"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1216.jpg",
        "full": "/clients/christian-lindsay/IMG_1216.jpg",
        "title": "Christian + Lindsay 13"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1218.jpg",
        "full": "/clients/christian-lindsay/IMG_1218.jpg",
        "title": "Christian + Lindsay 14"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1219.jpg",
        "full": "/clients/christian-lindsay/IMG_1219.jpg",
        "title": "Christian + Lindsay 15"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1220.jpg",
        "full": "/clients/christian-lindsay/IMG_1220.jpg",
        "title": "Christian + Lindsay 16"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1222 (1).jpg",
        "full": "/clients/christian-lindsay/IMG_1222 (1).jpg",
        "title": "Christian + Lindsay 17"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1222.jpg",
        "full": "/clients/christian-lindsay/IMG_1222.jpg",
        "title": "Christian + Lindsay 18"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1224.jpg",
        "full": "/clients/christian-lindsay/IMG_1224.jpg",
        "title": "Christian + Lindsay 19"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1226.jpg",
        "full": "/clients/christian-lindsay/IMG_1226.jpg",
        "title": "Christian + Lindsay 20"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1229.jpg",
        "full": "/clients/christian-lindsay/IMG_1229.jpg",
        "title": "Christian + Lindsay 21"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1231 (1).jpg",
        "full": "/clients/christian-lindsay/IMG_1231 (1).jpg",
        "title": "Christian + Lindsay 22"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1231.jpg",
        "full": "/clients/christian-lindsay/IMG_1231.jpg",
        "title": "Christian + Lindsay 23"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1233.jpg",
        "full": "/clients/christian-lindsay/IMG_1233.jpg",
        "title": "Christian + Lindsay 24"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1234.jpg",
        "full": "/clients/christian-lindsay/IMG_1234.jpg",
        "title": "Christian + Lindsay 25"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1235.jpg",
        "full": "/clients/christian-lindsay/IMG_1235.jpg",
        "title": "Christian + Lindsay 26"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1239.jpg",
        "full": "/clients/christian-lindsay/IMG_1239.jpg",
        "title": "Christian + Lindsay 27"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1240.jpg",
        "full": "/clients/christian-lindsay/IMG_1240.jpg",
        "title": "Christian + Lindsay 28"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1244 (2).jpg",
        "full": "/clients/christian-lindsay/IMG_1244 (2).jpg",
        "title": "Christian + Lindsay 29"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1244.jpg",
        "full": "/clients/christian-lindsay/IMG_1244.jpg",
        "title": "Christian + Lindsay 30"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1249.jpg",
        "full": "/clients/christian-lindsay/IMG_1249.jpg",
        "title": "Christian + Lindsay 31"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1254.jpg",
        "full": "/clients/christian-lindsay/IMG_1254.jpg",
        "title": "Christian + Lindsay 32"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1257.jpg",
        "full": "/clients/christian-lindsay/IMG_1257.jpg",
        "title": "Christian + Lindsay 33"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1259.jpg",
        "full": "/clients/christian-lindsay/IMG_1259.jpg",
        "title": "Christian + Lindsay 34"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1261.jpg",
        "full": "/clients/christian-lindsay/IMG_1261.jpg",
        "title": "Christian + Lindsay 35"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1263.jpg",
        "full": "/clients/christian-lindsay/IMG_1263.jpg",
        "title": "Christian + Lindsay 36"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1266.jpg",
        "full": "/clients/christian-lindsay/IMG_1266.jpg",
        "title": "Christian + Lindsay 37"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1267 (1).jpg",
        "full": "/clients/christian-lindsay/IMG_1267 (1).jpg",
        "title": "Christian + Lindsay 38"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1267.jpg",
        "full": "/clients/christian-lindsay/IMG_1267.jpg",
        "title": "Christian + Lindsay 39"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1268.jpg",
        "full": "/clients/christian-lindsay/IMG_1268.jpg",
        "title": "Christian + Lindsay 40"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1271.jpg",
        "full": "/clients/christian-lindsay/IMG_1271.jpg",
        "title": "Christian + Lindsay 41"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1274.jpg",
        "full": "/clients/christian-lindsay/IMG_1274.jpg",
        "title": "Christian + Lindsay 42"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1275.jpg",
        "full": "/clients/christian-lindsay/IMG_1275.jpg",
        "title": "Christian + Lindsay 43"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1276.jpg",
        "full": "/clients/christian-lindsay/IMG_1276.jpg",
        "title": "Christian + Lindsay 44"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1279.jpg",
        "full": "/clients/christian-lindsay/IMG_1279.jpg",
        "title": "Christian + Lindsay 45"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1281.jpg",
        "full": "/clients/christian-lindsay/IMG_1281.jpg",
        "title": "Christian + Lindsay 46"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1282.jpg",
        "full": "/clients/christian-lindsay/IMG_1282.jpg",
        "title": "Christian + Lindsay 47"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1284.jpg",
        "full": "/clients/christian-lindsay/IMG_1284.jpg",
        "title": "Christian + Lindsay 48"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1286.jpg",
        "full": "/clients/christian-lindsay/IMG_1286.jpg",
        "title": "Christian + Lindsay 49"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1289.jpg",
        "full": "/clients/christian-lindsay/IMG_1289.jpg",
        "title": "Christian + Lindsay 50"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1291.jpg",
        "full": "/clients/christian-lindsay/IMG_1291.jpg",
        "title": "Christian + Lindsay 51"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1294.jpg",
        "full": "/clients/christian-lindsay/IMG_1294.jpg",
        "title": "Christian + Lindsay 52"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1296.jpg",
        "full": "/clients/christian-lindsay/IMG_1296.jpg",
        "title": "Christian + Lindsay 53"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1298.jpg",
        "full": "/clients/christian-lindsay/IMG_1298.jpg",
        "title": "Christian + Lindsay 54"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1301.jpg",
        "full": "/clients/christian-lindsay/IMG_1301.jpg",
        "title": "Christian + Lindsay 55"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1304 (1).jpg",
        "full": "/clients/christian-lindsay/IMG_1304 (1).jpg",
        "title": "Christian + Lindsay 56"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1304.jpg",
        "full": "/clients/christian-lindsay/IMG_1304.jpg",
        "title": "Christian + Lindsay 57"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1305.jpg",
        "full": "/clients/christian-lindsay/IMG_1305.jpg",
        "title": "Christian + Lindsay 58"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1309.jpg",
        "full": "/clients/christian-lindsay/IMG_1309.jpg",
        "title": "Christian + Lindsay 59"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1310.jpg",
        "full": "/clients/christian-lindsay/IMG_1310.jpg",
        "title": "Christian + Lindsay 60"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1312.jpg",
        "full": "/clients/christian-lindsay/IMG_1312.jpg",
        "title": "Christian + Lindsay 61"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1314.jpg",
        "full": "/clients/christian-lindsay/IMG_1314.jpg",
        "title": "Christian + Lindsay 62"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1316.jpg",
        "full": "/clients/christian-lindsay/IMG_1316.jpg",
        "title": "Christian + Lindsay 63"
      },
      {
        "src": "/clients/christian-lindsay/IMG_1319.jpg",
        "full": "/clients/christian-lindsay/IMG_1319.jpg",
        "title": "Christian + Lindsay 64"
      }
    ]
  },
  {
    "id": "malaina",
    "clientName": "Malaina",
    "password": "mduff2027",
    "sessionType": "Senior Portraits",
    "date": "2026-10-14",
    "coverImage": "/clients/malaina/111 (1).jpg",
    "images": [
      {
        "src": "/clients/malaina/111 (1).jpg",
        "full": "/clients/malaina/111 (1).jpg",
        "title": "Malaina 01"
      },
      {
        "src": "/clients/malaina/111 (10).jpg",
        "full": "/clients/malaina/111 (10).jpg",
        "title": "Malaina 02"
      },
      {
        "src": "/clients/malaina/111 (11).jpg",
        "full": "/clients/malaina/111 (11).jpg",
        "title": "Malaina 03"
      },
      {
        "src": "/clients/malaina/111 (11-1).jpg",
        "full": "/clients/malaina/111 (11-1).jpg",
        "title": "Malaina 04"
      },
      {
        "src": "/clients/malaina/111 (12).jpg",
        "full": "/clients/malaina/111 (12).jpg",
        "title": "Malaina 05"
      },
      {
        "src": "/clients/malaina/111 (13).jpg",
        "full": "/clients/malaina/111 (13).jpg",
        "title": "Malaina 06"
      },
      {
        "src": "/clients/malaina/111 (14).jpg",
        "full": "/clients/malaina/111 (14).jpg",
        "title": "Malaina 07"
      },
      {
        "src": "/clients/malaina/111 (15).jpg",
        "full": "/clients/malaina/111 (15).jpg",
        "title": "Malaina 08"
      },
      {
        "src": "/clients/malaina/111 (15-1).jpg",
        "full": "/clients/malaina/111 (15-1).jpg",
        "title": "Malaina 09"
      },
      {
        "src": "/clients/malaina/111 (16).jpg",
        "full": "/clients/malaina/111 (16).jpg",
        "title": "Malaina 10"
      },
      {
        "src": "/clients/malaina/111 (17).jpg",
        "full": "/clients/malaina/111 (17).jpg",
        "title": "Malaina 11"
      },
      {
        "src": "/clients/malaina/111 (18).jpg",
        "full": "/clients/malaina/111 (18).jpg",
        "title": "Malaina 12"
      },
      {
        "src": "/clients/malaina/111 (19).jpg",
        "full": "/clients/malaina/111 (19).jpg",
        "title": "Malaina 13"
      },
      {
        "src": "/clients/malaina/111 (2).jpg",
        "full": "/clients/malaina/111 (2).jpg",
        "title": "Malaina 14"
      },
      {
        "src": "/clients/malaina/111 (20).jpg",
        "full": "/clients/malaina/111 (20).jpg",
        "title": "Malaina 15"
      },
      {
        "src": "/clients/malaina/111 (21).jpg",
        "full": "/clients/malaina/111 (21).jpg",
        "title": "Malaina 16"
      },
      {
        "src": "/clients/malaina/111 (21-1).jpg",
        "full": "/clients/malaina/111 (21-1).jpg",
        "title": "Malaina 17"
      },
      {
        "src": "/clients/malaina/111 (22).jpg",
        "full": "/clients/malaina/111 (22).jpg",
        "title": "Malaina 18"
      },
      {
        "src": "/clients/malaina/111 (22-1).jpg",
        "full": "/clients/malaina/111 (22-1).jpg",
        "title": "Malaina 19"
      },
      {
        "src": "/clients/malaina/111 (24).jpg",
        "full": "/clients/malaina/111 (24).jpg",
        "title": "Malaina 20"
      },
      {
        "src": "/clients/malaina/111 (25).jpg",
        "full": "/clients/malaina/111 (25).jpg",
        "title": "Malaina 21"
      },
      {
        "src": "/clients/malaina/111 (26).jpg",
        "full": "/clients/malaina/111 (26).jpg",
        "title": "Malaina 22"
      },
      {
        "src": "/clients/malaina/111 (26-1).jpg",
        "full": "/clients/malaina/111 (26-1).jpg",
        "title": "Malaina 23"
      },
      {
        "src": "/clients/malaina/111 (27).jpg",
        "full": "/clients/malaina/111 (27).jpg",
        "title": "Malaina 24"
      },
      {
        "src": "/clients/malaina/111 (28).jpg",
        "full": "/clients/malaina/111 (28).jpg",
        "title": "Malaina 25"
      },
      {
        "src": "/clients/malaina/111 (29).jpg",
        "full": "/clients/malaina/111 (29).jpg",
        "title": "Malaina 26"
      },
      {
        "src": "/clients/malaina/111 (3).jpg",
        "full": "/clients/malaina/111 (3).jpg",
        "title": "Malaina 27"
      },
      {
        "src": "/clients/malaina/111 (4).jpg",
        "full": "/clients/malaina/111 (4).jpg",
        "title": "Malaina 28"
      },
      {
        "src": "/clients/malaina/111 (5).jpg",
        "full": "/clients/malaina/111 (5).jpg",
        "title": "Malaina 29"
      },
      {
        "src": "/clients/malaina/111 (5-1).jpg",
        "full": "/clients/malaina/111 (5-1).jpg",
        "title": "Malaina 30"
      },
      {
        "src": "/clients/malaina/111 (6).jpg",
        "full": "/clients/malaina/111 (6).jpg",
        "title": "Malaina 31"
      },
      {
        "src": "/clients/malaina/111 (7).jpg",
        "full": "/clients/malaina/111 (7).jpg",
        "title": "Malaina 32"
      },
      {
        "src": "/clients/malaina/111 (7-1).jpg",
        "full": "/clients/malaina/111 (7-1).jpg",
        "title": "Malaina 33"
      },
      {
        "src": "/clients/malaina/111 (8).jpg",
        "full": "/clients/malaina/111 (8).jpg",
        "title": "Malaina 34"
      },
      {
        "src": "/clients/malaina/111 (8-1).jpg",
        "full": "/clients/malaina/111 (8-1).jpg",
        "title": "Malaina 35"
      },
      {
        "src": "/clients/malaina/111 (9).jpg",
        "full": "/clients/malaina/111 (9).jpg",
        "title": "Malaina 36"
      },
      {
        "src": "/clients/malaina/IMG_1182-5.jpg",
        "full": "/clients/malaina/IMG_1182-5.jpg",
        "title": "Malaina 37"
      }
    ]
  },
  {
    "id": "mclaren",
    "clientName": "McLaren",
    "password": "mclaren26",
    "sessionType": "Couples Session",
    "date": "2026-10-14",
    "coverImage": "/clients/mclaren/IMG_0952.jpg",
    "images": [
      {
        "src": "/clients/mclaren/IMG_0952.jpg",
        "full": "/clients/mclaren/IMG_0952.jpg",
        "title": "McLaren 01"
      },
      {
        "src": "/clients/mclaren/IMG_0954 (1).jpg",
        "full": "/clients/mclaren/IMG_0954 (1).jpg",
        "title": "McLaren 02"
      },
      {
        "src": "/clients/mclaren/IMG_0954.jpg",
        "full": "/clients/mclaren/IMG_0954.jpg",
        "title": "McLaren 03"
      },
      {
        "src": "/clients/mclaren/IMG_0963-1.jpg",
        "full": "/clients/mclaren/IMG_0963-1.jpg",
        "title": "McLaren 04"
      },
      {
        "src": "/clients/mclaren/IMG_0967.jpg",
        "full": "/clients/mclaren/IMG_0967.jpg",
        "title": "McLaren 05"
      },
      {
        "src": "/clients/mclaren/IMG_0971.jpg",
        "full": "/clients/mclaren/IMG_0971.jpg",
        "title": "McLaren 06"
      },
      {
        "src": "/clients/mclaren/IMG_0973-2.jpg",
        "full": "/clients/mclaren/IMG_0973-2.jpg",
        "title": "McLaren 07"
      },
      {
        "src": "/clients/mclaren/IMG_0975 (1).jpg",
        "full": "/clients/mclaren/IMG_0975 (1).jpg",
        "title": "McLaren 08"
      },
      {
        "src": "/clients/mclaren/IMG_0975.jpg",
        "full": "/clients/mclaren/IMG_0975.jpg",
        "title": "McLaren 09"
      },
      {
        "src": "/clients/mclaren/IMG_0979.jpg",
        "full": "/clients/mclaren/IMG_0979.jpg",
        "title": "McLaren 10"
      },
      {
        "src": "/clients/mclaren/IMG_0984.jpg",
        "full": "/clients/mclaren/IMG_0984.jpg",
        "title": "McLaren 11"
      },
      {
        "src": "/clients/mclaren/IMG_0992 (1).jpg",
        "full": "/clients/mclaren/IMG_0992 (1).jpg",
        "title": "McLaren 12"
      },
      {
        "src": "/clients/mclaren/IMG_0992.jpg",
        "full": "/clients/mclaren/IMG_0992.jpg",
        "title": "McLaren 13"
      },
      {
        "src": "/clients/mclaren/IMG_0994.jpg",
        "full": "/clients/mclaren/IMG_0994.jpg",
        "title": "McLaren 14"
      },
      {
        "src": "/clients/mclaren/IMG_1004.jpg",
        "full": "/clients/mclaren/IMG_1004.jpg",
        "title": "McLaren 15"
      },
      {
        "src": "/clients/mclaren/IMG_1007.jpg",
        "full": "/clients/mclaren/IMG_1007.jpg",
        "title": "McLaren 16"
      },
      {
        "src": "/clients/mclaren/IMG_1009.jpg",
        "full": "/clients/mclaren/IMG_1009.jpg",
        "title": "McLaren 17"
      },
      {
        "src": "/clients/mclaren/IMG_1011.jpg",
        "full": "/clients/mclaren/IMG_1011.jpg",
        "title": "McLaren 18"
      },
      {
        "src": "/clients/mclaren/IMG_1013.JPG",
        "full": "/clients/mclaren/IMG_1013.JPG",
        "title": "McLaren 19"
      },
      {
        "src": "/clients/mclaren/IMG_1016 (1).jpg",
        "full": "/clients/mclaren/IMG_1016 (1).jpg",
        "title": "McLaren 20"
      },
      {
        "src": "/clients/mclaren/IMG_1016.jpg",
        "full": "/clients/mclaren/IMG_1016.jpg",
        "title": "McLaren 21"
      },
      {
        "src": "/clients/mclaren/IMG_1018.jpg",
        "full": "/clients/mclaren/IMG_1018.jpg",
        "title": "McLaren 22"
      },
      {
        "src": "/clients/mclaren/IMG_1021.jpg",
        "full": "/clients/mclaren/IMG_1021.jpg",
        "title": "McLaren 23"
      },
      {
        "src": "/clients/mclaren/IMG_1022.jpg",
        "full": "/clients/mclaren/IMG_1022.jpg",
        "title": "McLaren 24"
      },
      {
        "src": "/clients/mclaren/IMG_1025.JPG",
        "full": "/clients/mclaren/IMG_1025.JPG",
        "title": "McLaren 25"
      },
      {
        "src": "/clients/mclaren/IMG_1028.jpg",
        "full": "/clients/mclaren/IMG_1028.jpg",
        "title": "McLaren 26"
      },
      {
        "src": "/clients/mclaren/IMG_1029.jpg",
        "full": "/clients/mclaren/IMG_1029.jpg",
        "title": "McLaren 27"
      },
      {
        "src": "/clients/mclaren/IMG_1030.JPG",
        "full": "/clients/mclaren/IMG_1030.JPG",
        "title": "McLaren 28"
      },
      {
        "src": "/clients/mclaren/IMG_1034-3.jpg",
        "full": "/clients/mclaren/IMG_1034-3.jpg",
        "title": "McLaren 29"
      }
    ]
  },
  {
    "id": "k-c",
    "clientName": "K & C",
    "password": "babyD26",
    "sessionType": "Maternity",
    "date": "2026-10-25",
    "coverImage": "/clients/k-c/IMG_1426.jpg",
    "images": [
      {
        "src": "/clients/k-c/IMG_1426.jpg",
        "full": "/clients/k-c/IMG_1426.jpg",
        "title": "K & C 01"
      },
      {
        "src": "/clients/k-c/IMG_1430.jpg",
        "full": "/clients/k-c/IMG_1430.jpg",
        "title": "K & C 02"
      },
      {
        "src": "/clients/k-c/IMG_1431(1).jpg",
        "full": "/clients/k-c/IMG_1431(1).jpg",
        "title": "K & C 03"
      },
      {
        "src": "/clients/k-c/IMG_1431.jpg",
        "full": "/clients/k-c/IMG_1431.jpg",
        "title": "K & C 04"
      },
      {
        "src": "/clients/k-c/IMG_1432.jpg",
        "full": "/clients/k-c/IMG_1432.jpg",
        "title": "K & C 05"
      },
      {
        "src": "/clients/k-c/IMG_1435.jpg",
        "full": "/clients/k-c/IMG_1435.jpg",
        "title": "K & C 06"
      },
      {
        "src": "/clients/k-c/IMG_1437.jpg",
        "full": "/clients/k-c/IMG_1437.jpg",
        "title": "K & C 07"
      },
      {
        "src": "/clients/k-c/IMG_1438.JPG",
        "full": "/clients/k-c/IMG_1438.JPG",
        "title": "K & C 08"
      },
      {
        "src": "/clients/k-c/IMG_1440.JPG",
        "full": "/clients/k-c/IMG_1440.JPG",
        "title": "K & C 09"
      },
      {
        "src": "/clients/k-c/IMG_1442.jpg",
        "full": "/clients/k-c/IMG_1442.jpg",
        "title": "K & C 10"
      },
      {
        "src": "/clients/k-c/IMG_1446.jpg",
        "full": "/clients/k-c/IMG_1446.jpg",
        "title": "K & C 11"
      },
      {
        "src": "/clients/k-c/IMG_1448(1).jpg",
        "full": "/clients/k-c/IMG_1448(1).jpg",
        "title": "K & C 12"
      },
      {
        "src": "/clients/k-c/IMG_1448.jpg",
        "full": "/clients/k-c/IMG_1448.jpg",
        "title": "K & C 13"
      },
      {
        "src": "/clients/k-c/IMG_1452.jpg",
        "full": "/clients/k-c/IMG_1452.jpg",
        "title": "K & C 14"
      },
      {
        "src": "/clients/k-c/IMG_1462.jpg",
        "full": "/clients/k-c/IMG_1462.jpg",
        "title": "K & C 15"
      },
      {
        "src": "/clients/k-c/IMG_1465.jpg",
        "full": "/clients/k-c/IMG_1465.jpg",
        "title": "K & C 16"
      },
      {
        "src": "/clients/k-c/IMG_1467.jpg",
        "full": "/clients/k-c/IMG_1467.jpg",
        "title": "K & C 17"
      },
      {
        "src": "/clients/k-c/IMG_1472.jpg",
        "full": "/clients/k-c/IMG_1472.jpg",
        "title": "K & C 18"
      },
      {
        "src": "/clients/k-c/IMG_1475.jpg",
        "full": "/clients/k-c/IMG_1475.jpg",
        "title": "K & C 19"
      },
      {
        "src": "/clients/k-c/IMG_1477.jpg",
        "full": "/clients/k-c/IMG_1477.jpg",
        "title": "K & C 20"
      },
      {
        "src": "/clients/k-c/IMG_1481(1).jpg",
        "full": "/clients/k-c/IMG_1481(1).jpg",
        "title": "K & C 21"
      },
      {
        "src": "/clients/k-c/IMG_1481.jpg",
        "full": "/clients/k-c/IMG_1481.jpg",
        "title": "K & C 22"
      },
      {
        "src": "/clients/k-c/IMG_1485.jpg",
        "full": "/clients/k-c/IMG_1485.jpg",
        "title": "K & C 23"
      },
      {
        "src": "/clients/k-c/IMG_1488.jpg",
        "full": "/clients/k-c/IMG_1488.jpg",
        "title": "K & C 24"
      },
      {
        "src": "/clients/k-c/IMG_1491.jpg",
        "full": "/clients/k-c/IMG_1491.jpg",
        "title": "K & C 25"
      },
      {
        "src": "/clients/k-c/IMG_1496.jpg",
        "full": "/clients/k-c/IMG_1496.jpg",
        "title": "K & C 26"
      },
      {
        "src": "/clients/k-c/IMG_1498.jpg",
        "full": "/clients/k-c/IMG_1498.jpg",
        "title": "K & C 27"
      },
      {
        "src": "/clients/k-c/IMG_1503.jpg",
        "full": "/clients/k-c/IMG_1503.jpg",
        "title": "K & C 28"
      }
    ]
  },
  {
    "id": "brady-a",
    "clientName": "Brady A",
    "password": "brady2027",
    "sessionType": "Senior Portraits",
    "date": "2026-10-30",
    "coverImage": "/clients/brady-a/IMG_9462 (3).jpg",
    "images": [
      {
        "src": "/clients/brady-a/IMG_9462 (3).jpg",
        "full": "/clients/brady-a/IMG_9462 (3).jpg",
        "title": "Brady A 01"
      },
      {
        "src": "/clients/brady-a/IMG_9462.jpg",
        "full": "/clients/brady-a/IMG_9462.jpg",
        "title": "Brady A 02"
      },
      {
        "src": "/clients/brady-a/IMG_9467.jpg",
        "full": "/clients/brady-a/IMG_9467.jpg",
        "title": "Brady A 03"
      },
      {
        "src": "/clients/brady-a/IMG_9470.jpg",
        "full": "/clients/brady-a/IMG_9470.jpg",
        "title": "Brady A 04"
      },
      {
        "src": "/clients/brady-a/IMG_9474.jpg",
        "full": "/clients/brady-a/IMG_9474.jpg",
        "title": "Brady A 05"
      },
      {
        "src": "/clients/brady-a/IMG_9476 (2).jpg",
        "full": "/clients/brady-a/IMG_9476 (2).jpg",
        "title": "Brady A 06"
      },
      {
        "src": "/clients/brady-a/IMG_9476.jpg",
        "full": "/clients/brady-a/IMG_9476.jpg",
        "title": "Brady A 07"
      },
      {
        "src": "/clients/brady-a/IMG_9477.jpg",
        "full": "/clients/brady-a/IMG_9477.jpg",
        "title": "Brady A 08"
      },
      {
        "src": "/clients/brady-a/IMG_9482.jpg",
        "full": "/clients/brady-a/IMG_9482.jpg",
        "title": "Brady A 09"
      },
      {
        "src": "/clients/brady-a/IMG_9485.jpg",
        "full": "/clients/brady-a/IMG_9485.jpg",
        "title": "Brady A 10"
      },
      {
        "src": "/clients/brady-a/IMG_9491.jpg",
        "full": "/clients/brady-a/IMG_9491.jpg",
        "title": "Brady A 11"
      },
      {
        "src": "/clients/brady-a/IMG_9498.jpg",
        "full": "/clients/brady-a/IMG_9498.jpg",
        "title": "Brady A 12"
      },
      {
        "src": "/clients/brady-a/IMG_9506.jpg",
        "full": "/clients/brady-a/IMG_9506.jpg",
        "title": "Brady A 13"
      },
      {
        "src": "/clients/brady-a/IMG_9508.jpg",
        "full": "/clients/brady-a/IMG_9508.jpg",
        "title": "Brady A 14"
      },
      {
        "src": "/clients/brady-a/IMG_9515.jpg",
        "full": "/clients/brady-a/IMG_9515.jpg",
        "title": "Brady A 15"
      },
      {
        "src": "/clients/brady-a/IMG_9516.jpg",
        "full": "/clients/brady-a/IMG_9516.jpg",
        "title": "Brady A 16"
      },
      {
        "src": "/clients/brady-a/IMG_9518.jpg",
        "full": "/clients/brady-a/IMG_9518.jpg",
        "title": "Brady A 17"
      },
      {
        "src": "/clients/brady-a/IMG_9523 (3).jpg",
        "full": "/clients/brady-a/IMG_9523 (3).jpg",
        "title": "Brady A 18"
      },
      {
        "src": "/clients/brady-a/IMG_9523.jpg",
        "full": "/clients/brady-a/IMG_9523.jpg",
        "title": "Brady A 19"
      },
      {
        "src": "/clients/brady-a/IMG_9530.jpg",
        "full": "/clients/brady-a/IMG_9530.jpg",
        "title": "Brady A 20"
      },
      {
        "src": "/clients/brady-a/IMG_9534.jpg",
        "full": "/clients/brady-a/IMG_9534.jpg",
        "title": "Brady A 21"
      },
      {
        "src": "/clients/brady-a/IMG_9536.jpg",
        "full": "/clients/brady-a/IMG_9536.jpg",
        "title": "Brady A 22"
      },
      {
        "src": "/clients/brady-a/IMG_9540.jpg",
        "full": "/clients/brady-a/IMG_9540.jpg",
        "title": "Brady A 23"
      },
      {
        "src": "/clients/brady-a/IMG_9547 (2).jpg",
        "full": "/clients/brady-a/IMG_9547 (2).jpg",
        "title": "Brady A 24"
      },
      {
        "src": "/clients/brady-a/IMG_9547.jpg",
        "full": "/clients/brady-a/IMG_9547.jpg",
        "title": "Brady A 25"
      },
      {
        "src": "/clients/brady-a/IMG_9548.jpg",
        "full": "/clients/brady-a/IMG_9548.jpg",
        "title": "Brady A 26"
      }
    ]
  },
  {
    "id": "nevaeh",
    "clientName": "Nevaeh",
    "password": "nev2027",
    "sessionType": "Senior Portraits",
    "date": "2026-11-02",
    "coverImage": "/clients/nevaeh/BucklandNeveah.jpeg.jpg",
    "images": [
      {
        "src": "/clients/nevaeh/BucklandNeveah.jpeg.jpg",
        "full": "/clients/nevaeh/BucklandNeveah.jpeg.jpg",
        "title": "Nevaeh 01"
      },
      {
        "src": "/clients/nevaeh/IMG_9758 (1).jpg",
        "full": "/clients/nevaeh/IMG_9758 (1).jpg",
        "title": "Nevaeh 02"
      },
      {
        "src": "/clients/nevaeh/IMG_9758.jpg",
        "full": "/clients/nevaeh/IMG_9758.jpg",
        "title": "Nevaeh 03"
      },
      {
        "src": "/clients/nevaeh/IMG_9762.jpg",
        "full": "/clients/nevaeh/IMG_9762.jpg",
        "title": "Nevaeh 04"
      },
      {
        "src": "/clients/nevaeh/IMG_9764.jpg",
        "full": "/clients/nevaeh/IMG_9764.jpg",
        "title": "Nevaeh 05"
      },
      {
        "src": "/clients/nevaeh/IMG_9767.jpg",
        "full": "/clients/nevaeh/IMG_9767.jpg",
        "title": "Nevaeh 06"
      },
      {
        "src": "/clients/nevaeh/IMG_9770.jpg",
        "full": "/clients/nevaeh/IMG_9770.jpg",
        "title": "Nevaeh 07"
      },
      {
        "src": "/clients/nevaeh/IMG_9774.jpg",
        "full": "/clients/nevaeh/IMG_9774.jpg",
        "title": "Nevaeh 08"
      },
      {
        "src": "/clients/nevaeh/IMG_9779.jpg",
        "full": "/clients/nevaeh/IMG_9779.jpg",
        "title": "Nevaeh 09"
      },
      {
        "src": "/clients/nevaeh/IMG_9791.jpg",
        "full": "/clients/nevaeh/IMG_9791.jpg",
        "title": "Nevaeh 10"
      },
      {
        "src": "/clients/nevaeh/IMG_9793.jpg",
        "full": "/clients/nevaeh/IMG_9793.jpg",
        "title": "Nevaeh 11"
      },
      {
        "src": "/clients/nevaeh/IMG_9813.jpg",
        "full": "/clients/nevaeh/IMG_9813.jpg",
        "title": "Nevaeh 12"
      },
      {
        "src": "/clients/nevaeh/IMG_9817 (1).jpg",
        "full": "/clients/nevaeh/IMG_9817 (1).jpg",
        "title": "Nevaeh 13"
      },
      {
        "src": "/clients/nevaeh/IMG_9817.jpg",
        "full": "/clients/nevaeh/IMG_9817.jpg",
        "title": "Nevaeh 14"
      },
      {
        "src": "/clients/nevaeh/IMG_9818.jpg",
        "full": "/clients/nevaeh/IMG_9818.jpg",
        "title": "Nevaeh 15"
      },
      {
        "src": "/clients/nevaeh/IMG_9830.jpg",
        "full": "/clients/nevaeh/IMG_9830.jpg",
        "title": "Nevaeh 16"
      },
      {
        "src": "/clients/nevaeh/IMG_9832.jpg",
        "full": "/clients/nevaeh/IMG_9832.jpg",
        "title": "Nevaeh 17"
      },
      {
        "src": "/clients/nevaeh/IMG_9842.jpg",
        "full": "/clients/nevaeh/IMG_9842.jpg",
        "title": "Nevaeh 18"
      },
      {
        "src": "/clients/nevaeh/IMG_9847 (1).jpg",
        "full": "/clients/nevaeh/IMG_9847 (1).jpg",
        "title": "Nevaeh 19"
      },
      {
        "src": "/clients/nevaeh/IMG_9847.jpg",
        "full": "/clients/nevaeh/IMG_9847.jpg",
        "title": "Nevaeh 20"
      },
      {
        "src": "/clients/nevaeh/IMG_9851.jpg",
        "full": "/clients/nevaeh/IMG_9851.jpg",
        "title": "Nevaeh 21"
      },
      {
        "src": "/clients/nevaeh/IMG_9856.jpg",
        "full": "/clients/nevaeh/IMG_9856.jpg",
        "title": "Nevaeh 22"
      },
      {
        "src": "/clients/nevaeh/IMG_9859.jpg",
        "full": "/clients/nevaeh/IMG_9859.jpg",
        "title": "Nevaeh 23"
      },
      {
        "src": "/clients/nevaeh/IMG_9864.jpg",
        "full": "/clients/nevaeh/IMG_9864.jpg",
        "title": "Nevaeh 24"
      },
      {
        "src": "/clients/nevaeh/IMG_9872.jpg",
        "full": "/clients/nevaeh/IMG_9872.jpg",
        "title": "Nevaeh 25"
      },
      {
        "src": "/clients/nevaeh/IMG_9896 (1).jpg",
        "full": "/clients/nevaeh/IMG_9896 (1).jpg",
        "title": "Nevaeh 26"
      },
      {
        "src": "/clients/nevaeh/IMG_9896.jpg",
        "full": "/clients/nevaeh/IMG_9896.jpg",
        "title": "Nevaeh 27"
      },
      {
        "src": "/clients/nevaeh/IMG_9901.jpg",
        "full": "/clients/nevaeh/IMG_9901.jpg",
        "title": "Nevaeh 28"
      },
      {
        "src": "/clients/nevaeh/IMG_9909 (1).jpg",
        "full": "/clients/nevaeh/IMG_9909 (1).jpg",
        "title": "Nevaeh 29"
      },
      {
        "src": "/clients/nevaeh/IMG_9909.jpg",
        "full": "/clients/nevaeh/IMG_9909.jpg",
        "title": "Nevaeh 30"
      },
      {
        "src": "/clients/nevaeh/IMG_9919.jpg",
        "full": "/clients/nevaeh/IMG_9919.jpg",
        "title": "Nevaeh 31"
      },
      {
        "src": "/clients/nevaeh/IMG_9922.jpg",
        "full": "/clients/nevaeh/IMG_9922.jpg",
        "title": "Nevaeh 32"
      },
      {
        "src": "/clients/nevaeh/IMG_9923.jpg",
        "full": "/clients/nevaeh/IMG_9923.jpg",
        "title": "Nevaeh 33"
      },
      {
        "src": "/clients/nevaeh/IMG_9938.jpg",
        "full": "/clients/nevaeh/IMG_9938.jpg",
        "title": "Nevaeh 34"
      },
      {
        "src": "/clients/nevaeh/IMG_9945.jpg",
        "full": "/clients/nevaeh/IMG_9945.jpg",
        "title": "Nevaeh 35"
      },
      {
        "src": "/clients/nevaeh/IMG_9948.jpg",
        "full": "/clients/nevaeh/IMG_9948.jpg",
        "title": "Nevaeh 36"
      },
      {
        "src": "/clients/nevaeh/IMG_9953.jpg",
        "full": "/clients/nevaeh/IMG_9953.jpg",
        "title": "Nevaeh 37"
      },
      {
        "src": "/clients/nevaeh/IMG_9955.jpg",
        "full": "/clients/nevaeh/IMG_9955.jpg",
        "title": "Nevaeh 38"
      }
    ]
  },
  {
    "id": "matthew",
    "clientName": "Matthew",
    "password": "matthew27",
    "sessionType": "Senior Portraits",
    "date": "2026-11-05",
    "coverImage": "/clients/matthew/IMG_1595.jpg",
    "images": [
      {
        "src": "/clients/matthew/IMG_1595.jpg",
        "full": "/clients/matthew/IMG_1595.jpg",
        "title": "Matthew 01"
      },
      {
        "src": "/clients/matthew/IMG_1597.jpg",
        "full": "/clients/matthew/IMG_1597.jpg",
        "title": "Matthew 02"
      },
      {
        "src": "/clients/matthew/IMG_1600.jpg",
        "full": "/clients/matthew/IMG_1600.jpg",
        "title": "Matthew 03"
      },
      {
        "src": "/clients/matthew/IMG_1605.jpg",
        "full": "/clients/matthew/IMG_1605.jpg",
        "title": "Matthew 04"
      },
      {
        "src": "/clients/matthew/IMG_1610.jpg",
        "full": "/clients/matthew/IMG_1610.jpg",
        "title": "Matthew 05"
      },
      {
        "src": "/clients/matthew/IMG_1619.jpg",
        "full": "/clients/matthew/IMG_1619.jpg",
        "title": "Matthew 06"
      },
      {
        "src": "/clients/matthew/IMG_1621.jpg",
        "full": "/clients/matthew/IMG_1621.jpg",
        "title": "Matthew 07"
      },
      {
        "src": "/clients/matthew/IMG_1627.jpg",
        "full": "/clients/matthew/IMG_1627.jpg",
        "title": "Matthew 08"
      },
      {
        "src": "/clients/matthew/IMG_1628 (2).jpg",
        "full": "/clients/matthew/IMG_1628 (2).jpg",
        "title": "Matthew 09"
      },
      {
        "src": "/clients/matthew/IMG_1628.jpg",
        "full": "/clients/matthew/IMG_1628.jpg",
        "title": "Matthew 10"
      },
      {
        "src": "/clients/matthew/IMG_1629.jpg",
        "full": "/clients/matthew/IMG_1629.jpg",
        "title": "Matthew 11"
      },
      {
        "src": "/clients/matthew/IMG_1637.jpg",
        "full": "/clients/matthew/IMG_1637.jpg",
        "title": "Matthew 12"
      },
      {
        "src": "/clients/matthew/IMG_1643.jpg",
        "full": "/clients/matthew/IMG_1643.jpg",
        "title": "Matthew 13"
      },
      {
        "src": "/clients/matthew/IMG_1646.jpg",
        "full": "/clients/matthew/IMG_1646.jpg",
        "title": "Matthew 14"
      },
      {
        "src": "/clients/matthew/IMG_1649 (1).jpg",
        "full": "/clients/matthew/IMG_1649 (1).jpg",
        "title": "Matthew 15"
      },
      {
        "src": "/clients/matthew/IMG_1649.jpg",
        "full": "/clients/matthew/IMG_1649.jpg",
        "title": "Matthew 16"
      },
      {
        "src": "/clients/matthew/IMG_1650.jpg",
        "full": "/clients/matthew/IMG_1650.jpg",
        "title": "Matthew 17"
      },
      {
        "src": "/clients/matthew/IMG_1651.jpg",
        "full": "/clients/matthew/IMG_1651.jpg",
        "title": "Matthew 18"
      },
      {
        "src": "/clients/matthew/IMG_1655.jpg",
        "full": "/clients/matthew/IMG_1655.jpg",
        "title": "Matthew 19"
      },
      {
        "src": "/clients/matthew/IMG_1662.jpg",
        "full": "/clients/matthew/IMG_1662.jpg",
        "title": "Matthew 20"
      }
    ]
  },
  {
    "id": "tyson",
    "clientName": "Tyson",
    "password": "tys2027",
    "sessionType": "Senior Portraits",
    "date": "2026-11-07",
    "coverImage": "/clients/tyson/IMG_0002.jpg",
    "images": [
      {
        "src": "/clients/tyson/IMG_0002.jpg",
        "full": "/clients/tyson/IMG_0002.jpg",
        "title": "Tyson 01"
      },
      {
        "src": "/clients/tyson/IMG_0004.jpg",
        "full": "/clients/tyson/IMG_0004.jpg",
        "title": "Tyson 02"
      },
      {
        "src": "/clients/tyson/IMG_0009.jpg",
        "full": "/clients/tyson/IMG_0009.jpg",
        "title": "Tyson 03"
      },
      {
        "src": "/clients/tyson/IMG_0011.jpg",
        "full": "/clients/tyson/IMG_0011.jpg",
        "title": "Tyson 04"
      },
      {
        "src": "/clients/tyson/IMG_0014.jpg",
        "full": "/clients/tyson/IMG_0014.jpg",
        "title": "Tyson 05"
      },
      {
        "src": "/clients/tyson/IMG_0018.jpg",
        "full": "/clients/tyson/IMG_0018.jpg",
        "title": "Tyson 06"
      },
      {
        "src": "/clients/tyson/IMG_0023.jpg",
        "full": "/clients/tyson/IMG_0023.jpg",
        "title": "Tyson 07"
      },
      {
        "src": "/clients/tyson/IMG_0026.jpg",
        "full": "/clients/tyson/IMG_0026.jpg",
        "title": "Tyson 08"
      },
      {
        "src": "/clients/tyson/IMG_0031.jpg",
        "full": "/clients/tyson/IMG_0031.jpg",
        "title": "Tyson 09"
      },
      {
        "src": "/clients/tyson/IMG_0033.jpg",
        "full": "/clients/tyson/IMG_0033.jpg",
        "title": "Tyson 10"
      },
      {
        "src": "/clients/tyson/IMG_0036.jpg",
        "full": "/clients/tyson/IMG_0036.jpg",
        "title": "Tyson 11"
      },
      {
        "src": "/clients/tyson/IMG_0038.jpg",
        "full": "/clients/tyson/IMG_0038.jpg",
        "title": "Tyson 12"
      },
      {
        "src": "/clients/tyson/IMG_0052.jpg",
        "full": "/clients/tyson/IMG_0052.jpg",
        "title": "Tyson 13"
      },
      {
        "src": "/clients/tyson/IMG_0063.jpg",
        "full": "/clients/tyson/IMG_0063.jpg",
        "title": "Tyson 14"
      },
      {
        "src": "/clients/tyson/IMG_0066.jpg",
        "full": "/clients/tyson/IMG_0066.jpg",
        "title": "Tyson 15"
      },
      {
        "src": "/clients/tyson/IMG_0069.jpg",
        "full": "/clients/tyson/IMG_0069.jpg",
        "title": "Tyson 16"
      },
      {
        "src": "/clients/tyson/IMG_0076.jpg",
        "full": "/clients/tyson/IMG_0076.jpg",
        "title": "Tyson 17"
      },
      {
        "src": "/clients/tyson/IMG_0081 (1).jpg",
        "full": "/clients/tyson/IMG_0081 (1).jpg",
        "title": "Tyson 18"
      },
      {
        "src": "/clients/tyson/IMG_0081.jpg",
        "full": "/clients/tyson/IMG_0081.jpg",
        "title": "Tyson 19"
      },
      {
        "src": "/clients/tyson/IMG_0092 (1).jpg",
        "full": "/clients/tyson/IMG_0092 (1).jpg",
        "title": "Tyson 20"
      },
      {
        "src": "/clients/tyson/IMG_0092.jpg",
        "full": "/clients/tyson/IMG_0092.jpg",
        "title": "Tyson 21"
      },
      {
        "src": "/clients/tyson/IMG_0097.jpg",
        "full": "/clients/tyson/IMG_0097.jpg",
        "title": "Tyson 22"
      },
      {
        "src": "/clients/tyson/IMG_9973.jpg",
        "full": "/clients/tyson/IMG_9973.jpg",
        "title": "Tyson 23"
      },
      {
        "src": "/clients/tyson/IMG_9978.jpg",
        "full": "/clients/tyson/IMG_9978.jpg",
        "title": "Tyson 24"
      },
      {
        "src": "/clients/tyson/IMG_9982.jpg",
        "full": "/clients/tyson/IMG_9982.jpg",
        "title": "Tyson 25"
      },
      {
        "src": "/clients/tyson/IMG_9987.jpg",
        "full": "/clients/tyson/IMG_9987.jpg",
        "title": "Tyson 26"
      },
      {
        "src": "/clients/tyson/IMG_9992.jpg",
        "full": "/clients/tyson/IMG_9992.jpg",
        "title": "Tyson 27"
      },
      {
        "src": "/clients/tyson/IMG_9993.jpg",
        "full": "/clients/tyson/IMG_9993.jpg",
        "title": "Tyson 28"
      },
      {
        "src": "/clients/tyson/IMG_9996 (1).jpg",
        "full": "/clients/tyson/IMG_9996 (1).jpg",
        "title": "Tyson 29"
      },
      {
        "src": "/clients/tyson/IMG_9996.jpg",
        "full": "/clients/tyson/IMG_9996.jpg",
        "title": "Tyson 30"
      },
      {
        "src": "/clients/tyson/PurcellTyson.jpeg.jpg",
        "full": "/clients/tyson/PurcellTyson.jpeg.jpg",
        "title": "Tyson 31"
      }
    ]
  },
  {
    "id": "wilkins",
    "clientName": "Wilkins",
    "password": "wilk26",
    "sessionType": "Family Session",
    "date": "2026-11-15",
    "coverImage": "/clients/wilkins/IMG_0115.jpg",
    "images": [
      {
        "src": "/clients/wilkins/IMG_0115.jpg",
        "full": "/clients/wilkins/IMG_0115.jpg",
        "title": "Wilkins 01"
      },
      {
        "src": "/clients/wilkins/IMG_0118.jpg",
        "full": "/clients/wilkins/IMG_0118.jpg",
        "title": "Wilkins 02"
      },
      {
        "src": "/clients/wilkins/IMG_0120.jpg",
        "full": "/clients/wilkins/IMG_0120.jpg",
        "title": "Wilkins 03"
      },
      {
        "src": "/clients/wilkins/IMG_0124.jpg",
        "full": "/clients/wilkins/IMG_0124.jpg",
        "title": "Wilkins 04"
      },
      {
        "src": "/clients/wilkins/IMG_0128.jpg",
        "full": "/clients/wilkins/IMG_0128.jpg",
        "title": "Wilkins 05"
      },
      {
        "src": "/clients/wilkins/IMG_0129.jpg",
        "full": "/clients/wilkins/IMG_0129.jpg",
        "title": "Wilkins 06"
      },
      {
        "src": "/clients/wilkins/IMG_0133.jpg",
        "full": "/clients/wilkins/IMG_0133.jpg",
        "title": "Wilkins 07"
      },
      {
        "src": "/clients/wilkins/IMG_0134.jpg",
        "full": "/clients/wilkins/IMG_0134.jpg",
        "title": "Wilkins 08"
      },
      {
        "src": "/clients/wilkins/IMG_0137.jpg",
        "full": "/clients/wilkins/IMG_0137.jpg",
        "title": "Wilkins 09"
      },
      {
        "src": "/clients/wilkins/IMG_0138.jpg",
        "full": "/clients/wilkins/IMG_0138.jpg",
        "title": "Wilkins 10"
      },
      {
        "src": "/clients/wilkins/IMG_0140.jpg",
        "full": "/clients/wilkins/IMG_0140.jpg",
        "title": "Wilkins 11"
      },
      {
        "src": "/clients/wilkins/IMG_0142.jpg",
        "full": "/clients/wilkins/IMG_0142.jpg",
        "title": "Wilkins 12"
      },
      {
        "src": "/clients/wilkins/IMG_0147.jpg",
        "full": "/clients/wilkins/IMG_0147.jpg",
        "title": "Wilkins 13"
      },
      {
        "src": "/clients/wilkins/IMG_0152.jpg",
        "full": "/clients/wilkins/IMG_0152.jpg",
        "title": "Wilkins 14"
      },
      {
        "src": "/clients/wilkins/IMG_0154.jpg",
        "full": "/clients/wilkins/IMG_0154.jpg",
        "title": "Wilkins 15"
      },
      {
        "src": "/clients/wilkins/IMG_0156.jpg",
        "full": "/clients/wilkins/IMG_0156.jpg",
        "title": "Wilkins 16"
      },
      {
        "src": "/clients/wilkins/IMG_0158.jpg",
        "full": "/clients/wilkins/IMG_0158.jpg",
        "title": "Wilkins 17"
      },
      {
        "src": "/clients/wilkins/IMG_0164.jpg",
        "full": "/clients/wilkins/IMG_0164.jpg",
        "title": "Wilkins 18"
      },
      {
        "src": "/clients/wilkins/IMG_0169.jpg",
        "full": "/clients/wilkins/IMG_0169.jpg",
        "title": "Wilkins 19"
      },
      {
        "src": "/clients/wilkins/IMG_0174.jpg",
        "full": "/clients/wilkins/IMG_0174.jpg",
        "title": "Wilkins 20"
      }
    ]
  },
  {
    "id": "wade",
    "clientName": "Wade",
    "password": "wadefam26",
    "sessionType": "Family Session",
    "date": "2026-12-06",
    "coverImage": "/clients/wade/untitled (1 of 35).jpg",
    "images": [
      {
        "src": "/clients/wade/untitled (1 of 35).jpg",
        "full": "/clients/wade/untitled (1 of 35).jpg",
        "title": "Wade 01"
      },
      {
        "src": "/clients/wade/untitled (1 of 8).jpg",
        "full": "/clients/wade/untitled (1 of 8).jpg",
        "title": "Wade 02"
      },
      {
        "src": "/clients/wade/untitled (11 of 35).jpg",
        "full": "/clients/wade/untitled (11 of 35).jpg",
        "title": "Wade 03"
      },
      {
        "src": "/clients/wade/untitled (12 of 35).jpg",
        "full": "/clients/wade/untitled (12 of 35).jpg",
        "title": "Wade 04"
      },
      {
        "src": "/clients/wade/untitled (16 of 35).jpg",
        "full": "/clients/wade/untitled (16 of 35).jpg",
        "title": "Wade 05"
      },
      {
        "src": "/clients/wade/untitled (17 of 35).jpg",
        "full": "/clients/wade/untitled (17 of 35).jpg",
        "title": "Wade 06"
      },
      {
        "src": "/clients/wade/untitled (18 of 35).jpg",
        "full": "/clients/wade/untitled (18 of 35).jpg",
        "title": "Wade 07"
      },
      {
        "src": "/clients/wade/untitled (19 of 35).jpg",
        "full": "/clients/wade/untitled (19 of 35).jpg",
        "title": "Wade 08"
      },
      {
        "src": "/clients/wade/untitled (2 of 8).jpg",
        "full": "/clients/wade/untitled (2 of 8).jpg",
        "title": "Wade 09"
      },
      {
        "src": "/clients/wade/untitled (22 of 35).jpg",
        "full": "/clients/wade/untitled (22 of 35).jpg",
        "title": "Wade 10"
      },
      {
        "src": "/clients/wade/untitled (24 of 35).jpg",
        "full": "/clients/wade/untitled (24 of 35).jpg",
        "title": "Wade 11"
      },
      {
        "src": "/clients/wade/untitled (28 of 35).jpg",
        "full": "/clients/wade/untitled (28 of 35).jpg",
        "title": "Wade 12"
      },
      {
        "src": "/clients/wade/untitled (29 of 35).jpg",
        "full": "/clients/wade/untitled (29 of 35).jpg",
        "title": "Wade 13"
      },
      {
        "src": "/clients/wade/untitled (3 of 35).jpg",
        "full": "/clients/wade/untitled (3 of 35).jpg",
        "title": "Wade 14"
      },
      {
        "src": "/clients/wade/untitled (3 of 8).jpg",
        "full": "/clients/wade/untitled (3 of 8).jpg",
        "title": "Wade 15"
      },
      {
        "src": "/clients/wade/untitled (31 of 35).jpg",
        "full": "/clients/wade/untitled (31 of 35).jpg",
        "title": "Wade 16"
      },
      {
        "src": "/clients/wade/untitled (4 of 8).jpg",
        "full": "/clients/wade/untitled (4 of 8).jpg",
        "title": "Wade 17"
      },
      {
        "src": "/clients/wade/untitled (5 of 35).jpg",
        "full": "/clients/wade/untitled (5 of 35).jpg",
        "title": "Wade 18"
      },
      {
        "src": "/clients/wade/untitled (5 of 8).jpg",
        "full": "/clients/wade/untitled (5 of 8).jpg",
        "title": "Wade 19"
      },
      {
        "src": "/clients/wade/untitled (6 of 35).jpg",
        "full": "/clients/wade/untitled (6 of 35).jpg",
        "title": "Wade 20"
      },
      {
        "src": "/clients/wade/untitled (6 of 8).jpg",
        "full": "/clients/wade/untitled (6 of 8).jpg",
        "title": "Wade 21"
      },
      {
        "src": "/clients/wade/untitled (7 of 8).jpg",
        "full": "/clients/wade/untitled (7 of 8).jpg",
        "title": "Wade 22"
      },
      {
        "src": "/clients/wade/untitled (8 of 8).jpg",
        "full": "/clients/wade/untitled (8 of 8).jpg",
        "title": "Wade 23"
      },
      {
        "src": "/clients/wade/untitled (9 of 35).jpg",
        "full": "/clients/wade/untitled (9 of 35).jpg",
        "title": "Wade 24"
      }
    ]
  },
  {
    "id": "polk",
    "clientName": "Polk",
    "password": "alizpolk",
    "sessionType": "Wedding",
    "date": "2026-12-18",
    "coverImage": "/clients/polk/IMG_0394.jpg",
    "images": [
      {
        "src": "/clients/polk/IMG_0394.jpg",
        "full": "/clients/polk/IMG_0394.jpg",
        "title": "Polk 01"
      },
      {
        "src": "/clients/polk/IMG_0395.jpg",
        "full": "/clients/polk/IMG_0395.jpg",
        "title": "Polk 02"
      },
      {
        "src": "/clients/polk/IMG_0399.jpg",
        "full": "/clients/polk/IMG_0399.jpg",
        "title": "Polk 03"
      },
      {
        "src": "/clients/polk/IMG_0401.jpg",
        "full": "/clients/polk/IMG_0401.jpg",
        "title": "Polk 04"
      },
      {
        "src": "/clients/polk/IMG_0403.jpg",
        "full": "/clients/polk/IMG_0403.jpg",
        "title": "Polk 05"
      },
      {
        "src": "/clients/polk/IMG_0406.jpg",
        "full": "/clients/polk/IMG_0406.jpg",
        "title": "Polk 06"
      },
      {
        "src": "/clients/polk/IMG_0409.jpg",
        "full": "/clients/polk/IMG_0409.jpg",
        "title": "Polk 07"
      },
      {
        "src": "/clients/polk/IMG_0412.jpg",
        "full": "/clients/polk/IMG_0412.jpg",
        "title": "Polk 08"
      },
      {
        "src": "/clients/polk/IMG_0415.jpg",
        "full": "/clients/polk/IMG_0415.jpg",
        "title": "Polk 09"
      },
      {
        "src": "/clients/polk/IMG_0421.jpg",
        "full": "/clients/polk/IMG_0421.jpg",
        "title": "Polk 10"
      },
      {
        "src": "/clients/polk/IMG_0423.jpg",
        "full": "/clients/polk/IMG_0423.jpg",
        "title": "Polk 11"
      },
      {
        "src": "/clients/polk/IMG_0426.jpg",
        "full": "/clients/polk/IMG_0426.jpg",
        "title": "Polk 12"
      },
      {
        "src": "/clients/polk/IMG_0427.jpg",
        "full": "/clients/polk/IMG_0427.jpg",
        "title": "Polk 13"
      },
      {
        "src": "/clients/polk/IMG_0434.jpg",
        "full": "/clients/polk/IMG_0434.jpg",
        "title": "Polk 14"
      },
      {
        "src": "/clients/polk/IMG_0441.jpg",
        "full": "/clients/polk/IMG_0441.jpg",
        "title": "Polk 15"
      },
      {
        "src": "/clients/polk/IMG_0452.jpg",
        "full": "/clients/polk/IMG_0452.jpg",
        "title": "Polk 16"
      },
      {
        "src": "/clients/polk/IMG_0456.jpg",
        "full": "/clients/polk/IMG_0456.jpg",
        "title": "Polk 17"
      },
      {
        "src": "/clients/polk/IMG_0459.jpg",
        "full": "/clients/polk/IMG_0459.jpg",
        "title": "Polk 18"
      },
      {
        "src": "/clients/polk/IMG_0461.jpg",
        "full": "/clients/polk/IMG_0461.jpg",
        "title": "Polk 19"
      },
      {
        "src": "/clients/polk/IMG_0465.jpg",
        "full": "/clients/polk/IMG_0465.jpg",
        "title": "Polk 20"
      },
      {
        "src": "/clients/polk/IMG_0468.jpg",
        "full": "/clients/polk/IMG_0468.jpg",
        "title": "Polk 21"
      },
      {
        "src": "/clients/polk/IMG_0471.jpg",
        "full": "/clients/polk/IMG_0471.jpg",
        "title": "Polk 22"
      },
      {
        "src": "/clients/polk/IMG_0477.jpg",
        "full": "/clients/polk/IMG_0477.jpg",
        "title": "Polk 23"
      },
      {
        "src": "/clients/polk/IMG_0478.jpg",
        "full": "/clients/polk/IMG_0478.jpg",
        "title": "Polk 24"
      },
      {
        "src": "/clients/polk/IMG_0482.jpg",
        "full": "/clients/polk/IMG_0482.jpg",
        "title": "Polk 25"
      },
      {
        "src": "/clients/polk/IMG_0492.jpg",
        "full": "/clients/polk/IMG_0492.jpg",
        "title": "Polk 26"
      },
      {
        "src": "/clients/polk/IMG_0494.jpg",
        "full": "/clients/polk/IMG_0494.jpg",
        "title": "Polk 27"
      }
    ]
  }
];
