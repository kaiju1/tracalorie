import Storage from './Storage';

class CalorieTracker {
    // Private property
    #calorieLimit;
    #totalCalories;
    #meals;
    #workouts;

    constructor() {
        this.#calorieLimit = Storage.getCalorieLimit();
        this.#totalCalories = Storage.getTotalCalories(0);
        this.#meals = Storage.getMeals();
        this.#workouts = Storage.getWorkout();

        this.#displayCaloriesLimit();
        this.#displayCaloriesTotal();
        this.#displayCaloriesConsumed();
        this.#displayCaloriesBurned();
        this.#displayCaloriesRemaining();
        this.#displayCaloriesProgress();

        document.querySelector('#limit').value = this.#calorieLimit;
    }

    addMeal(meal) {
        this.#meals.push(meal);
        this.#totalCalories += meal.calories;
        Storage.updateTotalCalories(this.#totalCalories);
        Storage.saveMeal(meal);
        this.#displayNewMeal(meal);
        this.#render();
    }

    addWorkout(workout) {
        this.#workouts.push(workout);
        this.#totalCalories -= workout.calories;
        Storage.saveWorkout(workout);
        this.#displayNewWorkout(workout);
        this.#render();
    }

    removeMeal(id) {
        const index = this.#meals.findIndex(meal => {
            return meal.id === id;
        });

        if (index !== -1) {
            const meal = this.#meals[index];
            this.#totalCalories -= meal.calories;
            this.#meals.splice(index, 1);
            Storage.removeMeal(id);
            this.#render();
        }
    }

    removeWorkout(id) {
        const index = this.#workouts.findIndex(workout => {
            return workout.id === id;
        });

        if (index !== -1) {
            const workout = this.#workouts[index];
            console.log(workout.calories);
            this.#totalCalories += workout.calories;
            Storage.updateTotalCalories(this.#totalCalories);
            this.#workouts.splice(index, 1);
            Storage.removeWorkout(id);
            this.#render();
        }
    }

    reset() {
        this.#calorieLimit = 2000;
        this.#totalCalories = 0;
        this.#meals = [];
        this.#workouts = [];
        this.#render();
        Storage.clearStorage();
    }

    setDailyLimit(limit) {
        this.#calorieLimit = limit;
        Storage.setCalorieLimit(limit);
        this.#displayCaloriesLimit();
        this.#render();
    }

    loadItems() {
        this.#meals.forEach(meal => {
            this.#displayNewMeal(meal);
        });

        this.#workouts.forEach(workout => {
            this.#displayNewWorkout(workout);
        });
    }

    // Private Methods //

    #displayCaloriesTotal() {
        const totalCaloriesEl = document.querySelector('#calories-total');
        totalCaloriesEl.textContent = this.#totalCalories;
    }

    #displayCaloriesLimit() {
        const calorieLimitEl = document.querySelector('#calories-limit');
        calorieLimitEl.textContent = this.#calorieLimit;
    }

    #displayCaloriesConsumed() {
        const caloriesConsumedEl = document.querySelector('#calories-consumed');
        const consumed = this.#meals.reduce((total, meal) => {
            return total + meal.calories;
        }, 0);

        caloriesConsumedEl.textContent = consumed;
    }

    #displayCaloriesRemaining() {
        const caloriesRemainingEl = document.querySelector(
            '#calories-remaining',
        );

        const remaining = this.#calorieLimit - this.#totalCalories;

        caloriesRemainingEl.textContent = remaining;

        if (remaining < 0) {
            caloriesRemainingEl.parentElement.parentElement.classList.remove(
                'bg-light',
            );
            caloriesRemainingEl.parentElement.parentElement.classList.add(
                'bg-danger',
            );
        } else {
            caloriesRemainingEl.parentElement.parentElement.classList.remove(
                'bg-danger',
            );
            caloriesRemainingEl.parentElement.parentElement.classList.add(
                'bg-light',
            );
        }
    }

    #displayCaloriesBurned() {
        const caloriesBurnedEl = document.querySelector('#calories-burned');
        const burned = this.#workouts.reduce((total, workout) => {
            return total + workout.calories;
        }, 0);

        caloriesBurnedEl.textContent = burned;
    }

    #displayCaloriesProgress() {
        const progressEl = document.querySelector('#calorie-progress');
        const percentage = (this.#totalCalories / this.#calorieLimit) * 100;
        const width = Math.min(percentage, 100);
        progressEl.style.width = `${width}%`;

        if (width >= 100) {
            progressEl.classList.add('bg-danger');
            progressEl.classList.remove('bg-sucess');
        } else {
            progressEl.classList.remove('bg-danger');
            progressEl.classList.add('bg-sucess');
        }
    }

    #displayNewMeal(meal) {
        const mealsEl = document.querySelector('#meal-items');
        const mealEl = document.createElement('div');
        mealEl.classList.add('card', 'my-2');
        mealEl.setAttribute('data-id', meal.id);
        mealEl.innerHTML = `
            <div class="card-body">
                <div class="d-flex align-items-center justify-content-between">
                    <h4 class="mx-1">${meal.name}</h4>
                    <div class="fs-1 bg-primary text-white text-center rounded-2 px-2 px-sm-5">
                      ${meal.calories}
                    </div>
                    <button class="delete btn btn-danger btn-sm mx-2">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>
      `;

        mealsEl.append(mealEl);
    }

    #displayNewWorkout(workout) {
        const workoutsEl = document.querySelector('#workout-items');
        const workoutEl = document.createElement('div');
        workoutEl.classList.add('card', 'my-2');
        workoutEl.setAttribute('data-id', workout.id);
        workoutEl.innerHTML = `
        <div class="card-body">
            <div class="d-flex align-items-center justify-content-between">
                <h4 class="mx-1">${workout.name}</h4>
                  <div class="fs-1 bg-secondary text-white text-center rounded-2 px-2 px-sm-5">${workout.calories}</div>
                    <button class="delete btn btn-danger btn-sm mx-2">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
              </div>
        </div>
    `;

        workoutsEl.append(workoutEl);
    }

    #render() {
        this.#displayCaloriesTotal();
        this.#displayCaloriesConsumed();
        this.#displayCaloriesBurned();
        this.#displayCaloriesRemaining();
        this.#displayCaloriesProgress();
    }
}

export default CalorieTracker;
