# Pixel Whisk Core Framework v1.0

A modular, attribute-based component framework for Webflow projects.

---

## 🚀 Usage

### 1. Add Component Attribute in Webflow

Example for empty-check:

<div pw-component="empty-check"
     pw-empty="section"
     pw-item="item"></div>

### 2. Local Development

- Edit component files inside /components/
- Run “npm run dev” to rebuild pw.min.js
- Paste generated pw.min.js inside Webflow → Custom Code

### 3. Manual Init (Optional)

PW.init("empty-check", {
  section: ".service-list",
  item: ".service-item"
});

---

## 📁 Folder Structure

pw-core/
  components/
  utils/
  core/
  pw.js
  pw.min.js
  README.md

---

## ✨ Features

- Auto-init via attributes
- Manual init for advanced usage
- Component registration system
- Utility functions
- Easy to scale across projects

---

## 🧩 Creating New Components

1. Copy empty-check.js  
2. Replace class name  
3. Register it using:

registerComponent("slider", SliderComponent);

4. Use attributes like:

pw-component="slider"
pw-slider="wrapper"
pw-slide="item"

5. Done!
