class Storage {
    static getCalorieLimit(defaultLimit = 2000) {
        let calorieLimit;

        if (localStorage.getItem('calorieLimit') === null) {
            calorieLimit = defaultLimit;
        } else {
            calorieLimit = +localStorage.getItem('calorieLimit');
        }

        return calorieLimit;
    }

    static setCalorieLimit(calorieLimit) {
        localStorage.setItem('calorieLimit', calorieLimit);
    }

    static getTotalCalories(defaultCalories = 0) {
        let totalCalories;

        if (localStorage.getItem('totalCalories') === null) {
            totalCalories = defaultCalories;
        } else {
            totalCalories = +localStorage.getItem('totalCalories');
        }

        return totalCalories;
    }

    static updateTotalCalories(calories) {
        localStorage.setItem('totalCalories', calories);
    }

    static getMeals() {
        let meals;

        if (localStorage.getItem('meals') === null) {
            meals = [];
        } else {
            meals = JSON.parse(localStorage.getItem('meals'));
        }

        return meals;
    }

    static saveMeal(meal) {
        const meals = Storage.getMeals();
        meals.push(meal);

        localStorage.setItem('meals', JSON.stringify(meals));
    }

    static removeMeal(id) {
        const meals = Storage.getMeals();
        meals.forEach((meal, index) => {
            if (meal.id === id) {
                meals.splice(index, 1);
            }
        });

        localStorage.setItem('meals', JSON.stringify(meals));
    }

    static getWorkout() {
        let workout;
        if (localStorage.getItem('workout') === null) {
            workout = [];
        } else {
            workout = JSON.parse(localStorage.getItem('workout'));
        }

        return workout;
    }

    static saveWorkout(workout) {
        const workouts = Storage.getWorkout();
        workouts.push(workout);

        localStorage.setItem('workout', JSON.stringify(workouts));
    }

    static removeWorkout(id) {
        let workouts = Storage.getWorkout();
        workouts = workouts.filter(workout => workout.id !== id);

        localStorage.setItem('workout', JSON.stringify(workouts));
    }

    static clearStorage() {
        localStorage.removeItem('totalCalories');
        localStorage.removeItem('meals');
        localStorage.removeItem('workouts');
    }
}

export default Storage;
