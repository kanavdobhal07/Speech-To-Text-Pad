// Recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = true;

//Elements
const textarea = document.querySelector("textarea");
const notes = document.querySelector(".notes");

// Buttons
const startBtn = document.querySelector(".start");
const pauseBtn = document.querySelector(".pause");
const resumeBtn = document.querySelector(".resume");
const saveBtn = document.querySelector(".save");
const discardBtn = document.querySelector(".discard");


// Button Event Listeners
startBtn.addEventListener("click", function () {
    startBtn.style.display = "none";
    pauseBtn.style.display = "flex";
    recognition.start();
    recognition.onresult = (event) => {
        const index = event.resultIndex;
        const speech = event.results[index][0].transcript;
        textarea.innerText = textarea.value + speech;
    }
})

pauseBtn.addEventListener("click", function () {
    pauseBtn.style.display = "none";
    resumeBtn.style.display = "flex";
    saveBtn.style.display = "flex";
    discardBtn.style.display = "flex";
    recognition.stop();
})

resumeBtn.addEventListener("click", function () {
    resumeBtn.style.display = "none";
    saveBtn.style.display = "none";
    discardBtn.style.display = "none";
    pauseBtn.style.display = "flex";
    textarea.innerText = textarea.value + " ";
    recognition.start();
    recognition.onresult = (event) => {
        const index = event.resultIndex;
        const speech = event.results[index][0].transcript;
        textarea.innerText = textarea.value + speech;
    }
})

saveBtn.addEventListener("click", function () {
    saveBtn.style.display = "none";
    resumeBtn.style.display = "none";
    discardBtn.style.display = "none";
    startBtn.style.display = "flex";
    if (textarea.value != "") {
        const note = document.createElement("textarea");
        note.innerText = textarea.value;
        note.classList.add("note");
        notes.appendChild(note);
        textarea.innerText = "";
        //stroring
        notesArr.push(note.value);
        localStorage.setItem("notes", JSON.stringify(notesArr));
    }
})

discardBtn.addEventListener("click", function () {
    saveBtn.style.display = "none";
    resumeBtn.style.display = "none";
    discardBtn.style.display = "none";
    startBtn.style.display = "flex";
    textarea.innerText = "";
})


//Local Storage
let notesArr = JSON.parse(localStorage.getItem("notes"));
if (notesArr === null) {
    notesArr = [];
}
notesArr.forEach(function (content) {
    const note = document.createElement("textarea");
    note.innerText = content;
    note.classList.add("note");
    notes.appendChild(note);
})