
const colors = {
    light: {
        primary: "#555770",
        white: "#ffffff",
        black: "#000000",
        skyblueLight: "#d9e9f9",
        grey: "#757474",
        lightGrey: "#AEACAC",
        cream: "#fcfaf7",
    },
    dark: {
        primary: "#555770",
        white: "#ffffff",
        black: "#000000",
        skyblueLight: "#d9e9f9",
        grey: "#757474",
        lightGrey: "#AEACAC",
        cream: "#fcfaf7",
    }
}

export type ThemeColors = typeof colors[keyof typeof colors];
export default colors;