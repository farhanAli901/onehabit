export interface Quote {
    text: string;
    author: string;
}

export const MOTIVATIONAL_QUOTES: Quote[] = [
    { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
    { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Will Durant" },
    { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun" },
    { text: "The secret of your future is hidden in your daily routine.", author: "Mike Murdock" },
    { text: "Success is the sum of small efforts, repeated day-in and day-out.", author: "Robert Collier" },
    { text: "Your net worth to the world is usually determined by what remains after your bad habits are subtracted from your good ones.", author: "Benjamin Franklin" },
    { text: "If you are going to achieve excellence in big things, you develop the habit in little matters.", author: "Colin Powell" },
    { text: "The chains of habit are too light to be felt until they are too heavy to be broken.", author: "Samuel Johnson" },
    { text: "Winning is a habit. Unfortunately, so is losing.", author: "Vince Lombardi" },
    { text: "Habits change into character.", author: "Ovid" },
    { text: "First we form habits, then they form us.", author: "Rob Gilbert" },
    { text: "Good habits are as addictive as bad habits, and a lot more rewarding.", author: "Harvey Mackay" },
    { text: "Small habits can make a big difference.", author: "James Clear" },
    { text: "Every action you take is a vote for the type of person you wish to become.", author: "James Clear" },
    { text: "Focus on the process, not the outcome.", author: "Unknown" },
    { text: "Don't strive for perfection, strive for progress.", author: "Unknown" },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Consistency is better than perfection.", author: "Unknown" },
    { text: "Discipline is doing what needs to be done, even if you don't want to do it.", author: "Unknown" },
    { text: "You will never change your life until you change something you do daily.", author: "John C. Maxwell" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke" },
    { text: "Day by day, what you do is who you become.", author: "Heraclitus" },
    { text: "The difference between who you are and who you want to be is what you do.", author: "Unknown" },
    { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
    { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
    { text: "The only place where success comes before work is in the dictionary.", author: "Vidal Sassoon" },
    { text: "Great things are done by a series of small things brought together.", author: "Vincent Van Gogh" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
];

export const getDailyQuote = (): Quote => {
    // Get a consistent index for the day
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = (now.getTime() - start.getTime()) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    return MOTIVATIONAL_QUOTES[dayOfYear % MOTIVATIONAL_QUOTES.length];
};
