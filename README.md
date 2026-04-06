# Anti-Procrastination Timer

A modern productivity web app built with HTML, CSS, and JavaScript to help users stay focused on a task, complete timed work sessions, and avoid distractions.

## Overview

Anti-Procrastination Timer is a Pomodoro-style focus tool with a dark interface, custom session length support, persistent completed-session tracking, and an anti-distraction rule that resets the timer if the user switches tabs during an active session.

## Features

- Clean dark-themed interface with a centered layout
- Task input for the current focus goal
- Custom timer duration in minutes
- Live countdown in `MM:SS` format
- Start, Pause, and Reset controls
- Session completion counter saved with `localStorage`
- Alert and sound when a focus session finishes
- Anti-procrastination tab detection using the `visibilitychange` event
- Automatic timer reset when the user leaves the tab during an active session
- Responsive layout for desktop and mobile
- Subtle timer update animation

## How It Works

1. Enter the task you want to focus on.
2. Set a session length in minutes, or keep the default `25`.
3. Press `Start` to begin the countdown.
4. If the timer reaches `00:00`, the app:
   - plays a short sound
   - shows a `Session Complete!` alert
   - increases the completed sessions count
5. If you switch tabs while the timer is running, the app:
   - stops the current session
   - resets the timer to the selected duration
   - shows the warning message: `Stop procrastinating and get back to work`
6. When you return to the tab, the app shows: `Welcome back. Stay focused.`

## Project Structure

```text
Anti-procastination timer/
|-- index.html
|-- styles.css
|-- script.js
|-- README.md
```

## File Details

### `index.html`

Contains the structure of the app, including:

- title and timer icon
- task input
- custom duration input
- timer display
- control buttons
- focus status and completed session count

### `styles.css`

Contains the visual styling for the app, including:

- dark theme colors
- sharp-edged card layout
- responsive design rules
- button styles
- timer animation

### `script.js`

Contains all interactive behavior, including:

- countdown timer logic
- pause and reset actions
- custom duration handling
- session count persistence with `localStorage`
- tab-switch detection and reset behavior
- completion sound playback

## Running the Project

No build tools or dependencies are required.

1. Open [index.html](./index.html) in any modern browser.
2. Enter a task and optional custom session length.
3. Start focusing.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- `localStorage`
- `setInterval`
- `visibilitychange`
- Web Audio API

## Notes

- The completed session count persists after refresh using browser storage.
- The custom duration must be at least `1` minute.
- If the duration input is invalid, the app falls back to `25` minutes.
- Browser autoplay rules may affect sound behavior in some environments until the user interacts with the page.

## Future Improvements

- Add break sessions and long-break cycles
- Add keyboard shortcuts
- Save the current task between refreshes
- Add optional desktop notifications for session completion
- Add progress history or daily statistics

## License

This project is available for personal and educational use.
