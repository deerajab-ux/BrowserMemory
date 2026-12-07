const creatureText = document.getElementById("creature");

const save = document.getElementById("saveButton");

const load = document.getElementById("loadButton");

const clear = document.getElementById("clearButton");

const message = document.getElementById("resultsMessage");

const CREATURE_KEY = "favoriteCreature";

function saveCreature()
{
    if (creatureText.value === "")
    {
        message.innerText = "Please enter a Mythological creature in the box.";
    }
    else 
    {
        localStorage.setItem(CREATURE_KEY, creatureText.value);
        message.innerText = "The page has saved your input!";
    }
}

function loadCreature()
{
    const savedCreature = localStorage.getItem(CREATURE_KEY);

    if (savedCreature === null)
    {
        message.innerText = "You have no saved creatures";
    }
    else 
    {
        creatureText.value = savedCreature;
        message.innerText = "Your creature was loaded"
    }
}

function clearCreature()
{
    localStorage.removeItem(CREATURE_KEY);
    creatureText.value = "";
    message.innerText = "Your creatures have been cleared";
}

save.addEventListener("click", saveCreature);
clear.addEventListener("click", clearCreature);
load.addEventListener("click", loadCreature);