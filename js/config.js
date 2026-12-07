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
    tagline: "Two Hearts, One Forever",
    invitationText: "Of all the stories in the world, ours is my favourite. With love in our hearts and the blessings of our families, we invite you to witness the day two souls become one."
  },

  // ---------- DATE & COUNTDOWN ----------
  weddingDateTime: "2027-08-22T09:00:00",
  displayDate: "22 August 2027",

  // ---------- MUSIC ----------
  music: {
    enabled: true,
    src: "assets/audio/Pesamale.mp3",
    volume: 0.4
  },

  // ---------- PHOTOS ----------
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
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80"
    ]
  },

  // ---------- VIDEO ----------
  video: {
    youtubeId: "CG8LoCMock0",
    title: "Our Pre-Wedding Film"
  },

  // ---------- FAMILIES ----------
  families: {
    intro: "Two families, bound by love and tradition, come together to celebrate a promise that will last a lifetime, and a love that found its way home.",
    groomSide: {
      title: "Groom’s Family",
      parents: "Mr. Suresh M A & Mrs. Jeeja Suresh",
      address: "Mundanthara House, Edakkara, Chavakkad, Thrissur, Kerala"
    },
    brideSide: {
      title: "Bride’s Family",
      parents: "Late Mr. Ravi & Mrs. Suja Ravi",
      address: "Thuruthy House, Kannampullipuram, Chentrappinni, Thrissur, Kerala"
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
      address: "Edamuttam, Thrissur, Kerala",
      mapLink: "https://www.google.com/maps?sca_esv=c45382c712b3c0b7&rlz=1CDGOYI_enIN1039IN1039&hl=en-GB&sxsrf=AKL5yDhIFKr6wtrEKXoRmlX1nomVZQoePg:1796376715676&kgmid=/g/12tb6wy7n&shem=dlvs1,epsd1,ltae,rimspwouoe&shndl=30&kgs=44f4485cc8f6991f&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KeGsLFzw9Kc7McyUmteTY-2U&daddr=94FF%2B47W,+Edapally-Panvel+Hwy,+Edamuttam,+Keralam+680568",
      description: "In the presence of the divine, hand in hand and heart to heart, we begin our forever. Your blessings will make this moment eternal."
    },
    {
      title: "Wedding Lunch",
      subtitle: "A Feast of Love",
      date: "Sunday, 22 August 2027",
      time: "10:30 AM onwards",
      venue: "Rahi Convention Center",
      address: "Edathiruthy, Thrissur, Kerala",
      mapLink: "https://www.google.com/maps?sca_esv=c45382c712b3c0b7&rlz=1CDGOYI_enIN1039IN1039&hl=en-GB&sxsrf=AKL5yDhKMwgssDTcX2F9J6sdSBrBmmyexw:1796376614105&kgmid=/g/11vx3w_wpq&shem=dlvs1,epsd1,ltae,rimspwouoe&shndl=30&kgs=ccb8406756bd3ac3&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KVWJ-RwA9ac7MXhpufxGorIj&daddr=Pulinchodu,+Edamuttam,+Edathiruthy,+Keralam+680703",
      description: "Share a joyful meal with us as two hearts, and two families, celebrate becoming one."
    },
    {
      title: "Wedding Reception",
      subtitle: "An Evening of Love & Light",
      date: "Sunday, 22 August 2027",
      time: "5:00 PM – 9:00 PM",
      venue: "Singapore Castle",
      address: "Edakkara, Thrissur, Kerala",
      mapLink: "https://www.google.com/maps?gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIPCAEQLhgNGK8BGMcBGIAEMgkIAhAAGA0YgAQyCQgDEAAYDRiABDIJCAQQABgNGIAEMggIBRAAGBYYHjIICAYQABgWGB4yCAgHEAAYFhgeMggICBAAGBYYHtIBCDQzMDJqMGo0qAIAsAIB&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KeURXGJHlac7MV_nzUQeqn48&daddr=Panchyath+Road,+Punnayur,+Edakkazhiyur,+Keralam+680518",
      description: "An evening of music, laughter and endless love. Dance with us under the lights as our new chapter begins."
    }
  ],

  // ---------- CONTACT ----------
  contact: {
    message: "Your presence is the sweetest gift we could ask for. We cannot wait to share the happiest day of our lives with the people we love most.",
    groomPhone: "+916282070767",
    bridePhone: "+919074540827",
    groomPhoneDisplay: "62820 70767",
    bridePhoneDisplay: "90745 40827"
  },

  // ---------- THANK YOU ----------
  thankYou: {
    title: "With All Our Love",
    message: "Thank you for being part of our love story. Your blessings mean the world to us, and our hearts are full knowing you will be there as we begin our forever."
  },

  // ---------- RSVP FORM ----------
  // method: "google" = unlimited free (opens your Google Form)
  rsvp: {
    enabled: true,
    method: "google",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    formsubmitEmail: "leapyrer0707@gmail.com",
    formspreeEndpoint: "https://formspree.io/f/your-id",
    // Paste your Google Form link here (Forms → Send → Link → copy)
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScLzW5AaqtlwRoXawVxk55NX-zsZbyAZZ_y4qFLPV64bJTc8w/viewform?usp=publish-editor",
    title: "RSVP",
    subtitle: "With Love, Please Respond",
    intro: "Our day will be even more beautiful with you in it. Kindly let us know if you will be joining us as we say “I do”.",
    successMessage: "Thank you from the bottom of our hearts! Your response has been received, and we can’t wait to celebrate our love with you.",
    eventsToAsk: true
  }
};
