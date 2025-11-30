# Rishul Bhasin - Portfolio Website

A modern, professional portfolio website built with React, TypeScript, and cutting-edge web technologies.

## Features

- 🎨 **Modern Design**: Clean, professional design with dark theme
- 🎭 **3D Elements**: Interactive 3D background using React Three Fiber
- ✨ **Smooth Animations**: Framer Motion animations throughout
- 📱 **Fully Responsive**: Optimized for all device sizes
- ⚡ **Performance Optimized**: Lazy loading, code splitting, and optimized builds
- ♿ **Accessible**: Built with accessibility in mind

## Tech Stack

- **React 18** with **TypeScript**
- **Vite** - Fast build tool
- **React Three Fiber** - 3D graphics
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **CSS Modules** - Scoped styling

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd rishul-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
rishul-portfolio/
├── public/          # Static assets
├── src/
│   ├── components/  # React components
│   │   ├── Hero/    # Hero section with 3D background
│   │   ├── About/   # Professional summary
│   │   ├── Experience/ # Work experience timeline
│   │   ├── Education/  # Education & certifications
│   │   ├── Skills/     # Skills showcase
│   │   ├── Achievements/ # Awards & achievements
│   │   ├── Contact/     # Contact information
│   │   ├── Navigation/  # Navigation bar
│   │   └── Layout/      # Main layout wrapper
│   ├── data/        # Portfolio data
│   ├── styles/      # Global styles and CSS variables
│   ├── App.tsx      # Main app component
│   └── main.tsx     # Entry point
├── package.json
├── vite.config.ts   # Vite configuration
└── tsconfig.json    # TypeScript configuration
```

## Customization

### Updating Content

All portfolio content is stored in `src/data/portfolioData.ts`. Simply update the data objects to change the displayed information.

### Styling

- Global styles and CSS variables: `src/styles/variables.css`
- Component-specific styles: Each component has its own `.module.css` file

### Colors

The color scheme can be customized in `src/styles/variables.css` by modifying the CSS variables.

## Performance Optimizations

- Code splitting with React.lazy()
- Vendor chunk separation for better caching
- Optimized 3D rendering with performance settings
- Reduced particle count for better performance
- Lazy loading of non-critical sections

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and proprietary.

## Contact

For any questions or inquiries, please contact:
- Email: rishul.bhasin1@gmail.com
- Phone: +91 7860580419
- LinkedIn: [linkedin.com/in/rishul-bhasin-a59470128](https://linkedin.com/in/rishul-bhasin-a59470128)
