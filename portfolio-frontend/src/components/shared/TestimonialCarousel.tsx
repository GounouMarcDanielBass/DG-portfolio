import { motion } from 'framer-motion'

const testimonials = [
  {
    text: "Marc Daniel developed an incredibly responsive MVP for our e-commerce platform using Flutter and Node.js. His understanding of full-stack architecture and rapid problem-solving skills saved us weeks of development time. Highly recommended.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Arnaud D.",
    role: "Tech Lead, StartupInc",
  },
  {
    text: "The AERIS air quality monitoring system he built is phenomenal. Bridging IoT hardware (ESP32) with a smooth web dashboard requires serious skill. Marc's dedication to environmental tech and clean software architecture is inspiring.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Michelle N.",
    role: "Project Manager",
  },
  {
    text: "Marc is an exceptionally fast learner. I assigned him to implement a complex Python data pipeline for our machine learning dataset, and he delivered clean, fully documented, and robust code in record time.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Cedric B.",
    role: "Data Scientist",
  },
  {
    text: "Working with Marc on Flutter app development was seamless. His expertise in state management and UI/UX brought our vision to life. The app performs flawlessly across iOS and Android.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Sophie L.",
    role: "Product Designer",
  },
  {
    text: "Marc's AI research contributions are outstanding. He built a complete ML pipeline for environmental data analysis that reduced processing time by 60%. A brilliant mind in the AI space.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Dr. Kofi A.",
    role: "AI Researcher",
  },
  {
    text: "The portfolio website Marc built showcases not just his work but his ability to integrate complex animations and 3D elements while maintaining performance. True craftsmanship.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Elena M.",
    role: "Creative Director",
  },
  {
    text: "Marc's Node.js backend architecture for our analytics platform was elegant and scalable. He designed the database schema, set up real-time data streaming, and documented everything thoroughly.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    name: "James K.",
    role: "CTO, DataFlow Inc",
  },
  {
    text: "His ability to bridge the gap between hardware and software is rare. Marc built a complete IoT dashboard with real-time sensor data visualization that exceeded all expectations.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Amara O.",
    role: "IoT Engineer",
  },
  {
    text: "From concept to deployment, Marc handled our full-stack project with professionalism. The React frontend is smooth, the API is well-structured, and the Supabase integration is flawless.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150",
    name: "David W.",
    role: "Startup Founder",
  },
]

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

function TestimonialsColumn(props: { className?: string; testimonials: typeof firstColumn; duration?: number }) {
  return (
    <div className={props.className}>
      <motion.ul
        animate={{ translateY: '-50%' }}
        transition={{ duration: props.duration || 10, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
        className="flex flex-col gap-6 pb-6 list-none m-0 p-0"
      >
        {[...new Array(2)].map((_, idx) => (
          <span key={idx} className="contents">
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <motion.li
                key={`${idx}-${i}`}
                aria-hidden={idx === 1 ? 'true' : 'false'}
                whileHover={{
                  scale: 1.03, y: -8,
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                  transition: { type: 'spring', stiffness: 400, damping: 17 },
                }}
                className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-lg shadow-black/5 max-w-xs w-full bg-white dark:bg-neutral-900 transition-colors duration-300 cursor-default select-none group"
              >
                <blockquote className="m-0 p-0">
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-sm m-0 transition-colors duration-300">
                    {text}
                  </p>
                  <footer className="flex items-center gap-3 mt-4">
                    <img width={36} height={36} src={image} alt={`Avatar of ${name}`}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-neutral-100 dark:ring-neutral-800 group-hover:ring-primary/30 transition-all duration-300" />
                    <div className="flex flex-col">
                      <cite className="font-semibold not-italic text-sm leading-5 text-neutral-900 dark:text-white transition-colors duration-300">
                        {name}
                      </cite>
                      <span className="text-xs leading-5 text-neutral-500 dark:text-neutral-500 transition-colors duration-300">
                        {role}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </motion.li>
            ))}
          </span>
        ))}
      </motion.ul>
    </div>
  )
}

export function TestimonialCarousel() {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="border border-neutral-300 dark:border-neutral-700 py-1 px-4 rounded-full text-xs font-semibold tracking-wide uppercase text-neutral-600 dark:text-neutral-400 bg-neutral-100/50 dark:bg-neutral-800/50 transition-colors">
            Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mt-6">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              What people say
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground text-sm max-w-sm">
            Feedback from people I've worked with across different projects.
          </p>
        </div>

        <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[600px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  )
}