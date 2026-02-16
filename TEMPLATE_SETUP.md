# Template Setup Guide

This document explains how to use this folder as a template for new Expo + NativeWind projects.

## Option 1: Copy Template Folder

The simplest way to use this template:

1. Copy this entire folder to a new location
2. Rename the folder to your new project name
3. Delete the following directories/files:
   - `node_modules/`
   - `.expo/`
   - `package-lock.json`
4. Update `package.json`:
   - Change `name` to your project name
   - Change `version` if needed
5. Run `npm install`
6. Run `npx expo start`

## Option 2: Create a Git Repository Template

To use this as a GitHub template:

1. Initialize git: `git init`
2. Add all files: `git add .`
3. Commit: `git commit -m "Initial template commit"`
4. Create a new repository on GitHub
5. Push the code
6. On GitHub, go to Settings → Check "Template repository"
7. Future projects: Click "Use this template" button

## Option 3: Use with `create-expo-app`

To publish as an Expo template:

1. Ensure `package.json` has `name` starting with `expo-template-`
2. Remove `private: true` from `package.json`
3. Publish to npm: `npm publish`
4. Use with: `npx create-expo-app my-app --template your-npm-package-name`

## What's Included

This template includes:

- ✅ Expo Router v6 with file-based routing
- ✅ NativeWind v4 fully configured
- ✅ TypeScript with path aliases (`@/*`)
- ✅ Prettier with Tailwind CSS class sorting
- ✅ Babel & Metro configured for NativeWind
- ✅ Global CSS file with Tailwind directives
- ✅ Type definitions for `className` prop

## Files Explained

- **global.css** - Tailwind CSS directives
- **tailwind.config.js** - Tailwind configuration with NativeWind preset
- **babel.config.js** - Babel with NativeWind presets
- **metro.config.js** - Metro bundler with NativeWind integration
- **nativewind-env.d.ts** - TypeScript definitions for className
- **.prettierrc** - Prettier with Tailwind plugin for class sorting
- **tsconfig.json** - TypeScript configuration with path aliases
- **app/\_layout.tsx** - Root layout importing global.css

## Maintenance

To keep your template up to date:

1. Regularly update dependencies: `npm update`
2. Check for Expo SDK updates: `npx expo-doctor`
3. Update NativeWind: `npm install nativewind@latest`
4. Update Tailwind CSS: `npm install tailwindcss@latest`
