const keys = "asdfghjkl";
let resetTimer;

document.addEventListener("keydown", (event) => {
    for (let key in keys) {
        let keyDiv = document.querySelector(`div[data-key="${keys[key].toUpperCase().charCodeAt(0)}"]`);
        let sound = document.querySelector(`audio[data-key="${keys[key].toUpperCase().charCodeAt(0)}"]`);
        if (event.key === keys[key]) {
            clearTimeout(resetTimer);
            keyDiv.classList.add("flash");
            sound.currentTime = 0;
            sound.play();
            resetTimer = setTimeout(() => {
                keyDiv.classList.remove('flash');
            }, 150);
        }
    }
})