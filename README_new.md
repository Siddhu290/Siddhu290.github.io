# AI & Machine Learning Portfolio

A modern, visually stunning developer portfolio website showcasing AI, machine learning, and software development projects. Built with HTML, Tailwind CSS, JavaScript, Three.js, and GSAP for immersive animations.

## 🚀 Features

### Core Features
- **3D Animated Hero Section** - Interactive Three.js background with particle effects
- **Dynamic GitHub Integration** - Real-time project fetching from GitHub API
- **Responsive Design** - Mobile-first approach with beautiful animations
- **Dark/Light Mode** - Seamless theme switching with system preference detection
- **Typing Animation** - Showcase skills with smooth typing effects

### Pages & Sections
- **Home** - Hero section with 3D animations and call-to-action
- **About** - Personal introduction with tech stack visualization
- **Projects** - Dynamic GitHub repository showcase
- **Detailed Projects** - Comprehensive project details and case studies
- **AI Projects** - Featured AI/ML projects with detailed descriptions
- **Blog** - Technical articles and insights
- **Contact** - Professional contact form with validation

### Technical Highlights
- **Real GitHub Data** - Fetches actual repositories from github.com/Siddhu290
- **Enhanced Descriptions** - AI-powered project descriptions and categorization
- **Performance Optimized** - Lazy loading and efficient animations
- **SEO Friendly** - Proper meta tags and semantic HTML structure

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup and accessibility
- **Tailwind CSS** - Utility-first styling framework
- **JavaScript ES6+** - Modern JavaScript features and modules
- **Three.js** - 3D graphics and animations
- **GSAP** - Professional animations and transitions
- **Typed.js** - Smooth typing animations

### Integrations
- **GitHub API** - Real-time repository data
- **Font Awesome** - Professional iconography
- **Google Fonts** - Custom typography (Space Grotesk)

## 📁 Project Structure

```
portfolio/
├── index.html              # Main homepage
├── projects.html           # Detailed projects showcase
├── blog.html              # Technical blog posts
├── contact.html           # Contact form and information
├── styles.css             # Custom styles and animations
├── js/
│   ├── main.js           # Application entry point
│   ├── theme.js          # Dark/light mode functionality
│   ├── navigation.js     # Navigation and mobile menu
│   ├── animations.js     # GSAP animations and typing effects
│   ├── three-scene.js    # Three.js 3D scene setup
│   └── github-api.js     # GitHub API integration
├── package.json          # Project dependencies
├── LICENSE              # MIT License
└── README.md           # Project documentation
```

## 🎨 Key Projects Showcased

### MoodMate AI Platform
- **AI-powered emotional intelligence platform**
- Text sentiment analysis + facial expression recognition
- Real-time mood tracking and empathetic responses
- Technologies: JavaScript, Machine Learning, Computer Vision

### Machine Learning Collection
- **Comprehensive ML algorithms and implementations**
- Supervised and unsupervised learning models
- Practical applications and educational resources
- Technologies: Python, Jupyter Notebook, Data Science

### Hand Gesture Recognition
- **Computer vision project for accessibility**
- Real-time hand tracking using OpenCV
- Interactive applications and gesture classification
- Technologies: Python, OpenCV, Machine Learning

### Personal Finance Tracker
- **Smart financial management application**
- Budget tracking and expense categorization
- AI-powered insights and recommendations
- Technologies: HTML, CSS, JavaScript

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (Python, Node.js, or VS Code Live Server)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Siddhu290/portfolio.git
cd portfolio
```

2. **Start a local server**

Using Python:
```bash
python -m http.server 8000
```

Using Node.js:
```bash
npx serve .
```

Using VS Code Live Server:
- Install Live Server extension
- Right-click on index.html → "Open with Live Server"

3. **Open in browser**
```
http://localhost:8000
```

## 🎯 Features in Detail

### GitHub Integration
- **Real-time data fetching** from GitHub API
- **Intelligent project prioritization** based on activity and stars
- **Enhanced descriptions** for better project presentation
- **Technology stack visualization** with language colors
- **Automatic updates** as new repositories are created

### Responsive Design
- **Mobile-first approach** with progressive enhancement
- **Flexible grid layouts** that adapt to all screen sizes
- **Touch-friendly interactions** for mobile devices
- **Optimized performance** across devices

### Animation System
- **GSAP-powered animations** for smooth transitions
- **Three.js 3D backgrounds** for immersive experience
- **Intersection Observer** for scroll-triggered animations
- **Performance optimized** with requestAnimationFrame

### Theme System
- **System preference detection** for initial theme
- **Smooth transitions** between light and dark modes
- **Persistent user preference** with localStorage
- **Consistent color scheme** across all components

## 🔧 Configuration

### GitHub Username
Update the GitHub username in `js/github-api.js`:
```javascript
this.username = 'Siddhu290'; // Change to your GitHub username
```

### Contact Information
Update contact details in the contact section and footer:
- Email: siddhu290@gmail.com
- LinkedIn: linkedin.com/in/siddhu290
- GitHub: github.com/Siddhu290

### Project Customization
Modify project descriptions and priorities in `js/github-api.js`:
```javascript
const descriptions = {
    'your-project-name': 'Your custom description',
    // Add more projects
};
```

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Three.js** - 3D graphics library
- **GSAP** - Animation library
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icon library
- **GitHub API** - Repository data source
- **Unsplash** - High-quality images for blog posts

## 📞 Contact

**Siddhu290**
- GitHub: [@Siddhu290](https://github.com/Siddhu290)
- LinkedIn: [Siddhu290](https://linkedin.com/in/siddhu290)
- Email: siddhu290@gmail.com

## 🔮 Future Enhancements

- [ ] Add project detail pages with case studies
- [ ] Implement blog CMS integration
- [ ] Add contact form backend integration
- [ ] Include resume download functionality
- [ ] Add project search and filtering
- [ ] Implement newsletter subscription
- [ ] Add testimonials section
- [ ] Include analytics integration

---

**Built with ❤️ using modern web technologies**
