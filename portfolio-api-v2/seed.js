const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const initialProjects = [
    {
        title: "AERIS - Air Quality Monitoring System",
        category: "IoT",
        description: "Aeris project is about measuring air quality via a mobile application, our device measures in real time the temperature, humidity and smoke present in the environment and displays them on the application.",
        tech_stack: "Flutter, Firebase, Arduino, ESP32",
        image_url: "assets/img/projects/aeris.jpg",
        project_url: "#"
    },
    {
        title: "StageApp - Internship Management",
        category: "Web Application",
        description: "StageApp is a web platform designed to streamline internship management for students and institutions, allowing for easy tracking and evaluation of internships.",
        tech_stack: "React, Node.js, Express, MySQL",
        image_url: "assets/img/projects/stageapp.jpg",
        project_url: "#"
    },
    {
        title: "Foodo - Restaurant Stock Management",
        category: "Web Application",
        description: "Foodo is a comprehensive inventory and stock management system tailored for restaurants, helping owners track ingredients, reduce waste, and manage orders efficiently.",
        tech_stack: "Laravel, Vue.js, MySQL",
        image_url: "assets/img/projects/foodo.jpg",
        project_url: "#"
    },
    {
        title: "Flutter Todo Mobile App",
        category: "Mobile App",
        description: "A sleek and intuitive Todo application built with Flutter. It features state management, local database storage, and a premium user interface for daily task tracking.",
        tech_stack: "Flutter, SQLite, Provider",
        image_url: "assets/img/projects/todo.jpg",
        project_url: "https://play.google.com/store"
    }
];

const initialPosts = [
    {
        title: "The Future of AI in African Environmental Protection",
        slug: "ai-african-environment",
        category: "AI",
        excerpt: "Artificial Intelligence has the potential to revolutionize how we approach environmental protection in Africa...",
        content: "Artificial Intelligence has the potential to revolutionize how we approach environmental protection in Africa. From predictive models that anticipate deforestation to smart sensors monitoring air quality, AI provides the tools needed to make sustainable decisions. In this post, we explore current initiatives and what the future holds for technology-driven conservation efforts.",
        image_url: "assets/img/blog/aeris-blog.jpg",
        author: "Marc Daniel",
        likes_count: 14
    },
    {
        title: "Applying for Master's: My Journey to Chinese Universities",
        slug: "masters-journey-china",
        category: "Career",
        excerpt: "Navigating the application process for Master's programs in China can be daunting...",
        content: "Navigating the application process for Master's programs in China can be daunting. From securing scholarships to adapting to a new cultural academic environment, the journey requires meticulous planning. I share my personal experience, the challenges I faced, and the practical steps that helped me successfully secure admission.",
        image_url: "assets/img/blog/hult-prize.jpg",
        author: "Marc Daniel",
        likes_count: 32
    },
    {
        title: "Why Flutter is a Game Changer for Startups in 2024",
        slug: "flutter-game-changer-2024",
        category: "Tech",
        excerpt: "Startups need speed, efficiency, and scalability. Flutter offers all three...",
        content: "Startups need speed, efficiency, and scalability. Flutter offers all three by allowing cross-platform development from a single codebase without sacrificing performance. In 2024, its rich ecosystem of packages and improved web support make it the undisputed choice for MVP development. I discuss the technical and business advantages of adopting Flutter based on my recent projects.",
        image_url: "assets/img/blog/ictu.jpg",
        author: "Marc Daniel",
        likes_count: 40
    }
];

async function seed() {
    console.log('Seeding projects...');
    for (const p of initialProjects) {
        const { error } = await supabase.from('projects').insert([p]);
        if (error) console.error("Project error:", error.message);
    }
    console.log('Seeding posts...');
    for (const p of initialPosts) {
        const { error } = await supabase.from('posts').insert([p]);
        if (error) console.error("Post error:", error.message);
    }
    console.log('Seeding complete.');
}

seed();
