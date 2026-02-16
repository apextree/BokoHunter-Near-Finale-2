# BokoHunter (Working Name)

**Who we are:**  
Our team consists of Tim, Zunain, Anubhav, Nojan, and Nate. The BokoHunter team is passionate about fostering campus enagegement through an organic manner and giving rise to a campus culture and atmosphere that is truly unique. 

**What we're creating:**  
We're building a location-based mobile app that gamifies campus engagement. Think Pokemon Go meets university (hyper-localized) social media. Students visit campus locations, take photos, and earn rewards while discovering events and connecting with their community.

**Who it's for:** 
Texas State students who want to be more involved in campus life, discover new places and events on campus, or simply enjoy a fun, social gaming experience with their peers.

**Why we're doing this:**  
We believe campus life should be interactive and rewarding. This app addresses low student engagement by making it fun to attend events, explore campus, and share experiences. When students get notified about a basketball game and earn points for showing up, everyone wins; students have more fun, and the campus community grows stronger.

> Live demo is coming soon

## Table of Contents
* [Features](#features)
* [Technologies Used](#technologies-used)
* [Screenshots](#screenshots)
* [Setup](#setup)
* [Usage](#usage)
* [Project Status](#project-status)
* [Room for Improvement](#room-for-improvement)
* [Acknowledgements](#acknowledgements)
* [Contact](#contact)

## Features

### Campus Map
Interactive map displaying Texas State campus with marked event locations. Users can browse the map to see available events and navigate to specific locations. The map provides real-time updates when new events are added.
#### User Stories:
1. As a developer, I want to configure the React Native environment and implement the basic react-native-maps view, to have a functional canvas centered specifically on the Texas State University campus to build future features upon.
2. As a developer, I want to render a set of "dummy" event markers using local JSON data, so I can validate the pin styling and interaction design before having a backend database ready.

### Location Database
Backend system that stores and manages all campus locations available for events. Administrators can add new locations with coordinates, names, and descriptions. The system validates locations are within campus boundaries.
#### User Stories:
1. As a developer I want to validate that location coordinates fall within campus boundaries So that only legitimate campus venues can be added to the database. 
2. As a developer I want to add new event locations with coordinates, names, and descriptions So that event organizers can select from available campus venues.

### Event Notifications
Push notification system that alerts users when new events are created or when events they're interested in are starting soon. Users receive notifications with event details, location, and potential rewards.
#### User Stories:
1. As a Texas State Student, I would like to receive a push notification when a new event is added to the map, so that I can immediately see opportunities to earn points and not miss out on campus activities.
2. As a BokoHunter user, I would like to receive a reminder notification 15 minutes before an event starts, so that I have enough time to reach the location and check in for rewards.

### Event History
Personal history tracker that logs all events a user has completed. Shows photos taken, points earned, and timestamps for each event. Users can revisit their campus journey and share achievements with friends.
#### User Stories:
1. As a user, I want my completed events and earned points to be saved automatically, so that I don't lose my progress when I close the app.
2. As a user, I want to browse a visual list of my past campus adventures, so that I can see the photos I have taken and my total point accumulation.

### Photo Capture & Upload
Camera integration allowing users to take photos at event locations and upload them to verify attendance. Photos are geotagged and timestamped to ensure users are actually at the location.
#### User Stories: 
1. As a Texas State student attending a campus event, I would like to take photos using the app's camera so that I can document my attendance and share my experience with the BokoHunter community.
2. As a Texas State student using BokoHunter, I would like my event photos to be automatically geotagged and timestamped when uploaded so that my attendance at the correct location is verified and I can earn points.

## Technologies Used

- [React Native](https://reactnative.dev/) - Cross-platform mobile development framework
- [Expo](https://expo.dev/) - Development platform and tooling for React Native apps
- [Node.js](https://nodejs.org/) - Backend server runtime
- [Firebase](https://firebase.google.com/) or [Supabase](https://supabase.com/) - Authentication, database, and storage
- [Google Maps API](https://developers.google.com/maps) or [Mapbox](https://www.mapbox.com/) - Interactive campus maps
- [React Native Maps](https://github.com/react-native-maps/react-native-maps) - Map components for mobile
- [Firebase Cloud Messaging](https://firebase.google.com/products/cloud-messaging) - Push notifications


## Screenshots
### Planned logo for BokoHunter (AI Assisted)
![Planned Logo](bokohunter-planned-logo.png)


## Setup

**Prerequisites:**
- Node.js (v18.x or v20.x) and npm
- Expo CLI: `npm install -g expo-cli`
- Mobile device with Expo Go app, or iOS/Android emulator


## Usage

**Example:**
When there's a basketball game at Strahan Arena, you'll receive a notification. Open the app, navigate to the arena using the map, take a photo at the venue, and earn 50 points. Your photo joins the community feed for that event.



## Project Status

Project is: **Planned**

Currently in the planning phase.


## Room for Improvement
> Will be added as we start the work on the project.


**To do:**
- Set up development environment
- Design database schema
- Create UI wireframes
- Implement authentication
- Build campus map interface
- Develop photo upload system
- Create notification service
- Add user profile features
- Implement points/rewards system

## Acknowledgements
Give credit here.
- This project was inspired by Niantic's Pokemon Go!


## Contact

Created by the BokoHunter Team:
- Tim
- Zunain
- Anubhav
- Nojan
- Nate

Questions or suggestions? Feel free to reach out @ anubhavforswe@gmail.com!

## License

This project is open source and available under the [MIT License](LICENSE).

```
MIT License

Copyright (c) 2026 BokoHunter Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```