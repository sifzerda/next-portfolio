// src/app/portfolio/apps.js

const apps = [

    //    {
    //      title: "Band Page",
    //      description: "Made for my band to arrange jams and suggest songs. A fullstack app built with React, node, express, MongoDB, and graphql - refactored into a serverless Next app. Rehearsal availability calendar, music player, youtube audio search.",
    //      image: "/bandpic.jpg",
    //      link: "https://bandpage.vercel.app/",
    //      tech: ["React", "react-player", "YouTube Data API v3"],
    //    },

    //    {
    //      title: "The Backrooms",
    //      type: "A 3D game set in the fictional 'Backrooms'",
    //      framework: "C++, Unreal Engine, Visual Studio Community, .csproj",
    //      description: "A desktop game combining malware removal and system maintenance tools. Fullstack app built with React + Tauri frontend, Rust backend, and SQLite database",
    //      image: "/BR_Pic.jpg",
    //      link: "https://github.com/sifzerda/backrooms/releases/latest",
    //      tech: ["C++", "Unreal Engine"],
    //    },

    //    {
    //      title: "Soap: Shield + Spritz",
    //      type: "Malware Scanning and Removal + System Cleanup and Maintenance",
    //      framework: "React",
    //      description: "A desktop app combining malware removal and system maintenance tools. Fullstack app built with React + Tauri frontend, Rust backend, and SQLite database",
    //      image: "/soapPic.jpg",
    //      link: "https://github.com/sifzerda/soap/releases/latest",
    //      tech: ["React", "Zustand", "Rust", "Tauri", "SQLite", "ClamAV", "YARA-X"],
    //    },

    //    {
    //      title: "Catbird",
    //      type: "Audio Recording and Editing",
    //      framework: "React",
    //      description: "A desktop audio recording and editing program. BUILT WITH.",
    //      image: "/catbirdPic.jpg",
    //      link: "https://github.com/sifzerda/catbird/releases/latest",
    //      tech: ["Electron", "Zustand", "Pandoc", "Tesseract"],
    //    },

    {
        title: "Shifter",
        type: "File Converter + PDF editor",
        framework: "React",
        description: "A desktop file converter and PDF editor built with Electron, bundled with Pandoc and Tesseract document editing tools.",
        image: "/shifterPic.jpg",
        link: "https://github.com/sifzerda/shifter/releases/latest",
        tech: ["Electron", "Zustand", "Pandoc", "Tesseract"],
    },

    {
        title: "Next Msg",
        type: "Online Messaging App",
        framework: "Next.js",
        description: "An online social chat/messenger app demo built with Next.js, stores users and chats in Supabase.",
        image: "/msgPic.jpg",
        link: "https://nx-msg.vercel.app/",
        tech: ["Next.js", "Zustand", "Supabase", "Cheerio", "Ipaddr.js", "Sharp", "Undici", "Web-Push"],
    },

    {
        title: "Android Music Player",
        type: "Music player App for Android devices",
        framework: "React",
        description: "A basic music player app for android. Imports sound files, background playback, enables playlist creation and play queueing.",
        image: "/androidmpPic.jpg",
        link: "https://github.com/sifzerda/mp/releases/latest",
        tech: ["Zustand", "React Native Track Player", "Kotlin", "Gradle"],
    },

    {
        title: "Game of Life",
        type: "Mathematical Simulation of Cellular Automation",
        framework: "React",
        description: "A simulation of John Conway's Game of Life.",
        image: "/gamePic.jpg",
        link: "https://game-of-life-49sl.vercel.app/",
        tech: ["React", "JavaScript", "Vercel"],
    },

    /* 
  
    {
      title: "Redux e-Store Demo",
      type: "Online Audio Player",
      framework: "React",
      description: "Coming soon",
      image: "/reduxPic.jpg",
      link: "https://xxxxxxxxxxx.vercel.app/",
      tech: ["React", "Redux", "..."],
    },
  
      {
      title: "Zustand e-Store Demo",
      type: "Online Audio Player",
      framework: "React",
      description: "Coming soon",
      image: "/zustandPic.jpg",
      link: "https://xxxxxxxxxxxxxx.vercel.app/",
      tech: ["React", "Zustand", "..."],
    },
  
  */

    {
        title: "Music Player",
        type: "Online Audio Player",
        framework: "React",
        description: "A site with a built in music player. A frontend SPA Router, React + Node.js + react-player. Preloaded with a playlist, songs can be played, paused, and skipped. Volume adjustment and song progress bar.",
        image: "/musicPic.jpg",
        link: "https://slotmachine-five.vercel.app/",
        tech: ["React", "Node.js", "react-player"],
    },

    {
        title: "Mini Golf in R3F",
        type: "Online game of 3D Mini Golf",
        framework: "React",
        description: "Currently in development. A game of Mini Golf in React + Three.js using Miniplex ECS.",
        image: "/minigolfPic.jpg",
        link: "https://miniplex-minigolf.vercel.app/",
        tech: ["Three.js", "Miniplex", "Zustand"],
    },

    {
        title: "Eight Ball Pool in R3F",
        type: "Online game of 8 Ball Billiards",
        framework: "React",
        description: "A game of pool in React + Three.js using Miniplex ECS.",
        image: "/pool2Pic.jpg",
        link: "https://r-pool-sand.vercel.app/",
        tech: ["Three.js", "Miniplex", "Zustand"],
    },

    {
        title: "bitECS Asteroids in R3F",
        type: "Online game of Asteroids",
        framework: "React",
        description: "Expanded Asteroids in React + Three.js using bitECS ECS + Zustand store, levels, bosses AI in Behavior3js and Yuka.",
        image: "/bitaster.png",
        link: "https://bitecs.vercel.app/",
        tech: ["bitECS", "Three.js", "Zustand"],
    },

    {
        title: "Solitaire",
        type: "Online game of Solitaire",
        framework: "Next.js",
        description: "The card game Solitaire made in Next.js + Zustand store. Was a fullstack app, with React + Express + Node.js + MongoDB + graphql. Has been refactored into a serverless Next app + Rust and Tauri enabled downloadable exe.",
        image: "/solPic.png",
        link: "https://nx-solitaire.vercel.app/",
        tech: ["Next.js", "Zustand", "Rust", "Tauri"],
    },
    {
        title: "Minesweeper",
        type: "Online game of Minesweeper",
        framework: "Next.js",
        description: "A frontend game of Minesweeper in Next.js. Previously fullstack, refactored into a serverless Next app wrapped in Tauri for offline desktop download.",
        image: "/mine2.png",
        link: "https://nx-minesweeper.vercel.app/",
        tech: ["Next.js", "Rust", "Tauri"],
    },

    {
        title: "Horror Map",
        type: "Online Fiction Writing Blog",
        framework: "Next.js",
        description: "This (unfinished) blog site provides a guide for horror fiction-writing. Formerly in React + MongoDB + graphql and deployed on Heroku, then refactored into a serverless SPA Router App in Next.js + Postgres-Neon DB. Users can sign up and leave comments on each page.",
        image: "/horrormap.jpg",
        link: "https://next-horror.vercel.app/",
        tech: ["Next.js", "Vercel", "Tailwind"],
    },
    {
        title: "Fiction Map",
        type: "Online Fiction Writing Blog",
        framework: "Next.js",
        description: "This (unfinished) blog site provides a guide for fiction-writing. Formerly in React + MongoDB + graphql + Heroku deployment, then refactored into a serverless SPA Router App in Next.js + Postgres-Neon DB. Users can sign up and leave comments on each page.",
        image: "/fictionmap.jpg",
        link: "https://next-fiction.vercel.app/",
        tech: ["Next.js", "Vercel", "Neon Postgres"],
    },

    {
        title: "PWA Text Editor",
        type: "	Offline Text Editor",
        framework: "Express",
        description: "A Text Editor app built with Javascript + HTML + CSS + Express Server. It utilizes PWA technologies, including Webpack + a Service Worker + IndexedDB for use and storage offline. Deployed on Render.",
        image: "/jate.jpg",
        link: "https://jate-text-editor-10.onrender.com/",
        tech: ["JavaScript", "HTML", "CSS", "Express", "IndexedDB", "Service Worker", "Webpack", "Babel"],
    },

    {
        title: "MVC Tech Blog",
        type: "Technology Blog",
        framework: "Express",
        description: "A tech-themed blog with user Auth. It originally used Handlebars UI + Express server + MySQL database with Sequelize + deployed on Heroku. Then refactored into a serverless Next.js app + Postgres-Neon DB + deployed on Vercel.",
        image: "/techblog.jpg",
        link: "https://nx-tech-blog.vercel.app/",
        tech: ["Handlebars", "Express", "Javascript", "Next.js"],
    },

    {
        title: "Express Note Taker",
        type: "Note Taking App",
        framework: "Express",
        description: "This is a note-taking app which runs in node.js. The front end is created through HTML and CSS. It runs on an Express server, and note data is saved JSON and local storage for later retrieval. This app is deployed on Heroku.",
        image: "/notetaker.jpg",
        link: "https://note-taker.vercel.app/",
        tech: ["JavaScript", "Express", "CSS"],
    },

    {
        title: "Server-Side API Weather Dashboard",
        type: "Weather Forecasting App",
        framework: "Vanilla JS",
        description: "A weather display dashboard, search by city name and return a 5 day forecast using the Open Weather Map API. Data is saved in local storage. HTML + CSS + Javascript + deployed on GitHub.",
        image: "/weatherdashboard.jpg",
        link: "https://sifzerda.github.io/weather-dashboard/",
        tech: ["HTML", "CSS", "JavaScript"],
    },

    {
        title: "Third Party API Work Day Scheduler",
        type: "	Daily Planner",
        framework: "Vanilla JS",
        description: "This is a note taking app to help create, store, and display daily plans and activities. It was created using HTML, CSS, and Javascript. Data can be deleted or stored data through local storage for later retrieval. It is deployed on GitHub.",
        image: "/workdayscheduler.jpg",
        link: "https://sifzerda.github.io/workday-scheduler/",
        tech: ["HTML", "CSS", "JavaScript"],
    },

    {
        title: "Web API Coding Quiz",
        type: "Interactive Quiz",
        framework: "Vanilla JS",
        description: "A timed multiple-choice coding-themed quiz. HTML + CSS + Javascript. Score data is saved in local storage. Deployed on GitHub.",
        image: "/codingquiz.jpg",
        link: "https://sifzerda.github.io/coding-quiz/",
        tech: ["HTML", "CSS", "JavaScript"],
    },

];

export default apps;