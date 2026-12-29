// ========================================
// MNHS SSG E-VOTING SYSTEM
// Development Preview
// ========================================


// SAMPLE CANDIDATES
const candidates = [

    {
        name: "Alex Rivera",
        position: "President",
        party: "Mock Party A"
    },

    {
        name: "Jordan Santos",
        position: "President",
        party: "Mock Party B"
    },

    {
        name: "Sam Cruz",
        position: "Secretary",
        party: "Independent"
    }

];


// GET CANDIDATE CONTAINER
const candidateList = document.querySelector(
    "#candidateList"
);


// DISPLAY CANDIDATES
function displayCandidates() {

    candidateList.innerHTML = "";

    candidates.forEach((candidate) => {

        const card = document.createElement("article");

        card.className = "candidate";


        // CANDIDATE AVATAR
        const avatar = document.createElement("div");

        avatar.className = "avatar";

        avatar.textContent = candidate.name
            .split(" ")
            .map(word => word[0])
            .join("");


        // CANDIDATE NAME
        const name = document.createElement("h3");

        name.textContent = candidate.name;


        // CANDIDATE POSITION
        const position = document.createElement("b");

        position.textContent = candidate.position;


        // POLITICAL PARTY
        const party = document.createElement("p");

        party.textContent = candidate.party;


        // ADD CONTENT TO CARD
        card.append(
            avatar,
            name,
            position,
            party
        );


        // ADD CARD TO PAGE
        candidateList.appendChild(card);

    });

}


// DISPLAY ALL SAMPLE CANDIDATES
displayCandidates();


// STUDENT PORTAL PREVIEW
const previewDialog = document.querySelector(
    "#preview"
);

const loginButton = document.querySelector(
    "#login"
);

const startButton = document.querySelector(
    "#start"
);

const closeButton = document.querySelector(
    "#close"
);


// OPEN PREVIEW DIALOG
function openPreview() {

    previewDialog.showModal();

}


// CLOSE PREVIEW DIALOG
function closePreview() {

    previewDialog.close();

}


// LOGIN BUTTON
loginButton.addEventListener(
    "click",
    openPreview
);


// START VOTING BUTTON
startButton.addEventListener(
    "click",
    openPreview
);


// CLOSE BUTTON
closeButton.addEventListener(
    "click",
    closePreview
);


// CLOSE WHEN CLICKING OUTSIDE DIALOG
previewDialog.addEventListener(
    "click",
    (event) => {

        if (event.target === previewDialog) {

            closePreview();

        }

    }
);