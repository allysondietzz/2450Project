// Display experiment results
function displayResults(creature, environment, result) {
    document.getElementById("result-creature-name").textContent = creature.name;

    document.getElementById("result-environment").textContent =
        "Habitat: " + environment.getName();

    document.getElementById("result-score").textContent = result.score + "%";
    document.getElementById("result-rating").textContent = result.rating;

    document.getElementById("score-bar").style.width = result.score + "%";

    displayList("result-strengths", result.strengths);
    displayList("result-weaknesses", result.weaknesses);
    displayList("result-neutral", result.neutralTraits);

    document.getElementById("results").hidden = false;

    document.getElementById("results").scrollIntoView({
        behavior: "smooth"
    });
}

// Display a list of result traits
function displayList(id, items) {
    let list = document.getElementById(id);
    list.innerHTML = "";

    if (items.length === 0) {
        let item = document.createElement("li");
        item.textContent = "None";
        list.appendChild(item);
        return;
    }

    for (let name of items) {
        let item = document.createElement("li");
        item.textContent = name;
        list.appendChild(item);
    }
}