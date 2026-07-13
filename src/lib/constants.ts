// ===== Navigation =====
export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
] as const;

// ===== Services =====
export const SERVICES = [
  {
    title: "Web Development",
    description:
      "Full-stack web applications built with modern frameworks. Scalable, secure, and blazing fast.",
    icon: "Globe",
  },
  {
    title: "Mobile Applications",
    description:
      "Cross-platform mobile apps with native performance. iOS and Android from a single codebase.",
    icon: "Smartphone",
  },
  {
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions powered by cutting-edge AI. From NLP to computer vision and predictive analytics.",
    icon: "Brain",
  },
  {
    title: "UI/UX Design",
    description:
      "Human-centered design that converts. Research-driven interfaces that users love to interact with.",
    icon: "Palette",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Infrastructure as code, CI/CD pipelines, and cloud architecture. Deploy with confidence at scale.",
    icon: "Cloud",
  },
  {
    title: "IT Consulting",
    description:
      "Strategic technology guidance for digital transformation. Audits, planning, and implementation roadmaps.",
    icon: "Lightbulb",
  },
] as const;

// ===== Portfolio Projects =====
export const PORTFOLIO_PROJECTS = [
  {
    id: "ecash",
    name: "eCash",
    subtitle: "Disbursement Monitoring System",
    description:
      "A secure financial platform developed for DOST-1 to streamline and monitor internal disbursements.",
    client: "DOST Region 1",
    tags: ["Finance", "Government", "Security"],
    color: "#00e5ff",
  },
  {
    id: "kip",
    name: "KIP",
    subtitle: "Key Indicator Performance & Record Management System",
    description:
      "Built for DOST-1 to maintain organized, compliant government records with performance tracking.",
    client: "DOST Region 1",
    tags: ["Records", "Government", "Analytics"],
    color: "#0080ff",
  },
  {
    id: "alumni-tracker",
    name: "Alumni Tracker",
    subtitle: "Alumni Information Career Tracking System",
    description:
      "A comprehensive platform to track alumni career paths, outcomes, and maintain active engagement with graduates.",
    client: "Polytechnic College of La Union",
    tags: ["Education", "Tracking", "Analytics"],
    color: "#7c3aed",
  },
  {
    id: "carelink",
    name: "CareLink",
    subtitle: "Senior Citizen Assistance Management System",
    description:
      "Facilitating efficient care, support distribution, and resource allocation for senior citizens.",
    client: "Municipality of Agoo, La Union",
    tags: ["Healthcare", "Government", "Social"],
    color: "#10b981",
  },
  {
    id: "farmflow",
    name: "FarmFlow",
    subtitle: "Agricultural Operations Management System",
    description:
      "Optimizing farm activities, supply chain management, and harvest yield tracking.",
    client: "Municipality of Agoo, La Union",
    tags: ["Agriculture", "Operations", "Supply Chain"],
    color: "#f59e0b",
  },
  {
    id: "edushare",
    name: "EduShare",
    subtitle: "Collaborative Learning Resource Exchange Platform",
    description:
      "Enabling students and educators to share learning materials seamlessly across departments.",
    client: "Polytechnic College of La Union",
    tags: ["Education", "Collaboration", "Platform"],
    color: "#ec4899",
  },
  {
    id: "fixtrack",
    name: "FixTrack",
    subtitle: "Maintenance Request Monitoring System",
    description:
      "Streamlined tracking, assignment, and resolution of facility maintenance issues.",
    client: "Polytechnic College of La Union",
    tags: ["Facilities", "Tracking", "Workflow"],
    color: "#f97316",
  },
  {
    id: "accreditation",
    name: "Accreditation Records",
    subtitle: "Accreditation Record Management System",
    description:
      "Organized handling of compliance documents securely and efficiently for institutional accreditation.",
    client: "Polytechnic College of La Union",
    tags: ["Compliance", "Records", "Education"],
    color: "#06b6d4",
  },
  {
    id: "qrvents",
    name: "QRVents",
    subtitle: "QR-Based Event Registration & Attendance System",
    description:
      "Ensuring fast check-ins and seamless event management through QR code technology.",
    client: "Polytechnic College of La Union",
    tags: ["Events", "QR Code", "Attendance"],
    color: "#8b5cf6",
  },
  {
    id: "rhu-appointment",
    name: "RHU Online Appointment",
    subtitle: "Rural Health Unit Online Appointment System",
    description:
      "Facilitating remote booking and organized patient scheduling for rural healthcare.",
    client: "Municipality of Agoo, La Union",
    tags: ["Healthcare", "Booking", "Government"],
    color: "#14b8a6",
  },
  {
    id: "library-system",
    name: "Library System",
    subtitle: "Library Management System",
    description:
      "Complete library management with catalog, borrowing, returns, and digital resource tracking.",
    client: "Polytechnic College of La Union",
    tags: ["Library", "Education", "Management"],
    color: "#6366f1",
  },
] as const;

