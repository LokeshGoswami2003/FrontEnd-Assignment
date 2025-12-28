# 📱 Instagram Stories (Mobile Only)

A simplified implementation of the Instagram Stories feature built with React.  
The focus of this project is on **UI behavior and interactions**, not backend logic or data persistence.

---

## 🚀 Features

- Mobile-only UI
- Horizontally scrollable story thumbnails
- Fullscreen story viewer
- Tap left/right to navigate between stories
- Auto-advance to next story after 5 seconds
- Loading indicator while images load
- Instagram-style progress bar
- Smooth fade transition between stories
- Stories fetched from an external JSON file

---

## 🛠 Tech Stack

- React (Vite)
- JavaScript
- CSS (no UI libraries)
- No external libraries for core functionality

---

## 📂 Project Structure

├── public
│ └── stories.json
├── src
│ ├── components
│ │ ├── StoryList.jsx
│ │ └── StoryViewer.jsx
│ ├── App.jsx
│ ├── main.jsx
│ └── styles.css

---

## 📄 stories.json (Mock Data)

Stories are loaded from a local JSON file placed in the `public` folder to simulate an API response.

Example:

```json
[
  { "id": 1, "image": "https://picsum.photos/id/1011/400/700" },
  { "id": 2, "image": "https://picsum.photos/id/1012/400/700" }
]


▶️ Run Locally
npm install
npm run dev
```
