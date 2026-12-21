class ExperimentResult {
    constructor(score, rating, strengths, weaknesses, neutralTraits) {
        this.score = score;
        this.rating = rating;
        this.strengths = strengths;
        this.weaknesses = weaknesses;
        this.neutralTraits = neutralTraits;
    }

    getSummary() {
        return this.rating + " - " + this.score + "%";
    }
}

class Experiment {
    constructor(creature, environment) {
        this.creature = creature;
        this.environment = environment;
    }

    validate() {
        return this.creature != null &&
               this.creature.isValid() &&
               this.environment != null;
    }

    run() {
        if (!this.validate()) {
            return null;
        }

        let total = 0;
        let strengths = [];
        let weaknesses = [];
        let neutralTraits = [];

        // Evaluate each selected trait
        for (let trait of this.creature.traits) {
            let value = trait.getScore(this.environment);
            total += value;

            if (value > 0) {
                strengths.push(trait.name);
            } else if (value < 0) {
                weaknesses.push(trait.name);
            } else {
                neutralTraits.push(trait.name);
            }
        }

        // Convert the compatibility values to a percentage
        let average = total / this.creature.traits.length;
        let score = Math.round(50 + 25 * average);

        // Determine the adaptation rating
        let rating;

        if (score >= 85) {
            rating = "Excellent Adaptation";
        } else if (score >= 65) {
            rating = "Well Adapted";
        } else if (score >= 40) {
            rating = "Moderate Adaptation";
        } else if (score >= 20) {
            rating = "Poor Adaptation";
        } else {
            rating = "Unsuitable";
        }

        return new ExperimentResult(
            score,
            rating,
            strengths,
            weaknesses,
            neutralTraits
        );
    }
}
