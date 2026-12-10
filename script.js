let selectedSize = null;
let quantity = 1;
let cartItems = 0;

// Elementen van de productpagina
const sizeButtons = document.querySelectorAll(".size-button");
const quantityElement = document.getElementById("quantity");
const minusButton = document.getElementById("minus");
const plusButton = document.getElementById("plus");
const addToCartButton = document.getElementById("addToCart");
const cartCount = document.getElementById("cartCount");
const message = document.getElementById("message");

// Elementen van de vragenlijst
const onderzoekForm = document.getElementById("onderzoekForm");
const toelichting = document.getElementById("toelichting");
const onderzoekFeedback = document.getElementById("onderzoekFeedback");
const resultatenButton = document.getElementById("resultatenButton");
const resultatenPanel = document.getElementById("resultatenPanel");
const totaalAntwoorden = document.getElementById("totaalAntwoorden");
const voorkeurResultaten = document.getElementById("voorkeurResultaten");
const toelichtingResultaten = document.getElementById("toelichtingResultaten");
const resetResultaten = document.getElementById("resetResultaten");

// De antwoorden blijven bewaard in deze browser.
let antwoorden = [];
try {
    antwoorden = JSON.parse(localStorage.getItem("fishedAntwoorden")) || [];
} catch (error) {
    antwoorden = [];
}

const factoren = {
    prijs: "Prijs",
    kwaliteit: "Kwaliteit en staat",
    stijl: "Stijl en uitstraling",
    comfort: "Comfort en pasvorm",
    herkomst: "Herkomst en transparantie"
};

// Maat selecteren
sizeButtons.forEach(button => {
    button.addEventListener("click", () => {
        sizeButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        selectedSize = button.dataset.size;
        clearMessage();
    });
});

// Hoeveelheid aanpassen
minusButton.addEventListener("click", () => {
    if (quantity > 1) quantity--;
    updateQuantity();
});

plusButton.addEventListener("click", () => {
    if (quantity < 10) quantity++;
    updateQuantity();
});

function updateQuantity() {
    quantityElement.textContent = quantity;
}

// Product aan winkelmand toevoegen
addToCartButton.addEventListener("click", () => {
    if (!selectedSize) {
        showMessage("Kies eerst een maat.");
        return;
    }

    cartItems += quantity;
    cartCount.textContent = cartItems;
    cartCount.style.display = "flex";
    showMessage(`${quantity} × maat ${selectedSize} is toegevoegd aan je winkelmand.`);
});

function showMessage(text) {
    message.textContent = text;
}

function clearMessage() {
    message.textContent = "";
}

// Een bezoeker vult de korte vragenlijst in.
onderzoekForm.addEventListener("submit", event => {
    event.preventDefault();

    const gekozenFactor = document.querySelector('input[name="factor"]:checked');
    if (!gekozenFactor) {
        onderzoekFeedback.textContent = "Kies eerst wat jij het belangrijkst vindt.";
        return;
    }

    const factor = gekozenFactor.value;
    const extraAntwoord = toelichting.value.trim();

    antwoorden.push({
        factor: factor,
        toelichting: extraAntwoord
    });

    localStorage.setItem("fishedAntwoorden", JSON.stringify(antwoorden));

    // De reactie sluit aan op de voorkeur die de bezoeker heeft gekozen.
    const reacties = {
        prijs: "Je let vooral op de prijs. Dit shirt kost €14,99.",
        kwaliteit: "Je let vooral op kwaliteit en staat. Duidelijke informatie over de conditie kan je helpen kiezen.",
        stijl: "Je let vooral op stijl en uitstraling. Bekijk de productfoto om te zien of het shirt bij je past.",
        comfort: "Je let vooral op comfort en pasvorm. Je kunt bij dit shirt kiezen uit maat S, M en L.",
        herkomst: "Je let vooral op herkomst. Informatie over waar kleding vandaan komt en hoe het is hergebruikt kan helpen bij je keuze."
    };

    onderzoekFeedback.textContent = reacties[factor] + " Bedankt voor je antwoord!";
    onderzoekForm.reset();
    updateResultaten();
});

// De resultaten zijn verborgen totdat je op de knop drukt.
resultatenButton.addEventListener("click", () => {
    resultatenPanel.hidden = !resultatenPanel.hidden;
    resultatenButton.textContent = resultatenPanel.hidden
        ? "Bekijk onderzoeksresultaten"
        : "Verberg onderzoeksresultaten";
});

function updateResultaten() {
    const aantallen = {
        prijs: 0,
        kwaliteit: 0,
        stijl: 0,
        comfort: 0,
        herkomst: 0
    };

    antwoorden.forEach(antwoord => {
        if (aantallen[antwoord.factor] !== undefined) {
            aantallen[antwoord.factor]++;
        }
    });

    totaalAntwoorden.textContent = antwoorden.length + " ingevulde antwoorden";
    voorkeurResultaten.innerHTML = "";

    Object.keys(factoren).forEach(factor => {
        const regel = document.createElement("li");
        regel.textContent = factoren[factor] + ": " + aantallen[factor];
        voorkeurResultaten.appendChild(regel);
    });

    toelichtingResultaten.innerHTML = "";
    let aantalToelichtingen = 0;

    antwoorden.forEach(antwoord => {
        if (antwoord.toelichting) {
            const regel = document.createElement("li");
            regel.textContent = antwoord.toelichting;
            toelichtingResultaten.appendChild(regel);
            aantalToelichtingen++;
        }
    });

    if (aantalToelichtingen === 0) {
        const regel = document.createElement("li");
        regel.textContent = "Er zijn nog geen toelichtingen ingevuld.";
        toelichtingResultaten.appendChild(regel);
    }
}

// Alleen gebruiken om de testresultaten voor een nieuwe testronde te wissen.
resetResultaten.addEventListener("click", () => {
    if (confirm("Weet je zeker dat je alle testresultaten wilt wissen?")) {
        antwoorden = [];
        localStorage.removeItem("fishedAntwoorden");
        updateResultaten();
        onderzoekFeedback.textContent = "De testresultaten zijn gewist.";
    }
});

updateResultaten();
