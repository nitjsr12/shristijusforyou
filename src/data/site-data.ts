// ============================================================
// EDIT EVERYTHING HERE — no need to touch components
// ============================================================

export const siteConfig = {
  herName: "Shriti",
  yourName: "Ravi",
  pageTitle: "For Shriti ❤️ — A Long Distance Love Story",
  pageDescription:
    "A heartfelt long-distance love story and proposal for Shriti, from Ravi.",
};

export const heroData = {
  photo: "/images/shriti.png",
  photoAlt: "Shriti",
  heading: "Dear Shriti ❤️",
  typewriterLines: [
    "Sometimes the most beautiful people enter our lives through a simple message.",
    "We may be miles apart, but you are closer to my heart than anyone else.",
  ],
  ctaText: "Begin Our Story ❤️",
  ctaTarget: "our-beginning",
};

export const beginningData = {
  title: "How It All Started 💬",
  firstChatDate: "March 18, 2025",
  firstChatDateLabel: "The day everything changed",
  screenshot: "/images/first-chat.svg",
  screenshotAlt: "Our first conversation",
  firstChatMessages: [
    { from: "me" as const, text: "Hey Shristi" },
    { from: "her" as const, text: "Hi" },
  ],
  memorableMessage: "Hey Shristi",
  memorableMessageLabel: "The message that started it all",
  closingText:
    "I never imagined that one conversation could become the best part of my day.",
};

export const aboutYouData = {
  title: "What Makes You Special ❤️",
  traits: [
    {
      id: "smile",
      title: "Your Smile",
      description:
        "Even through a screen, your smile has a way of lighting up my entire day.",
      icon: "smile",
    },
    {
      id: "kindness",
      title: "Your Kindness",
      description:
        "The way you care about people — even strangers — shows how beautiful your heart is.",
      icon: "heart",
    },
    {
      id: "personality",
      title: "Your Personality",
      description:
        "You're genuine, warm, and effortlessly yourself. That's rare and precious.",
      icon: "star",
    },
    {
      id: "voice",
      title: "Your Voice",
      description:
        "Every time I hear your voice, it feels like home — even from miles away.",
      icon: "music",
    },
    {
      id: "caring",
      title: "Your Caring Nature",
      description:
        "You remember the little things. You ask how I'm doing. You make me feel seen.",
      icon: "hand",
    },
    {
      id: "positivity",
      title: "Your Positivity",
      description:
        "Your optimism is contagious. You make even ordinary days feel extraordinary.",
      icon: "sun",
    },
    {
      id: "dreams",
      title: "Your Dreams",
      description:
        "The way you talk about your dreams inspires me to chase mine too.",
      icon: "cloud",
    },
    {
      id: "ambition",
      title: "Your Ambition",
      description:
        "You're driven, focused, and determined. I admire how hard you work for what you want.",
      icon: "fire",
    },
    {
      id: "humor",
      title: "Your Sense of Humor",
      description:
        "You make me laugh like no one else. Your jokes are my favorite notifications.",
      icon: "laugh",
    },
    {
      id: "unique",
      title: "Everything That Makes You Unique",
      description:
        "There's no one like you, Shriti. And I'm grateful every day that we found each other.",
      icon: "sparkle",
    },
  ],
};

export const galleryData = {
  title: "Moments That Make Me Smile 📸",
  photos: [
    {
      id: "1",
      src: "/images/shriti.png",
      alt: "Shriti smiling",
      caption: "That smile I can't get enough of",
    },
    {
      id: "2",
      src: "/images/gallery-2.svg",
      alt: "Shriti candid",
      caption: "Natural beauty",
    },
    {
      id: "3",
      src: "/images/gallery-3.svg",
      alt: "Shriti portrait",
      caption: "My favorite person",
    },
    {
      id: "4",
      src: "/images/gallery-4.svg",
      alt: "Shriti happy",
      caption: "Pure joy",
    },
    {
      id: "5",
      src: "/images/gallery-5.svg",
      alt: "Shriti lovely",
      caption: "Absolutely stunning",
    },
    {
      id: "6",
      src: "/images/gallery-6.svg",
      alt: "Shriti beautiful",
      caption: "Heart stealer",
    },
  ],
};

