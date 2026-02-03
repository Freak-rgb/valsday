const config = {
    // Sender and Recipient names
    senderName: "Anthony",
    recipientName: "My Valentine",

    // Date relationship started (YYYY-MM-DD) - used for the timer
    startDate: "2023-02-14",

    // Content for the "Digital Gift" menu
    giftContent: {
        letter: "My Dearest,\n\nEvery moment with you has been a gift. I created this little digital corner of the internet just for us, to celebrate our love and the memories we've made.\n\nYou are my favorite person, my best friend, and my Valentine forever.\n\nLove,\nAnthony",
        
        gallery: [
            "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1000&auto=format&fit=crop"
        ],
        
        vouchers: [
            { title: "Movie Night 🎬", desc: "Valid for one cozy movie night with snacks of your choice." },
            { title: "Dinner Date 🍝", desc: "I'm cooking (or buying) your favorite meal!" },
            { title: "Back Massage 💆‍♀️", desc: "Redeemable anytime for a 15-minute massage." },
            { title: "Yes Day ✅", desc: "I have to say YES to everything for one whole day." }
        ]
    },

    // The sequence of the story. You can add or remove objects from this array.
    // Types: 'landing', 'story', 'timer', 'proposal'
    pages: [
        {
            type: "landing",
            text: "Hey there... ❤️",
            subtext: "I have something special to tell you."
        },
        {
            type: "story",
            // Replace with your own image URLs or local file paths (e.g., 'images/us.jpg')
            image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1000&auto=format&fit=crop",
            text: "Do you remember how long we've been together?",
            subtext: "It feels like just yesterday, yet I've known you forever."
        },
        {
            type: "timer",
            text: "We've been together for...",
            subtext: "And every second has been magical."
        },
        {
            type: "story",
            image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1000&auto=format&fit=crop",
            text: "You make my world brighter.",
            subtext: "I can't imagine my life without you."
        },
        {
            type: "heart-meter",
            text: "How much do I love you?",
            subtext: "Tap the heart to find out! ❤️",
            requiredClicks: 10,
            messages: ["More...", "Keep going!", "Almost there!", "To the moon...", "And back! 🚀"]
        },
        {
            type: "quiz",
            question: "Where was our first photo taken?",
            choices: [
                { text: "At the park 🌳", response: "Close, but no!" },
                { text: "In the car 🚗", isCorrect: true, response: "Yes! You remember! 🥰" },
                { text: "At a cafe ☕", response: "I wish, but nope!" },
                { text: "On the moon 🌑", response: "Maybe one day..." }
            ]
        },
        {
            type: "scratch",
            text: "I have a secret note for you...",
            subtext: "Scratch the card below to reveal it! ✨",
            secretMessage: "You are my favorite person."
        },
        {
            type: "proposal",
            text: "So I have one important question...",
            question: "Will you be my Valentine? 💖"
        }
    ]
};