
const colors = {
    light: {
        primary: "#555770",
        buttonColor: "#595959",
        background: "#efefef",
        logoBackground: "#2f303f",
        roleIconBackground: "#D8DDE6",
        option1: "#FFD88D",
        option2: "#E3EDFC",
        option3: "#0DBA70",
        white: "#ffffff",
        black: "#000000",
        skyblueLight: "#d9e9f9",
        grey: "#757474",
        superLightGrey: "#F5F6F9",
        lightGrey: "#AEACAC",
    },
    dark: {
        primary: "#555770",
        background: "#efefef",
        logoBackground: "#2f303f",
        roleIconBackground: "#D8DDE6",
        buttonColor: "#595959",
        option1: "#FFD88D",
        option2: "#E3EDFC",
        option3: "#0DBA70",
        white: "#ffffff",
        black: "#000000",
        skyblueLight: "#d9e9f9",
        grey: "#757474",
        superLightGrey: "#F5F6F9",
        lightGrey: "#AEACAC",
    }
}

export type ThemeColors = typeof colors[keyof typeof colors];
export default colors;