export const loveLetterData = {
  title: "A Letter From My Heart ❤️",
  paragraphs: [
    "Every day we talk, I find another reason to appreciate you.",
    "You make ordinary days feel special.",
    "No matter how busy life gets, hearing from you always makes my day better.",
    "I know we haven't met in person yet, but the connection we share feels more real than anything I've ever known.",
    "You are kind, beautiful, and genuinely one of a kind.",
    "This letter is just a small way to tell you what my heart already knows — you mean the world to me.",
    "With all my love,",
    "Ravi ❤️",
  ],
};

export const questionsData = {
  title: "Things I Want To Know About You ❤️",
  storageKey: "shriti_question_answers",
  questions: [
    {
      id: "q1",
      question: "What is your favorite place in the world?",
      placeholder: "Tell me about your happy place...",
    },
    {
      id: "q2",
      question: "What is your dream destination?",
      placeholder: "Where would you love to travel someday?",
    },
    {
      id: "q3",
      question: "What is your biggest goal in life?",
      placeholder: "What's the dream you're chasing?",
    },
    {
      id: "q4",
      question: "What makes you happiest?",
      placeholder: "The little things that bring you joy...",
    },
    {
      id: "q5",
      question: "What is your dream date?",
      placeholder: "Describe your perfect day together...",
    },
    {
      id: "q6",
      question: "What kind of future do you imagine?",
      placeholder: "Paint me a picture of your dreams...",
    },
    {
      id: "q7",
      question: "What song describes your life?",
      placeholder: "The soundtrack of your story...",
    },
    {
      id: "q8",
      question: "What is something you have always wanted to do?",
      placeholder: "That one thing on your bucket list...",
    },
    {
      id: "q9",
      question: "What is your favorite thing about us?",
      placeholder: "What do you love about what we have?",
    },
    {
      id: "q10",
      question: "What message would you like future us to read?",
      placeholder: "A note for us, years from now...",
    },
  ],
};

export const openWhenData = {
  title: "Open When... 💌",
  letters: [
    {
      id: "miss",
      label: "You Miss Me",
      message:
        "Close your eyes and remember — I'm thinking of you right now, probably smiling at my phone because you crossed my mind. Distance is temporary. Us? That's forever in the making. ❤️",
    },
    {
      id: "sad",
      label: "You Feel Sad",
      message:
        "Hey, it's okay to feel down sometimes. You're allowed to not be okay. But remember — you are loved, you are valued, and you are never alone. I'm here, always. 🤗",
    },
    {
      id: "motivation",
      label: "You Need Motivation",
      message:
        "You've got this, Shriti. I've seen your strength even through messages. Every step you take is progress. I believe in you more than words can say. Keep going — I'm cheering for you. ✨",
    },
    {
      id: "lonely",
      label: "You Feel Lonely",
      message:
        "Even when it feels like you're alone, know that somewhere out there, someone is thinking about you with the biggest smile. That's me. Always me. 💕",
    },
    {
      id: "smile",
      label: "You Need A Smile",
      message:
        "Why did the heart go to school? To learn how to love better! 😄 Okay, bad joke — but I hope it worked. You deserve all the smiles in the world. Here's one from me: 😊❤️",
    },
    {
      id: "loved",
      label: "You Need A Reminder That You're Loved",
      message:
        "You are loved. Deeply. Truly. Completely. Not for what you do, but for who you are. You are enough — more than enough. Never forget that. 💖",
    },
  ],
};

