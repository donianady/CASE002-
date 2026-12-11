function saveNotes(){
    const notes = 
    document.getElementById("detectiveNotes").value;
    document.getElementById("saveMessage").textContent = 
    notes.trim()?"Your theory has been recorded!":"Write something first!";
}
function filterSuspects(){
    const search = document
    .getElementById("searchSuspect")
    .value.toLowerCase();
    const suspects = document.querySelectorAll(".suspect-card");
    suspects.forEach(function(suspect) {
        const name = 
        suspect.textContent.toLowerCase();
        if(name.includes(search)) {
            suspect.style.display = "none";
        }
    });
}
function filterSuspects() {
  const search = document
    .getElementById("searchSuspect")
    .value.toLowerCase();

  const suspects = document.querySelectorAll(".suspect-card");

  suspects.forEach(function(suspect) {
    const name = suspect.textContent.toLowerCase();

    if (name.includes(search)) {
      suspect.style.display = "grid";
    } else {
      suspect.style.display = "none";
    }
  });
}