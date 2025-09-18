# Express TypeScript Hello World

A simple Express.js application built with TypeScript that outputs "Hello World".

## Features

- ✅ TypeScript support with strict type checking
- ✅ Express.js web framework
- ✅ Hello World endpoint
- ✅ Health check endpoint
- ✅ Error handling middleware
- ✅ 404 handler
- ✅ Development and production scripts

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server with hot reload:
```bash
npm run dev
```

Or with file watching:
```bash
npm run dev:watch
```

### Production

Build the TypeScript code:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## API Endpoints

- `GET /` - Hello World message
- `GET /health` - Health check endpoint

## Example Usage

```bash
# Hello World
curl http://localhost:3000/

# Health check
curl http://localhost:3000/health
```

## Project Structure

```
├── src/
│   └── index.ts          # Main application file
├── dist/                 # Compiled JavaScript (generated)
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)