// ===== Team Members =====
export const TEAM_MEMBERS = [
  {
    name: "Lead Developer",
    role: "Full-Stack Engineer",
    bio: "Architecting scalable solutions with modern tech stacks.",
  },
  {
    name: "UI/UX Designer",
    role: "Design Lead",
    bio: "Creating intuitive, user-centered digital experiences.",
  },
  {
    name: "Backend Engineer",
    role: "Systems Architect",
    bio: "Building robust APIs and database architectures.",
  },
  {
    name: "Frontend Developer",
    role: "UI Engineer",
    bio: "Crafting pixel-perfect, responsive interfaces.",
  },
] as const;

// ===== Testimonials =====
export const TESTIMONIALS = [
  {
    quote:
      "CODEVS transformed our disbursement process entirely. The system they built handles millions in transactions securely and efficiently.",
    name: "DOST Region 1",
    role: "Government Agency",
    rating: 5,
  },
  {
    quote:
      "The Alumni Tracking System exceeded our expectations. Our engagement with graduates has never been more organized and insightful.",
    name: "Polytechnic College of La Union",
    role: "Educational Institution",
    rating: 5,
  },
  {
    quote:
      "FarmFlow revolutionized how we manage agricultural operations. The real-time tracking is a game changer for our municipality.",
    name: "Municipality of Agoo",
    role: "Local Government Unit",
    rating: 5,
  },
  {
    quote:
      "CareLink made senior citizen assistance seamless. The resource allocation dashboard gives us complete visibility into our programs.",
    name: "Municipality of Agoo",
    role: "Social Services",
    rating: 5,
  },
  {
    quote:
      "Professional team, excellent communication, and a final product that truly delivers. CODEVS is our go-to technology partner.",
    name: "PCLU Administration",
    role: "Academic Partner",
    rating: 5,
  },
] as const;

// ===== Tech Stack =====
export const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Supabase",
  "Prisma",
  "Tailwind CSS",
  "Three.js",
  "Docker",
  "AWS",
  "Firebase",
  "Flutter",
  "Figma",
  "Git",
] as const;

// ===== Pricing Plans =====
export const PRICING_PLANS = [
  {
    name: "Starter",
    price: "₱25,000",
    period: "per project",
    description: "Perfect for small-scale applications and MVPs.",
    features: [
      "Single page web application",
      "Responsive design",
      "Basic database setup",
      "Up to 5 pages",
      "1 month support",
      "Source code delivery",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "₱75,000",
    period: "per project",
    description: "For full-featured systems and enterprise solutions.",
    features: [
      "Full-stack web application",
      "Custom UI/UX design",
      "Advanced database architecture",
      "Admin dashboard included",
      "User authentication & roles",
      "API development",
      "3 months support",
      "Deployment assistance",
    ],
    highlighted: true,
    cta: "Start Building",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "tailored quote",
    description: "Large-scale, mission-critical systems with ongoing support.",
    features: [
      "Everything in Professional",
      "Microservices architecture",
      "AI/ML integration",
      "Cloud infrastructure setup",
      "CI/CD pipeline",
      "Load testing & optimization",
      "6 months priority support",
      "Dedicated project manager",
      "SLA guarantee",
    ],
    highlighted: false,
    cta: "Contact Us",
  },
] as const;

// ===== Metadata =====
export const SITE_CONFIG = {
  name: "CODEVS",
  description:
    "Elite software development agency specializing in full-stack web applications, mobile apps, AI solutions, and digital transformation.",
  url: "https://codevs.dev",
  ogImage: "/og-image.png",
  creator: "CODEVS Team",
} as const;
