
// Get available traits and environments
const availableTraits = getAvailableTraits();
const availableEnvironments = getAvailableEnvironments();

// Generate trait checkboxes
function displayTraits() {
    for (let i = 0; i < availableTraits.length; i++) {
        let trait = availableTraits[i];

        let label = document.createElement("label");
        label.className = "trait-option";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "trait";
        checkbox.value = i;

        checkbox.addEventListener("change", updateTraitCount);

        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(trait.name));

        if (trait.category === "Physical") {
            document.getElementById("physical-traits").appendChild(label);
        } else {
            document.getElementById("abilities").appendChild(label);
        }
    }
}

// Generate environment radio buttons
function displayEnvironments() {
    for (let i = 0; i < availableEnvironments.length; i++) {
        let environment = availableEnvironments[i];

        let label = document.createElement("label");
        label.className = "environment-option";

        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "environment";
        radio.value = i;

        radio.addEventListener("change", function() {
            document.getElementById("environment-description").textContent =
                environment.description;
        });

        label.appendChild(radio);
        label.appendChild(document.createTextNode(environment.getName()));

        document.getElementById("environment-options").appendChild(label);
    }
}

// Update trait counter and enforce selection limit
function updateTraitCount() {
    let checkboxes = document.querySelectorAll('input[name="trait"]');
    let selected = document.querySelectorAll('input[name="trait"]:checked');

    document.getElementById("trait-count").textContent =
        selected.length + " / 5 traits selected";

    for (let checkbox of checkboxes) {
        checkbox.disabled = selected.length >= 5 && !checkbox.checked;
    }
}

// Create creature and run experiment
function runExperiment() {
    let name = document.getElementById("creature-name").value;
    let selectedTraits = document.querySelectorAll('input[name="trait"]:checked');
    let selectedEnvironment = document.querySelector('input[name="environment"]:checked');

    let error = document.getElementById("error-message");

    error.textContent = "";
    document.getElementById("results").hidden = true;

    // Check required inputs
    if (name.trim() === "") {
        error.textContent = "Please enter a creature name.";
        return;
    }

    if (selectedTraits.length === 0) {
        error.textContent = "Please select at least one trait.";
        return;
    }

    if (selectedEnvironment === null) {
        error.textContent = "Please select a habitat.";
        return;
    }

    // Create creature
    let creature = new Creature(name.trim());

    for (let checkbox of selectedTraits) {
        creature.addTrait(availableTraits[checkbox.value]);
    }

    let environment = availableEnvironments[selectedEnvironment.value];

    // Run experiment
    let experiment = new Experiment(creature, environment);
    let result = experiment.run();

    if (result === null) {
        error.textContent = "Unable to run experiment. Check your selections.";
        return;
    }

    displayResults(creature, environment, result);
}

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

// Reset the application
function resetExperiment() {
    document.getElementById("creature-name").value = "";

    let options = document.querySelectorAll(
        'input[type="checkbox"], input[type="radio"]'
    );

    for (let option of options) {
        option.checked = false;
        option.disabled = false;
    }

    document.getElementById("environment-description").textContent = "";
    document.getElementById("error-message").textContent = "";
    document.getElementById("results").hidden = true;

    updateTraitCount();
}

// Connect buttons to functions
document.getElementById("run-experiment").addEventListener("click", runExperiment);
document.getElementById("reset-experiment").addEventListener("click", resetExperiment);

// Initialize the application
displayTraits();
displayEnvironments();
updateTraitCount();
