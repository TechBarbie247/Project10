# IP Address Tracker

## Overview
This is a React + TypeScript project that allows users to track IP addresses and view their approximate locations on a map.  

The project uses:

- **React** for building the UI
- **TypeScript** for type safety
- **React Router** for navigation
- **SerpAPI** for fetching static map images
- **Custom Hooks & Components** for fetching and displaying IP data

---

## Features
- Search for an IP address
- Display IP information:
  - IP address
  - Location (City, Region, Country)
  - ISP
  - Timezone
- View location on a map

---
# Live Demo
https://silly-faloodeh-03c035.netlify.app/

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ip-address-tracker.git

# Navigate into the project folder
cd ip-address-tracker

# Install dependencies
npm install

# Run the project
npm run dev
##How I Built It
- Followed React documentation to set up the project with Vite, React, and TypeScript.

- Created components:

- SearchBar.tsx for the search input

- MapDisplay.tsx for displaying maps

*Tried to use Leaflet and React-Leaflet:

Installed Leaflet and React-Leaflet according to the official docs

Ran into dependency conflicts and TypeScript errors

Despite several attempts, the map did not render

Switched to SerpAPI for static map images:

Fetch map thumbnails using latitude and longitude

Displayed the map as an <img> element

Implemented loading and error handling to improve UX

## Challenges
Installing Leaflet and React-Leaflet was difficult due to version conflicts with React 18.

TypeScript errors like _getIconUrl and Cannot find module 'react-leaflet' blocked map rendering.

Using SerpAPI was the solution to bypass these issues and display a static map.

Usage
Navigate to the IP Tracker page

Enter an IP address in the search bar

Click Search

View the IP information and map thumbnail

### References
React Documentation

React Router Documentation

TypeScript Handbook

SerpAPI Google Maps