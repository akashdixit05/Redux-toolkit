# Redux Toolkit Practice: Simple Counter App 🔢

This project is a hands-on exercise created for the purpose of learning and understanding the fundamentals of state management in React using **Redux Toolkit**. It's a basic counter application that demonstrates how to set up and use the essential features of Redux Toolkit in a clear and simple way.

---

## ✨ Features

The application has four simple functionalities:
* **Increment:** Adds 1 to the count.
* **Decrement:** Subtracts 1 from the count.
* **Reset:** Resets the count to zero.
* **Increment by Amount:** Adds a user-defined number to the count.

---

## 🧠 What This Project Helps You Understand

This repository is a great reference for grasping these core Redux Toolkit concepts:

#### **1. `createSlice`**
The `feature/Counterslice.js` file shows how `createSlice` simplifies the Redux process. It automatically:
* Creates **reducers** to handle state changes.
* Generates **action creators** for each reducer (e.g., `increment()`).
* Defines the **initial state** for the slice.

#### **2. `configureStore`**
In `app/store.js`, you can see how `configureStore` sets up the main Redux store and combines all the different slices (in this case, just the `counter` slice) into a single state tree.

#### **3. Connecting React with Redux**
The `App.jsx` file demonstrates how to make React components interact with the Redux store:
* **`useSelector`**: A hook used to **read data** from the store. We use it to get the current `count` value.
* **`useDispatch`**: A hook used to **send (or "dispatch") actions** to the store to trigger state updates.

#### **4. Actions with a `payload`**
The `incrementbyamt` action shows how to pass data from your component to a reducer. The value you pass inside the action (e.g., `dispatch(incrementbyamt(10))`) becomes the `action.payload` inside the reducer function.

---

## 📂 Code Breakdown

* `src/feature/Counterslice.js`: This is the **"slice"** of state for our counter. It contains all the logic for how the counter's value can be changed.
* `src/app/store.js`: This is the **central store** for the entire application. It holds all the state from every slice.
* `src/App.jsx`: This is the **React component** that displays the UI and allows the user to interact with the application by dispatching actions.

---

## 🚀 How to Run This Project

To get this project running on your local machine, follow these steps.

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
    ```

2.  **Navigate into the project folder:**
    ```bash
    cd your-repo-name
    ```

3.  **Install the necessary dependencies:**
    ```bash
    npm install
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```
The app should now be running in your browser!