export const longDistanceData = {
  title: "Distance Means So Little ❤️",
  myLocation: {
    name: "Bengaluru, Karnataka",
    city: "Bangalore",
    lat: 12.9716,
    lng: 77.5946,
    label: "Ravi",
  },
  herLocation: {
    name: "Gurugram, Haryana",
    city: "Gurugram",
    lat: 28.4595,
    lng: 77.0266,
    label: "Shriti",
  },
  distance: "~2,181 km",
  route: "via NH48",
  travelTime: "1 d 4 hr",
  hindiQuote: "Itni dooriyan hain, phir bhi mera dil sirf tumhare paas hai.",
  hindiQuote2: "Hazaaro kilometer ki doori, lekin dil ke raste seedhe tum tak.",
  distanceNote: {
    title: "Distance Between Us ❤️",
    distance: "~2,181 km",
    message:
      "Itni doori map par hai, dil par nahi. Every road I take, leads me to you.",
  },
  stickyNote: [
    "Different cities",
    "Different skies",
    "Different places",
    "But same feelings for YOU ♡",
  ],
  mapCaption:
    "No matter where you are on the map, my heart always finds your location.",
  polaroids: [
    {
      photo: "/images/shriti.png",
      label: "Gurugram",
      position: "top-left" as const,
    },
    {
      photo: "/images/ravi.png",
      label: "Bangalore",
      position: "bottom-right" as const,
    },
  ],
  text: [
    "We haven't met yet.",
    "But somehow, you've already become one of the most important people in my life.",
  ],
};

export const wishlistData = {
  title: "Things I'd Love To Do With You Someday ✨",
  items: [
    { id: "coffee", label: "Have Coffee Together", emoji: "☕" },
    { id: "movie", label: "Watch A Movie Together", emoji: "🎬" },
    { id: "walk", label: "Go On A Long Walk", emoji: "🚶" },
    { id: "sunset", label: "Watch Sunset Together", emoji: "🌅" },
    { id: "photo", label: "Take A Cute Photo Together", emoji: "📸" },
    { id: "travel", label: "Travel To A New City", emoji: "✈️" },
    { id: "birthday", label: "Celebrate Birthdays Together", emoji: "🎂" },
    { id: "memories", label: "Create Beautiful Memories", emoji: "💫" },
    { id: "grow", label: "Grow Together", emoji: "🌱" },
    { id: "together", label: "Stay Together", emoji: "❤️" },
  ],
};

export const musicData = {
  title: "Songs That Remind Me Of You 🎵",
  songs: [
    {
      id: "1",
      title: "Perfect",
      artist: "Ed Sheeran",
      platform: "spotify" as const,
      url: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v",
      note: "Because you are perfect to me",
    },
    {
      id: "2",
      title: "A Thousand Years",
      artist: "Christina Perri",
      platform: "youtube" as const,
      url: "https://www.youtube.com/watch?v=rtOvBOTyX00",
      note: "Every moment with you feels timeless",
    },
    {
      id: "3",
      title: "All of Me",
      artist: "John Legend",
      platform: "spotify" as const,
      url: "https://open.spotify.com/track/3U4isnBGytYof6BasthPy6",
      note: "All of you is all I need",
    },
    {
      id: "4",
      title: "Custom Song",
      artist: "Our Song",
      platform: "custom" as const,
      url: "/music/our-song.mp3",
      note: "This one is just for us",
    },
  ],
};

export const surpriseData = {
  buttonText: "Click For A Surprise 🎁",
  image: "/images/shriti.png",
  imageAlt: "Shriti",
  text: "Out of all the people I could have met...\n\nI'm grateful that life introduced me to you.",
  musicUrl: "/music/surprise.mp3",
};

export const proposalData = {
  title: "Shriti,",
  paragraphs: [
    "We haven't met yet.",
    "We haven't had our first coffee.",
    "We haven't gone on our first walk.",
    "We haven't created years of memories.",
    "But I hope one day we will.",
    "Because every conversation with you makes me want to know you more.",
    "And every day makes me realize how special you are.",
    "So today I want to ask you something...",
  ],
  question: "Will You Be My Girlfriend? ❤️",
  yesText: "YES ❤️",
  noText: "NO 🙈",
  successMessage: "You Just Made Me The Happiest Person ❤️",
  yesMusicUrl: "/music/yes-music.mp3",
  analyticsKey: "shriti_proposal_yes_analytics",
};

export const endingData = {
  thankYou: "Thank You For Visiting My Heart ❤️",
  signature: "Made With Love By Ravi",
};

export const loadingData = {
  text: "Preparing Something Special For Shriti ❤️",
  durationMs: 3000,
};

export const audioData = {
  backgroundMusicUrl: "/music/background.mp3",
  backgroundMusicLabel: "Background Music",
};
