// Long love paragraphs for your fiancé
const LOVE_MESSAGES = [
    "Every morning when I wake up, the first thought that crosses my mind is you. Your beautiful smile, your gentle laugh, the way your eyes light up when you're happy - these are the things that make my world complete. I want you to know that you are the most incredible person I have ever met, and I feel so blessed that I get to call you mine. You make every single day brighter just by being in it. ❤️",
    
    "I never believed in soulmates until I met you. You came into my life and changed everything. You showed me what true love really means - it's in the little moments, the quiet conversations, the comfortable silences, and the endless laughter we share. You are my best friend, my partner, my everything. I promise to love you more with each passing day, to support your dreams, and to be there for you through every high and low. Forever isn't long enough with you. 💕",
    
    "There are so many things I love about you, I could write a book and still not capture it all. I love the way you care for others with such a kind heart. I love your strength and determination. I love how you make me laugh even on my worst days. I love your quirks and imperfections because they make you uniquely you. But most of all, I love how you love me - completely, unconditionally, and with your whole heart. You are my greatest blessing. 🌟",
    
    "When I look at you, I see my future. I see lazy Sunday mornings, adventures to new places, quiet evenings at home, and a lifetime of memories we haven't made yet. I see growing old together, holding hands through everything life throws our way. You are not just my love, you are my home. Wherever you are, that's where I belong. Thank you for choosing me, for loving me, and for being the most amazing person I know. 💍",
    
    "Sometimes I catch myself just staring at you, amazed that someone as wonderful as you exists and that you chose to be with me. You inspire me to be better every single day. Your kindness, your compassion, your beautiful soul - they all make me want to be the best version of myself for you. I am so grateful for every moment we share, every laugh, every conversation, every hug. You are my everything, and I love you more than words could ever express. 💖",
    
    "I want you to know that you are beautiful - not just on the outside, but deep within your soul. Your beauty radiates from the inside out, in the way you treat people, in your generous spirit, in your loving heart. You make the world a better place just by being in it. And you make my world infinitely better by being mine. I am the luckiest person alive to have you by my side. I love you today, tomorrow, and always. 🌹",
    
    "Do you know what my favorite thing is? It's seeing you happy. Your happiness means everything to me. When you smile, my whole world lights up. When you laugh, it's like music to my ears. When you're excited about something, I can't help but feel that excitement too. Your joy is my joy, and I promise to spend every day trying to make you as happy as you make me. You deserve all the love and happiness in the world. 😊",
    
    "I love the way we can talk for hours about everything and nothing. I love how comfortable I feel with you, how I can be completely myself without any pretense. You accept me for who I am - flaws and all - and that means more to me than you'll ever know. With you, I feel safe, loved, and understood. You are my safe haven, my comfort zone, my happy place. Thank you for being you and for loving me the way you do. 💝",
    
    "Every love song suddenly makes sense when I think of you. Every romantic movie reminds me of us. Every beautiful sunset makes me wish you were there to see it with me. You have become such an integral part of my life that I can't imagine a single day without you in it. You are woven into every thought, every dream, every plan for the future. You are my always and forever. 🎵",
    
    "I promise you this: I will love you on your good days and your bad days. I will support your dreams and celebrate your victories. I will hold you when you're sad and laugh with you when you're happy. I will be your biggest cheerleader, your shoulder to cry on, your partner in crime. I will choose you every single day, in a hundred small ways and a thousand big ones. You are my person, and I am yours, now and always. 💑",
    
    "The way you make me feel is indescribable. It's like coming home after a long journey. It's like finding something precious you thought you'd lost. It's like sunshine breaking through clouds on a rainy day. You bring warmth, light, and love into my life in ways I never knew were possible. You've shown me what it means to truly love and be loved. Thank you for being my light in the darkness. ☀️",
    
    "I love how we've grown together. Every challenge we've faced has made us stronger. Every obstacle we've overcome has brought us closer. Every moment we've shared has deepened my love for you. You are not just my partner, you are my teammate in this beautiful game of life. Together, we can face anything. Together, we are unstoppable. Together, we are home. 🏡",
    
    "Your love has transformed me in the most beautiful ways. You've taught me patience, kindness, and what it means to put someone else's happiness before my own. You've shown me that love isn't just a feeling - it's a choice we make every day. And I choose you, today and every day. I choose your laughter, your tears, your dreams, your fears. I choose all of you, always. 💞",
    
    "I want to spend my life making you feel as special as you make me feel. I want to surprise you with little gestures of love, to make you laugh until your stomach hurts, to hold you close when you need comfort, to adventure with you to places unknown. I want to build a life with you filled with love, laughter, and endless memories. You are my greatest adventure. 🗺️",
    
    "When I count my blessings, I count you twice. You are the answer to prayers I didn't even know I was praying. You are the dream I didn't dare to dream. You are the love I always hoped existed but never thought I'd find. And now that I have you, I will never let you go. You are my miracle, my blessing, my answered prayer. 🙏",
    
    "I love the little things about us. The inside jokes that make us laugh. The comfortable silence we can share. The way our hands fit perfectly together. The way you know what I'm thinking before I say it. These little things make up the big thing - our love. And it's the most beautiful thing I've ever known. 💕",
    
    "You make me believe in magic. Because what else could explain how perfectly we fit together? How naturally we understand each other? How deeply we connect? It's like the universe conspired to bring us together, and I'm so grateful it did. You are my magic, my miracle, my everything. ✨",
    
    "I promise to never stop dating you, to never stop flirting with you, to never stop showing you how much you mean to me. I promise to keep the romance alive, to surprise you, to make you feel loved every single day. Because you deserve to feel as cherished as you are. You deserve to know how deeply you are loved. 💝",
    
    "Your strength amazes me. The way you handle challenges with grace, the way you lift others up, the way you keep going even when things are tough - you inspire me every single day. You are so much stronger than you know, and I am in awe of you. I am so proud to be by your side. 💪",
    
    "I love planning our future together. Dreaming about the life we'll build, the memories we'll make, the adventures we'll have. Every plan includes you because every dream I have features you right there beside me. You are my present and my future, and I can't wait to see what life has in store for us. 🌈",
    
    "Thank you for loving me the way you do. Thank you for your patience, your understanding, your kindness. Thank you for seeing the best in me even when I can't see it myself. Thank you for being my rock, my anchor, my safe harbor. Thank you for being you. I love you more than you'll ever know. 💖",
    
    "You are the best thing that has ever happened to me. Before you, I didn't know what I was missing. Now I can't imagine life without you. You've filled my life with so much love, joy, and happiness. You've made me whole. You are my everything, and I am forever grateful for you. 🌟",
    
    "I love how we can be silly together, how we can laugh at the dumbest things, how we can just be ourselves without any judgment. You bring out the best in me, the happiest version of me, the truest version of me. With you, I am home. With you, I am complete. 😄",
    
    "Every day with you is a gift. Every moment we share is precious. Every memory we make is a treasure. I don't take any of it for granted. I cherish you, I appreciate you, I love you with all my heart. You are my greatest gift, and I will spend every day showing you how much you mean to me. 🎁",
    
    "You are my sunshine on cloudy days, my calm in the storm, my light in the darkness. You are everything good and beautiful in this world. You are my hope, my joy, my love. And I promise to be all of that for you too. Together, we can weather any storm. Together, we shine brighter. ⛅",
    
    "I fall in love with you more and more each day. Just when I think I couldn't possibly love you more, you do something that makes my heart overflow with even more love. You are endlessly amazing, constantly surprising me, always making me fall deeper. My love for you knows no bounds. 💗",
    
    "You are my favorite person in the entire world. The one I want to tell everything to. The one I want to share every experience with. The one I want by my side through every adventure. You are my best friend, my soulmate, my true love. And I am so incredibly lucky to have you. 🌍",
    
    "I want you to know that you are enough. More than enough. You are everything. You don't need to change a single thing about yourself. You are perfect just as you are. And I love every single part of you - the parts you show the world and the parts you keep hidden. All of you is loved by all of me. 🦋",
    
    "My love for you is infinite. It has no beginning and no end. It grows stronger with each passing day, deeper with each shared moment, more profound with each year together. This love is forever. You are forever. We are forever. And I wouldn't have it any other way. ♾️",
    
    "You are my dream come true. Everything I ever wanted, everything I ever needed, everything I ever hoped for - it's all you. You exceed every expectation, surpass every dream, fulfill every wish. You are more than I ever dared to hope for, and I thank the universe every day for bringing you into my life. 🌠"
];

// Get message for a specific day
function getMessageForDay(dayIndex) {
    return LOVE_MESSAGES[dayIndex % LOVE_MESSAGES.length];
}

// Get all messages up to current day
function getAllMessages(totalDays) {
    const messages = [];
    for (let i = 0; i < totalDays; i++) {
        messages.push({
            day: i + 1,
            message: getMessageForDay(i),
            date: new Date(Date.now() - (totalDays - i - 1) * 24 * 60 * 60 * 1000)
        });
    }
    return messages;
}
