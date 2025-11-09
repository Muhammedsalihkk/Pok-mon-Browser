# Pokémon Browser

A modern, professional Pokémon browser application built with React, TypeScript, Redux, and Tailwind CSS.

## Features

- 🎨 Beautiful, responsive UI with Tailwind CSS
- 📱 Mobile-friendly design
- 🔍 Browse Pokémon with pagination
- 📄 View detailed Pokémon information
- ⚡ Fast and efficient state management with Redux Toolkit
- 🎯 Type-safe with TypeScript
- 🚀 Built with React Router for navigation

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server (runs on port 5173):
```bash
npm run dev
```

The app will automatically open in your browser at [http://localhost:5173](http://localhost:5173)

**Note:** This project uses Vite, which runs on port 5173 by default. The development server features hot module replacement (HMR) for instant updates.

## Project Structure

```
src/
  components/     # React components
  store/         # Redux store, slices, and hooks
  types/         # TypeScript type definitions
  App.tsx        # Main app component
  index.tsx      # Entry point
```

## Technologies Used

- **React 18** - UI framework (Create React App)
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **PokeAPI** - Pokémon data API

## Development

This project uses Vite for a fast development experience:

- **Port:** Runs on `http://localhost:5173` by default
- **Hot Module Replacement (HMR):** Instant updates without page refresh
- **Build:** Uses `npm run build` for production builds
- **Preview:** Use `npm run preview` to preview the production build

## Features

- ⚡ **Lightning Fast:** Vite provides instant server start and HMR
- 🎨 **Modern UI:** Professional design with Tailwind CSS
- 📱 **Responsive:** Works seamlessly on all device sizes
- 🎭 **Animations:** Smooth transitions and animations
- 🔍 **Type Safety:** Full TypeScript support
- 🎯 **State Management:** Redux Toolkit for efficient state handling

## API

This application uses the [PokeAPI](https://pokeapi.co/) to fetch Pokémon data.

## License

MIT

