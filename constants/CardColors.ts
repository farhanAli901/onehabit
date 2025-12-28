// Beautiful color palette for habit cards with both light and dark colors
export const CARD_COLORS = [
    '#FF6B9D', // Pink
    '#4ECDC4', // Turquoise
    '#95E1D3', // Mint
    '#F38181', // Light Coral
    '#AA96DA', // Lavender
    '#FCBAD3', // Light Pink
    '#A8D8EA', // Sky Blue
    '#FFD93D', // Yellow
    '#6BCF7F', // Green
    '#FF8C42', // Orange
    '#9B59B6', // Purple
    '#3498DB', // Blue
    '#E74C3C', // Red
    '#1ABC9C', // Teal
    '#F39C12', // Dark Orange
    '#2ECC71', // Emerald
    '#E67E22', // Carrot
    '#9C88FF', // Periwinkle
    '#FFA07A', // Light Salmon
    '#20B2AA', // Light Sea Green
    '#DDA15E', // Bronze
    '#BC6C25', // Brown
    '#606C38', // Olive
    '#283618', // Dark Green
    '#C9ADA7', // Beige
    '#F4ACB7', // Rose
    '#FFD6A5', // Peach
    '#CAFFBF', // Light Green
    '#9BF6FF', // Cyan
    '#BDB2FF', // Pastel Purple
];

// Function to get a color based on index
export const getCardColor = (index: number): string => {
    return CARD_COLORS[index % CARD_COLORS.length];
};
