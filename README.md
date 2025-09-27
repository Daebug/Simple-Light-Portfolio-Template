# Simple Light Portfolio Template

A clean, modern, and responsive portfolio website built with React and Vite. This template features a light theme design with smooth scrolling navigation and a professional layout perfect for showcasing your work and skills.

## ✨ Features

- **Modern React Architecture**: Built with React 19 and modern hooks
- **Responsive Design**: Mobile-first approach with clean, professional styling
- **Fast Development**: Powered by Vite for lightning-fast development and builds
- **Component-Based**: Modular component structure for easy customization
- **Clean Light Theme**: Professional light color scheme
- **Smooth Navigation**: Single-page application with anchor navigation
- **SEO Ready**: Semantic HTML structure and proper meta tags

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Simple-light-template
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
Simple-light-template/
├── public/
│   └── vite.svg              # Favicon
├── src/
│   ├── components/           # React components
│   │   ├── About.jsx        # About section
│   │   ├── Contact.jsx      # Contact form and info
│   │   ├── Footer.jsx       # Footer component
│   │   ├── Hero.jsx         # Hero/landing section
│   │   ├── NavBar.jsx       # Navigation bar
│   │   ├── Projects.jsx     # Projects showcase
│   │   └── Skills.jsx       # Skills section
│   ├── assets/              # Static assets
│   ├── App.css              # Main styles
│   ├── App.jsx              # Main app component
│   └── main.jsx             # App entry point
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.jsx`):

   - Change "John Doe" to your name
   - Update the title and description

2. **About Section** (`src/components/About.jsx`):

   - Add your personal bio and background

3. **Projects Section** (`src/components/Projects.jsx`):

   - Replace with your actual projects
   - Update project descriptions, images, and links

4. **Skills Section** (`src/components/Skills.jsx`):

   - List your technical skills and expertise

5. **Contact Section** (`src/components/Contact.jsx`):
   - Update contact information and social links

### Styling

The main styles are located in `src/App.css`. The template uses a clean, minimal design that can be easily customized:

- **Colors**: Modify CSS custom properties for the color scheme
- **Typography**: Update font families and sizes
- **Layout**: Adjust spacing, margins, and component layouts
- **Responsive**: Media queries are included for mobile responsiveness

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/App.jsx`
3. Update navigation in `src/components/NavBar.jsx` if needed

## 🏗️ Build and Deployment

### Production Build

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

### Deployment Options

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your repository for automatic deployments
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **Traditional Hosting**: Upload the `dist` folder contents to your web server

## 🔧 Technology Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting and formatting
- **CSS3** - Modern CSS with custom properties
- **HTML5** - Semantic markup
