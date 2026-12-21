class Trait {
    constructor(name, category, compatibility) {
        this.name = name;
        this.category = category;
        this.compatibility = compatibility;
    }

    getScore(env) {
        return this.compatibility[env.getName()];
    }
}

class Environment {
    constructor(name, description) {
        this.name = name;
        this.description = description;
    }

    getName() {
        return this.name;
    }
}

// Available environments
const environments = [
    new Environment("Forest", "A wooded habitat with plenty of vegetation and shelter."),
    new Environment("Desert", "A hot, dry habitat with limited water."),
    new Environment("Tundra", "A cold habitat with freezing temperatures."),
    new Environment("Ocean", "An underwater habitat with diverse marine life."),
    new Environment("Swamp", "A wet habitat with shallow water and dense vegetation.")
];

// Available physical traits and abilities
const traits = [
    new Trait("Fur", "Physical", {
        Forest: 1, Desert: -2, Tundra: 2, Ocean: -2, Swamp: 0
    }),

    new Trait("Scales", "Physical", {
        Forest: 0, Desert: 2, Tundra: -1, Ocean: 1, Swamp: 2
    }),

    new Trait("Feathers", "Physical", {
        Forest: 1, Desert: -1, Tundra: 2, Ocean: -1, Swamp: 0
    }),

    new Trait("Gills", "Physical", {
        Forest: -2, Desert: -2, Tundra: -2, Ocean: 2, Swamp: 2
    }),

    new Trait("Wings", "Physical", {
        Forest: 2, Desert: 1, Tundra: 0, Ocean: -2, Swamp: 1
    }),

    new Trait("Webbed Feet", "Physical", {
        Forest: 0, Desert: -1, Tundra: -1, Ocean: 2, Swamp: 2
    }),

    new Trait("Speed", "Ability", {
        Forest: 1, Desert: 2, Tundra: 1, Ocean: 0, Swamp: 0
    }),

    new Trait("Strength", "Ability", {
        Forest: 1, Desert: 0, Tundra: 1, Ocean: 1, Swamp: 1
    }),

    new Trait("Camouflage", "Ability", {
        Forest: 2, Desert: 1, Tundra: 1, Ocean: 1, Swamp: 2
    }),

    new Trait("Night Vision", "Ability", {
        Forest: 2, Desert: 1, Tundra: 0, Ocean: 1, Swamp: 2
    }),

    new Trait("Heat Resistance", "Ability", {
        Forest: 0, Desert: 2, Tundra: -1, Ocean: 0, Swamp: 1
    })
];
