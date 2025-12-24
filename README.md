# Super Modern Portfolio

A stunning, modern portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Features smooth animations, beautiful gradients, and full database integration using Vlibe Base.

## Features

- **Hero Section** - Eye-catching landing with animated gradient backgrounds
- **About Section** - Personal introduction with statistics and achievements
- **Skills Section** - Animated skill bars and technology badges
- **Projects Section** - Portfolio showcase with hover effects
- **Contact Form** - Fully functional contact form with database storage
- **Newsletter** - Email subscription system
- **Responsive Design** - Perfect on all devices
- **Smooth Animations** - Fade-in, slide, and float effects
- **Edit Mode Support** - Built-in Vlibe Builder visual editing

## Tech Stack

- **Next.js 15** - App Router with Server Components
- **TypeScript** - Type-safe code
- **Tailwind CSS v3** - Utility-first styling
- **Vlibe Database** - Serverless database via @withvlibe/base-sdk
- **Vlibe Storage** - File uploads and storage

## Database Tables

This portfolio uses two tables (automatically created on first load):

### contacts
- name (string)
- email (string)
- message (string)
- status (string)
- createdAt (number)

### subscribers
- email (string)
- name (string, optional)
- subscribedAt (number)

## Getting Started

The app is already configured and ready to run. The database tables will be created automatically on first load.

## Customization

Edit these files to customize your portfolio:

- **components/Hero.tsx** - Update name and title
- **components/About.tsx** - Add your photo and bio
- **components/Skills.tsx** - Modify your skills list
- **components/Projects.tsx** - Add your projects
- **components/Contact.tsx** - Update contact details
- **components/Footer.tsx** - Update footer information

## API Routes

- **POST /api/contact** - Submit contact form
- **GET /api/contact** - List all contacts
- **POST /api/subscribe** - Subscribe to newsletter
- **GET /api/subscribe** - List all subscribers

## Live Preview

Your portfolio is accessible via the managed preview service. The URL is configured in your environment variables.

## Built with Vlibe Base

This is a Vlibe Base app with:
- Automatic database provisioning
- Built-in Edit Mode for visual editing
- Server-side data management
- Instant deployment
