# Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript.

## Features

- 🎨 Modern and beautiful design
- 📱 Fully responsive (mobile-friendly)
- ⚡ Smooth animations and transitions
- 🎯 Easy to customize with your resume details
- 🚀 Fast and lightweight

## How to Use

1. **Open `data.js`** - This is where you'll add all your resume information
2. **Update the following sections:**

### Personal Information
```javascript
personal: {
    name: "Your Name",
    title: "Your Job Title",
    description: "Your tagline",
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    location: "Your City, Country"
}
```

### About Section
- Update `paragraph1` and `paragraph2` with your bio
- Update the stats (number and label) to match your achievements

### Skills
Add or modify skills in the `skills` array:
```javascript
{ name: "Skill Name", icon: "fab fa-icon-class", level: 90 }
```
- `name`: Your skill name
- `icon`: Font Awesome icon class (e.g., "fab fa-react")
- `level`: Proficiency level (0-100)

### Projects
Add your projects in the `projects` array:
```javascript
{
    title: "Project Name",
    description: "Project description",
    tags: ["Tag1", "Tag2"],
    liveUrl: "https://your-project-url.com",
    githubUrl: "https://github.com/your-username/project"
}
```

### Social Links
Update your social media links:
```javascript
social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
    instagram: "https://instagram.com/yourusername"
}
```

## Running the Portfolio

Simply open `index.html` in your web browser. No build process or server required!

## File Structure

```
portfolio/
├── index.html      # Main HTML file
├── styles.css      # All styling
├── script.js       # JavaScript functionality
├── data.js         # Your resume data (UPDATE THIS!)
└── README.md       # This file
```

## Customization

- **Colors**: Edit the CSS variables in `styles.css` (lines 4-10)
- **Fonts**: Change the font-family in `styles.css` (line 13)
- **Layout**: Modify the grid layouts in the CSS file

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge)

## License

Free to use for personal and commercial projects.

