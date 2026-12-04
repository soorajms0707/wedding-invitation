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
    src: "assets/audio/Pesamale.mp3",   // change this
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
      
    ]
  },

  // ---------- VIDEO ----------
  // YouTube video ID (the part after v= in the URL)
  // Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ  →  dQw4w9WgXcQ
  video: {
    youtubeId: "CG8LoCMock0",          // replace with your pre-wedding video ID
    title: "Our Pre-Wedding Film"
  },

  // ---------- FAMILIES ----------
  families: {
    intro: "Two families, united by joy and tradition, come together to celebrate a bond that will last a lifetime.",
    groomSide: {
      title: "Groom’s Family",
      parents: "Mr. Suresh M A & Mrs. Jeeja Suresh",
      address: "Mundanthara House, Edakkara, Chavakkad, Thrissur, Kerala"
    },
    brideSide: {
      title: "Bride’s Family",
      parents: "Late Mr. Ravi & Mrs. Suja Ravi",
      address: "Thuruthy  House, kannampullipuram, Chentrappinni, Thrissur, Kerala"
    }
  },

  // ---------- EVENTS ----------
  events: [
    {
      title: "Thalikettu Muhurtham",
      subtitle: "The Sacred Beginning",
      date: "Sunday, 22 August 2027",
      time: "9:00 AM – 9:30 AM",
      venue: "Bhadrachala Subramanya Swami Temple",
      address: "Edamuttam ,Thrissur, Kerala",
      mapLink: "https://www.google.com/maps?sca_esv=c45382c712b3c0b7&rlz=1CDGOYI_enIN1039IN1039&hl=en-GB&sxsrf=AKL5yDhIFKr6wtrEKXoRmlX1nomVZQoePg:1796376715676&kgmid=/g/12tb6wy7n&shem=dlvs1,epsd1,ltae,rimspwouoe&shndl=30&kgs=44f4485cc8f6991f&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KeGsLFzw9Kc7McyUmteTY-2U&daddr=94FF%2B47W,+Edapally-Panvel+Hwy,+Edamuttam,+Keralam+680568",
      description: "As we take our sacred vows, your blessings will make this moment all the more meaningful."
    },
    {
      title: "Wedding Lunch",
      subtitle: "Join Us in the Celebrations",
      date: "Sunday, 22 August 2027",
      time: "10:30 AM onwards",
      venue: "Rahi convention center",
      address: "Edathiruthy, Thrissur, Kerala",
      mapLink: "https://www.google.com/maps?sca_esv=c45382c712b3c0b7&rlz=1CDGOYI_enIN1039IN1039&hl=en-GB&sxsrf=AKL5yDhKMwgssDTcX2F9J6sdSBrBmmyexw:1796376614105&kgmid=/g/11vx3w_wpq&shem=dlvs1,epsd1,ltae,rimspwouoe&shndl=30&kgs=ccb8406756bd3ac3&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KVWJ-RwA9ac7MXhpufxGorIj&daddr=Pulinchodu,+Edamuttam,+Edathiruthy,+Keralam+680703",
      description: "Come together over a meal, sharing the happiness of our special day."
    },
    {
      title: "Wedding Reception",
      subtitle: "An Evening of Joy",
      date: "Sunday, 22 August 2027",
      time: "5:00 PM – 9:00 PM",
      venue: "Singapore Castle",
      address: "Edakkara, Thrissur, Kerala",
      mapLink: "https://www.google.com/maps?gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIPCAEQLhgNGK8BGMcBGIAEMgkIAhAAGA0YgAQyCQgDEAAYDRiABDIJCAQQABgNGIAEMggIBRAAGBYYHjIICAYQABgWGB4yCAgHEAAYFhgeMggICBAAGBYYHtIBCDQzMDJqMGo0qAIAsAIB&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KeURXGJHlac7MV_nzUQeqn48&daddr=Panchyath+Road,+Punnayur,+Edakkazhiyur,+Keralam+680518",
      description: "An evening to meet, celebrate, and make wonderful memories together."
    }
  ],

  // ---------- CONTACT ----------
  contact: {
    message: "Your presence, warm wishes, and blessings will make our celebration complete. We look forward to sharing this special day with you.",
    groomPhone: "+916282070767",
    bridePhone: "+919074540827",
    groomPhoneDisplay: "62820 70767",
    bridePhoneDisplay: "90745 40827",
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
