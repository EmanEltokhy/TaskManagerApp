# React Native Task List App

A simple React Native task management app with **swipeable task items**, **toggleable completion**, and **custom bottom safe area color**.

---

## Features

- Display tasks with title, description, and creation date.
- Mark tasks as **completed** or **not completed**.
- **Swipe left** to reveal a **delete button**.
- **Safe area aware** UI, including custom-colored bottom bar for iPhone X+ devices.
- Animated delete icon on swipe.

---

## Screenshots

![TaskItem Screenshot](screenshot.png) <!-- Replace with your screenshot -->

---

## Installation

1. **Clone the repository:**

```bash
git clone https://github.com/yourusername/react-native-tasklist.git
cd TaskManagerApp
```

2. **Install dependencies:**

```bash
npm install
# or
yarn install
```

3. **Install Expo CLI (if not already):**

```bash
npm install -g expo-cli
```

4. **Run the app:**

```bash
expo start
```

---

## Usage

- **Toggle task completion:** Tap the checkbox on the left.  
- **Delete a task:** Swipe the task left and press the trash icon.  
- **Safe area:** The bottom safe area is colored and adapts to iOS devices with home indicators.

---

## Components

### `TaskItem`

Props:

| Prop         | Type                       | Description                              |
| ------------ | -------------------------- | ---------------------------------------- |
| `task`       | `Task`                     | Task object containing title, description, completed, and createdAt |
| `toggleTask` | `(id: string) => void`     | Function to toggle task completion       |
| `deleteTask` | `(id: string) => void`     | Function to delete a task                |

Example `Task` type:

```ts
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
}
```

---

## Dependencies

- `react-native-gesture-handler` – for swipe gestures
- `@expo/vector-icons` – for icons (checkbox & trash)
- `react-native-safe-area-context` – for bottom safe area handling
- `react-native` – core framework

