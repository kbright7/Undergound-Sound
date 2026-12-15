
const form = document.getElementById("musicSurvey");
const artistSelect = document.getElementById("artist");
const otherArtistBox = document.getElementById("otherArtistBox");
const otherArtist = document.getElementById("otherArtist");
const results = document.getElementById("surveyResults");

const ratingSlider = document.getElementById("rating");
const ratingValue = document.getElementById("ratingValue");

// Show the Other Artist input
artistSelect.addEventListener("change", function() {

    if (artistSelect.value === "other") {
        otherArtistBox.hidden = false;
        otherArtist.required = true;
    } else {
        otherArtistBox.hidden = true;
        otherArtist.required = false;
        otherArtist.value = "";
    }

});

// Move the rating bubble
function updateRating() {

    const value = ratingSlider.value;
    const min = ratingSlider.min;
    const max = ratingSlider.max;

    const percent = (value - min) / (max - min) * 100;

    ratingValue.textContent = value;

    ratingValue.style.left =
        `calc(${percent}% + ${8 - percent * 0.16}px)`;

}

ratingSlider.addEventListener("input", updateRating);

updateRating();

// Submit survey
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const formData = new FormData(form);

    const favoriteArtist = artistSelect.value === "other"
        ? otherArtist.value
        : artistSelect.value;

    const album = formData.get("album");
    const genres = formData.getAll("genre");
    const rating = formData.get("rating");

    // Read the remaining survey fields here.

    // Display survey results
    results.textContent =
        "YOUR SURVEY RESULTS\n\n" +
        "Favorite Artist: " + favoriteArtist + "\n" +
        "Favorite Album: " + album + "\n" +
        "Favorite Genres: " + genres.join(", ") + "\n" +
        "Music Enjoyment: " + rating + "/10";

});

// Reset survey
form.addEventListener("reset", function() {

    otherArtistBox.hidden = true;
    otherArtist.required = false;
    results.textContent = "";

    setTimeout(updateRating, 0);

});
