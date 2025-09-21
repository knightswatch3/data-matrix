# ⚡ MATRIX App

A minimalist TypeScript Ember.js application with theme switching and file watching capabilities.

## ✨ Features

- **MATRIX Interface**: Clean, centered design with large title
- **Theme Toggle**: Switch between light and dark modes
- **File Watching**: Automatic UI updates when files change
- **TypeScript**: Full TypeScript support
- **Podman Ready**: Optimized for Podman Desktop

## 🚀 Quick Start

### Using Podman Desktop

1. **Open Podman Desktop**
2. **Go to Containers tab** (cube icon in sidebar)
3. **Run this command** in terminal:
   ```bash
   podman run -d -p 4200:4200 -v $(pwd):/workspace --name matrix-app node:20-alpine sh -c "apk add --no-cache python3 make g++ git inotify-tools bash && cd /workspace && yarn install && yarn start"
   ```
4. **Open browser**: http://localhost:4200

### Using Docker Compose

```bash
# Start the app
docker-compose up

# Or run in background
docker-compose up -d
```

## 🎯 What You'll See

- **MATRIX** title in large, bold text
- **"Choose your reality"** subtitle
- **Theme toggle button** (🌙/☀️) for switching between light and dark modes
- **File watching indicator** in the title

## 🔧 Development

### File Changes
- Edit any file in your code editor
- Changes are automatically synced to the container
- Browser refreshes automatically
- File watcher logs all changes

### Theme Switching
- Click the theme toggle button
- Watch the entire interface change colors
- Theme preference is saved in localStorage

### Adding Dependencies
```bash
# Stop the container
podman stop matrix-app

# Add to package.json, then restart
podman start matrix-app
```

## 📁 Project Structure

```
ag-grid-app/
├── app/
│   ├── components/          # Ember components
│   ├── services/            # Services (theme-manager, file-watcher)
│   ├── styles/              # CSS with custom Toucan-inspired styles
│   └── templates/           # Handlebars templates
├── docker-compose.yml       # Single Docker Compose file
└── README.md               # This file
```

## 🐳 Container Management

### View Container
- **Podman Desktop**: Go to Containers tab → Click "matrix-app"
- **Logs**: See real-time application logs
- **Status**: Green = running, Red = stopped

### Stop/Start
```bash
# Stop
podman stop matrix-app

# Start
podman start matrix-app

# Remove
podman rm matrix-app
```

## 🌐 Access

- **URL**: http://localhost:4200
- **Port**: 4200 (automatically forwarded)
- **File Sync**: Real-time between Mac and container

## 🎨 Styling

The app uses custom CSS with Toucan-inspired design tokens:
- Professional color schemes
- Responsive design
- Smooth transitions
- Modern typography

## 🔍 File Watching

- Monitors `app/`, `config/`, and `tests/` directories
- Uses `inotify-tools` for efficient monitoring
- Logs all file changes
- Triggers automatic rebuilds

## 🛠 Troubleshooting

### Container Won't Start
- Check Podman Desktop logs
- Verify port 4200 is available
- Ensure all files are present

### File Changes Not Detected
- Check volume mounting in Podman Desktop
- Verify file watcher service is running
- Check container logs for errors

### Theme Toggle Not Working
- Check browser console for errors
- Verify theme manager service is loaded
- Try refreshing the page

## 📋 Available Commands

```bash
# Start development server
yarn start

# Build for production
yarn build

# Run tests
yarn test

# Install packages
yarn add package-name
```

## 🎉 That's It!

The MATRIX app is now ready for development with a clean, simple setup. Just run the container and start coding!# data-matrix
