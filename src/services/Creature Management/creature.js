class Creature {
    constructor(name) {
        this.name = name;
        this.traits = [];
    }

    addTrait(trait) {
        if (this.traits.length >= 5) {
            return false;
        }

        if (this.traits.includes(trait)) {
            return false;
        }

        this.traits.push(trait);
        return true;
    }

    removeTrait(trait) {
        this.traits = this.traits.filter(t => t !== trait);
    }

    isValid() {
        return this.name.trim() !== "" &&
               this.traits.length >= 1 &&
               this.traits.length <= 5;
    }
}

function getAvailableTraits() {
    return traits;
}

function getAvailableEnvironments() {
    return environments;
}