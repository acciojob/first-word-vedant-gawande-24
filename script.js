
function firstWord(s) {
    // Remove leading and trailing spaces
    s = s.trim();

    // Return the first word
    return s.split(" ")[0];
}

// Do not change the code below
const s = prompt("Enter String:");
alert(firstWord(s));
