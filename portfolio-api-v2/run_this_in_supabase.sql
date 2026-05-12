-- 1. Add description column if it doesn't exist
ALTER TABLE public.specializations 
ADD COLUMN IF NOT EXISTS description TEXT;

-- 2. Clear existing specializations to ensure a clean slate
DELETE FROM public.specializations;

-- 3. Insert new data with descriptions
INSERT INTO public.specializations (title, slug, description, icon) VALUES 
(
    'Web Development', 
    'web-development', 
    'Expertise in building scalable web applications using modern frameworks like React and Node.js, and robust backends with Laravel and MySQL.', 
    'fas fa-laptop-code'
),
(
    'Mobile Development', 
    'mobile-development', 
    'Specialized in cross-platform mobile app development with Flutter and Dart, focused on seamless performance and real-time features.', 
    'fas fa-mobile-alt'
),
(
    'AI & Data Science', 
    'ai-data-science', 
    'Leveraging Python and cutting-edge AI technologies to solve real-world problems and provide data-driven insights for complex challenges.', 
    'fas fa-brain'
),
(
    'Embedded Systems & IoT', 
    'embedded-systems-iot', 
    'Designing integrated solutions with Arduino and ESP32 hardware, like the AERIS air quality monitoring system, for environmental protection.', 
    'fas fa-microchip'
),
(
    'Professional Musician', 
    'professional-musician', 
    'Over 7 years of experience as a professional bassist, bringing creativity, discipline, and teamwork from the stage to the software world.', 
    'fas fa-guitar'
);
