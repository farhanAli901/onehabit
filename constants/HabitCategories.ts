export interface HabitCategory {
    title: string;
    items: string[];
    color: string;
}

export const POPULAR_HABITS = [
    "Drink 8 Glasses of Water",
    "Walk 10 Minutes",
    "No Phone First Hour",
    "Read 10 Pages",
    "Go to Bed on Time",
    "No Sugar Today",
    "Plan Tomorrow",
    "Stretch for 5 Minutes"
];

export const HABIT_CATEGORIES: HabitCategory[] = [
    {
        title: "Health & Wellness",
        color: "#4CAF50", // Green
        items: [
            "Drink 8 Glasses of Water",
            "Walk 10 Minutes",
            "Stretch for 5 Minutes",
            "Go to Bed on Time",
            "Wake Up Without Snoozing",
            "Eat One Healthy Meal",
            "Avoid Sugary Drinks",
            "Take a Deep Breath Break"
        ]
    },
    {
        title: "Mental Health & Mindset",
        color: "#2196F3", // Blue
        items: [
            "Practice Gratitude",
            "No Complaining Today",
            "One Positive Thought",
            "Let Go of One Worry",
            "Stay Present for 5 Minutes",
            "No Overthinking Today",
            "Be Kind to Yourself",
            "Limit Negative News"
        ]
    },
    {
        title: "Digital & Focus",
        color: "#673AB7", // Purple
        items: [
            "No Phone First Hour",
            "Reduce Screen Time",
            "No Social Media Today",
            "Check Messages Only Twice",
            "Focus for 25 Minutes",
            "Clean Digital Files",
            "One Task at a Time"
        ]
    },
    {
        title: "Fitness & Energy",
        color: "#FF9800", // Orange
        items: [
            "Do 20 Squats",
            "10 Push-Ups",
            "Short Home Workout",
            "Take the Stairs",
            "Light Cardio Session",
            "Evening Walk",
            "Move Every Hour"
        ]
    },
    {
        title: "Productivity & Life",
        color: "#795548", // Brown
        items: [
            "Plan Tomorrow",
            "Finish One Small Task",
            "Learn Something New",
            "Read 10 Pages",
            "Journal One Line",
            "Organize One Space",
            "Follow a Routine"
        ]
    },
    {
        title: "Money & Responsibility",
        color: "#607D8B", // Blue Grey
        items: [
            "Track One Expense",
            "No Impulse Buying",
            "Save Spare Change",
            "Review Monthly Budget",
            "Avoid Unnecessary Spending"
        ]
    },
    {
        title: "Relationships & Social",
        color: "#E91E63", // Pink
        items: [
            "Reach Out to Someone",
            "Express Appreciation",
            "Listen Without Interrupting",
            "Avoid Arguments Today",
            "Spend Quality Time"
        ]
    },
    {
        title: "Night & Recovery",
        color: "#3F51B5", // Indigo
        items: [
            "No Phone Before Sleep",
            "Reflect on the Day",
            "Calm Breathing Before Bed",
            "Sleep 7–8 Hours",
            "Prepare for Tomorrow"
        ]
    },
    {
        title: "Bonus Challenges",
        color: "#F44336", // Red
        items: [
            "No Alcohol Today",
            "No Smoking Today",
            "No Junk Food Today",
            "No Late-Night Snacking",
            "Drink More Water"
        ]
    }
];
