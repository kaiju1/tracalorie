import '@fortawesome/fontawesome-free/js/all';
import { Modal, Collapse } from 'bootstrap';

import CalorieTracker from './Tracker';
import { Meal, Workout } from './Item';

import './css/bootstrap.css';
import './css/styles.css';

class App {
    #tracker;

    constructor() {
        this.#tracker = new CalorieTracker();

        this.mealForm = document.querySelector('#meal-form');
        this.mealItems = document.querySelector('#meal-items');

        this.workoutForm = document.querySelector('#workout-form');
        this.workoutItems = document.querySelector('#workout-items');

        this.filterMeals = document.querySelector('#filter-meals');
        this.filterWorkouts = document.querySelector('#filter-workouts');

        this.resetBtn = document.querySelector('#reset');

        this.limitForm = document.querySelector('#limit-form');

        // Events //

        this.mealForm.addEventListener('submit', e => this.#newItem(e, 'meal'));
        this.mealItems.addEventListener('click', e =>
            this.#itemRemove(e, 'meal'),
        );

        this.workoutForm.addEventListener('submit', e =>
            this.#newItem(e, 'workout'),
        );
        this.workoutItems.addEventListener('click', e =>
            this.#itemRemove(e, 'workout'),
        );

        this.filterMeals.addEventListener('keyup', e =>
            this.#filterItems(e, 'meal'),
        );

        this.filterWorkouts.addEventListener('keyup', e =>
            this.#filterItems(e, 'workout'),
        );

        this.resetBtn.addEventListener('click', () => this.#resetUI());

        this.limitForm.addEventListener('submit', e => this.#setDailyLimit(e));

        this.#tracker.loadItems();
    }

    // Private Methods

    #newItem(e, type) {
        e.preventDefault();

        const name = document.querySelector(
            `${type === 'meal' ? '#meal-name' : '#workout-name'}`,
        );
        const calories = document.querySelector(
            `${type === 'meal' ? '#meal-calories' : '#workout-calories'}`,
        );

        // Validations

        if (name.value === '' || calories.value === '') {
            alert('Please fill in all fields');
            return;
        }

        if (type === 'meal') {
            const meal = new Meal(name.value, +calories.value);
            this.#tracker.addMeal(meal);
        } else {
            const workout = new Workout(name.value, +calories.value);
            this.#tracker.addWorkout(workout);
        }

        // Reset UI

        name.value = '';
        calories.value = '';

        const collapse = document.querySelector(
            `#collapse-${type === 'meal' ? 'meal' : 'workout'}`,
        );
        const bsCollapse = new Collapse(collapse, {
            toggle: true,
        });
    }

    #itemRemove(e, type) {
        if (
            e.target.classList.contains('delete') ||
            e.target.classList.contains('fa-xmark')
        ) {
            if (confirm('Are you sure?')) {
                const id = e.target.closest('.card').getAttribute('data-id');

                type === 'meal'
                    ? this.#tracker.removeMeal(id)
                    : this.#tracker.removeWorkout(id);

                e.target.closest('.card').remove();
            }
        }
    }

    #filterItems(e, type) {
        const text = e.target.value.toLowerCase();
        const cards = document.querySelectorAll(
            `#${type === 'meal' ? 'meal' : 'workout'}-items .card`,
        );

        cards.forEach(card => {
            const name =
                card.firstElementChild.firstElementChild.textContent.toLowerCase();

            card.style.display = name.includes(text) ? 'flex' : 'none';
        });
    }

    #resetUI() {
        this.#tracker.reset();
        this.mealItems.innerHTML = '';
        this.workoutItems.innerHTML = '';
        this.filterMeals.value = '';
        this.filterWorkouts.value = '';
    }

    #setDailyLimit(e) {
        e.preventDefault();

        const limit = document.querySelector('#limit');

        if (limit.value === '') {
            alert('Please add a limit');
            return;
        }

        this.#tracker.setDailyLimit(+limit.value);

        limit.value = '';

        const modalEl = document.querySelector('#limit-modal');
        const modal = Modal.getInstance(modalEl);
        modal.hide();
    }
}

const app = new App();
