const form = document.getElementById("musicForm");
const musicContainer = document.getElementById("musicContainer");

let songs = JSON.parse(localStorage.getItem("songs")) || [];

displaySongs();

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("songTitle").value;
    const artist = document.getElementById("artistName").value;
    const audio = document.getElementById("audioLink").value;

    const song = {
        title,
        artist,
        audio
    };

    songs.push(song);

    localStorage.setItem(
        "songs",
        JSON.stringify(songs)
    );

    displaySongs();

    form.reset();
});

function displaySongs() {

    musicContainer.innerHTML = "";

    songs.forEach((song, index) => {

        const card = document.createElement("div");
        card.classList.add("music-card");

        card.innerHTML = `
            <h3>${song.title}</h3>
            <p>${song.artist}</p>

            <audio controls>
                <source src="${song.audio}" type="audio/mpeg">
            </audio>

            <br><br>
            
            
        `;

        musicContainer.appendChild(card);
    });
}

function deleteSong(index) {

    songs.splice(index, 1);

    localStorage.setItem(
        "songs",
        JSON.stringify(songs)
    );

    displaySongs();
}

/* <button onclick="deleteSong(${index})">
                Delete
            </button>  */
