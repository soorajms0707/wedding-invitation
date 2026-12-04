// ============================================================
//  WEDDING INVITATION - EASY SETTINGS
//  Edit only this file to personalize the entire website
// ============================================================

const CONFIG = {
  // ---------- COUPLE ----------
  couple: {
    groomName: "Sooraj M S",
    brideName: "Minnu Ravi",
    fullNames: "Sooraj & Minnu",
    tagline: "A New Chapter Begins",
    invitationText: "With grateful hearts and the blessings of our families, we invite you to share in the joy of our wedding day."
  },

  // ---------- DATE & COUNTDOWN ----------
  // Format: YYYY-MM-DDTHH:MM:SS  (use local time of the wedding)
  weddingDateTime: "2027-08-22T09:00:00",
  displayDate: "22 August 2027",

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
    groom: "assets/images/profile.jpg",
    bride: "assets/images/prfile2.jpeg",
    coupleMain: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
      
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
      parents: "Mr. Suresh M A & Mrs. Jeeja Suresh",
      address: "Mundanthara House, Edakkara, Thrissur, Kerala"
    },
    brideSide: {
      title: "Bride’s Family",
      parents: "Mr. Ravi & Mrs. Suja Ravi",
      address: "Thuruthi House, Edamuttam, Thrissur, Kerala"
    }
  },

  // ---------- EVENTS ----------
  events: [
    {
      title: "Thalikettu Muhurtham",
      subtitle: "The Sacred Beginning",
      date: "Sunday, 22 August 2027",
      time: "8:30 AM – 9:00 AM",
      venue: " Temple",
      address: "Thrissur, Kerala",
      mapLink: "https://maps.app.goo.gl/g9B1Esf9ZUiCDjew5",
      description: "As we take our sacred vows, your blessings will make this moment all the more meaningful."
    },
    {
      title: "Wedding Lunch",
      subtitle: "Join Us in the Celebrations",
      date: "Sunday, 22 August 2027",
      time: "9:30 AM onwards",
      venue: "Auditorium",
      address: ", Thrissur, Kerala",
      mapLink: "https://maps.app.goo.gl/g9B1Esf9ZUiCDjew5",
      description: "Come together over a meal, sharing the happiness of our special day."
    },
    {
      title: "Wedding Reception",
      subtitle: "An Evening of Joy",
      date: "Sunday, 22 August 2027",
      time: "5:00 PM – 8:00 PM",
      venue: "Singapore CAsle Auditorium",
      address: "Thrissur, Kerala",
      mapLink: "https://maps.app.goo.gl/g9B1Esf9ZUiCDjew5",
      description: "An evening to meet, celebrate, and make wonderful memories together."
    }
  ],

  // ---------- CONTACT ----------
  contact: {
    message: "Your presence, warm wishes, and blessings will make our celebration complete. We look forward to sharing this special day with you.",
    groomPhone: "+916282070767",
    bridePhone: "+910000000000",
    groomPhoneDisplay: "62820 70767",
    bridePhoneDisplay: "00000 00000"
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
    formsubmitEmail: "leapyrer0707@gmail.com",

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
