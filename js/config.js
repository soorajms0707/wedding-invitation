// ============================================================
//  WEDDING INVITATION - EASY SETTINGS
//  Edit only this file to personalize the entire website
// ============================================================

const CONFIG = {
  // ---------- COUPLE ----------
  couple: {
    groomName: "Abhinandh",
    brideName: "Riya",
    fullNames: "Abhinandh & Riya",
    tagline: "A New Chapter Begins",
    invitationText: "With grateful hearts and the blessings of our families, we invite you to share in the joy of our wedding day."
  },

  // ---------- DATE & COUNTDOWN ----------
  // Format: YYYY-MM-DDTHH:MM:SS  (use local time of the wedding)
  weddingDateTime: "2026-12-12T08:30:00",
  displayDate: "12 December 2026",

  // ---------- MUSIC ----------
  // Put your song file in assets/audio/ and update the path
  // Recommended: soft instrumental / romantic song (mp3)
  music: {
    enabled: true,
    src: "assets/audio/wedding-song.mp3",   // change this
    volume: 0.4                             // 0.0 to 1.0
  },

  // ---------- PHOTOS (replace with your images) ----------
  // Place images in assets/images/
  images: {
    coverBackground: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80",
    groom: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    bride: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
    coupleMain: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80"
    ]
  },

  // ---------- VIDEO ----------
  // YouTube video ID (the part after v= in the URL)
  // Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ  →  dQw4w9WgXcQ
  video: {
    youtubeId: "dQw4w9WgXcQ",          // replace with your pre-wedding video ID
    title: "Our Pre-Wedding Film"
  },

  // ---------- FAMILIES ----------
  families: {
    intro: "Two families, united by joy and tradition, come together to celebrate a bond that will last a lifetime.",
    groomSide: {
      title: "Groom’s Family",
      parents: "Mr. Purushothaman & Mrs. Susha Purushothaman",
      address: "Eduvayil House, Chettuva, Thrissur, Kerala"
    },
    brideSide: {
      title: "Bride’s Family",
      parents: "Mr. Rajendran & Mrs. Sheeba Rajendran",
      address: "Sarkara House, Perinjanam, Thrissur, Kerala"
    }
  },

  // ---------- EVENTS ----------
  events: [
    {
      title: "Thalikettu Muhurtham",
      subtitle: "The Sacred Beginning",
      date: "Saturday, 12 December 2026",
      time: "8:30 AM – 9:00 AM",
      venue: "Sarkara Bhagavathy Temple",
      address: "Perinjanam, Thrissur, Kerala",
      mapLink: "https://maps.app.goo.gl/g9B1Esf9ZUiCDjew5",
      description: "As we take our sacred vows, your blessings will make this moment all the more meaningful."
    },
    {
      title: "Wedding Lunch",
      subtitle: "Join Us in the Celebrations",
      date: "Saturday, 12 December 2026",
      time: "9:30 AM onwards",
      venue: "Glory Palace Auditorium",
      address: "Moonupeedika, Thrissur, Kerala",
      mapLink: "https://maps.app.goo.gl/g9B1Esf9ZUiCDjew5",
      description: "Come together over a meal, sharing the happiness of our special day."
    },
    {
      title: "Wedding Reception",
      subtitle: "An Evening of Joy",
      date: "Saturday, 12 December 2026",
      time: "5:00 PM – 8:00 PM",
      venue: "SHA International Auditorium",
      address: "Near Chettuva Bridge, Thrissur, Kerala",
      mapLink: "https://maps.app.goo.gl/g9B1Esf9ZUiCDjew5",
      description: "An evening to meet, celebrate, and make wonderful memories together."
    }
  ],

  // ---------- CONTACT ----------
  contact: {
    message: "Your presence, warm wishes, and blessings will make our celebration complete. We look forward to sharing this special day with you.",
    groomPhone: "+917560840650",
    bridePhone: "+918943395527",
    groomPhoneDisplay: "75608 40650",
    bridePhoneDisplay: "89433 95527"
  },

  // ---------- THANK YOU ----------
  thankYou: {
    title: "Thank You",
    message: "We are deeply grateful for your love, blessings, and presence in our lives. Looking forward to celebrating this special day with you."
  },

  // ---------- RSVP FORM ----------
  // Option 1: Formsubmit.co  (easiest – just put your email, no signup)
  // Option 2: Formspree      (create free account at formspree.io and paste endpoint)
  // Option 3: Google Form    (paste the form URL – form will open in new tab)
  rsvp: {
    enabled: true,
    method: "formsubmit",                 // "formsubmit" | "formspree" | "google"

    // For Formsubmit.co – just enter the email where you want to receive RSVPs
    formsubmitEmail: "your-email@gmail.com",

    // For Formspree – paste your form endpoint (https://formspree.io/f/xxxxxx)
    formspreeEndpoint: "https://formspree.io/f/your-id",

    // For Google Form – paste the full Google Form link
    googleFormUrl: "https://docs.google.com/forms/d/e/xxxxx/viewform",

    // Form texts
    title: "RSVP",
    subtitle: "Kindly Respond",
    intro: "We would be honoured by your presence. Please let us know if you will be joining us.",
    successMessage: "Thank you! Your response has been received. We look forward to celebrating with you.",
    eventsToAsk: true                     // show checkboxes for which events they will attend
  }
};
