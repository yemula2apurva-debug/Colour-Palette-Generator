
const palette = document.getElementById("palette");
const generateBtn = document.getElementById("generateBtn");
const randomBtn = document.getElementById("randomBtn");
const saveBtn = document.getElementById("saveBtn");
const savedPalettes = document.getElementById("savedPalettes");
const toast = document.getElementById("toast");

let currentColors = [];

function generateColor() {
    return "#" + Math.floor(Math.random() * 16777215)
        .toString(16).padStart(6, "0").toUpperCase();
}

function generatePalette() {
    currentColors = [];

    for (let i = 0; i < 5; i++) {
        currentColors.push(generateColor());
    }

    displayPalette();
}

function displayPalette() {
    palette.innerHTML = "";

    currentColors.forEach(color => {
        const card = document.createElement("div");
        card.className = "color-card";

        card.innerHTML = `
            <div class="color-box" style="background:${color}"></div>
            <div class="color-info">
                <h3>${color}</h3>
                <p>HEX COLOR</p>
            </div>
        `;

        card.querySelector(".color-box").addEventListener("click", () => {
            copyColor(color);
        });

        card.querySelector("h3").addEventListener("click", () => {
            copyColor(color);
        });

        palette.appendChild(card);
    });
}

async function copyColor(color) {
    try {
        await navigator.clipboard.writeText(color);
        showToast(color + " Copied!");
    } catch (error) {
        showToast("Copy unavailable. Use HTTPS or localhost.");
    }
}

function showToast(message) {
    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2000);
}

function savePalette() {
    if (currentColors.length === 0) return;

    let saved = JSON.parse(localStorage.getItem("palettes")) || [];

    saved.push([...currentColors]);

    localStorage.setItem("palettes", JSON.stringify(saved));

    displaySavedPalettes();
    showToast("Palette Saved Successfully!");
}

function displaySavedPalettes() {
    const saved = JSON.parse(localStorage.getItem("palettes")) || [];

    savedPalettes.innerHTML = "";

    if (saved.length === 0) {
        savedPalettes.innerHTML = "<p>No saved palettes yet.</p>";
        return;
    }

    saved.forEach((colors, index) => {
        const item = document.createElement("div");
        item.className = "saved-item";

        const colorBar = document.createElement("div");
        colorBar.className = "saved-colors";

        colors.forEach(color => {
            const block = document.createElement("span");
            block.style.background = color;
            colorBar.appendChild(block);
        });

        const title = document.createElement("p");
        title.textContent = "Palette #" + (index + 1);

        const loadButton = document.createElement("button");
        loadButton.textContent = "Load Palette";

        loadButton.addEventListener("click", () => {
            currentColors = [...colors];
            displayPalette();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            let updated = JSON.parse(localStorage.getItem("palettes")) || [];
            updated.splice(index, 1);
            localStorage.setItem("palettes", JSON.stringify(updated));
            displaySavedPalettes();
        });

        item.append(colorBar, title, loadButton, deleteButton);
        savedPalettes.appendChild(item);
    });
}

generateBtn.addEventListener("click", generatePalette);
randomBtn.addEventListener("click", generatePalette);
saveBtn.addEventListener("click", savePalette);

generatePalette();
displaySavedPalettes();
