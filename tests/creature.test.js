const output = document.getElementById("testResults");

function test(name, condition) {
    if (condition) {
        output.textContent += "PASS: " + name + "\n";
    } else {
        output.textContent += "FAIL: " + name + "\n";
    }
}

// Test 1: Creature without traits
const creature1 = new Creature("Test Creature");

test("Creature without traits is invalid",
    creature1.isValid() === false);

// Test 2: Creature with a valid trait
creature1.addTrait(traits[0]);

test("Creature with a name and trait is valid",
    creature1.isValid() === true);

// Test 3: Maximum number of traits
const creature2 = new Creature("Test Creature");

for (let i = 0; i < 6; i++) {
    creature2.addTrait(traits[i]);
}

test("Creature cannot have more than five traits",
    creature2.traits.length === 5);

// Test 4: Trait compatibility score
test("Fur has a compatibility score of 1 in Forest",
    traits[0].getScore(environments[0]) === 1);

// Test 5: Experiment result
const experiment = new Experiment(creature1, environments[0]);
const result = experiment.run();

test("Experiment returns the correct compatibility score",
    result !== null && result.score === 75);