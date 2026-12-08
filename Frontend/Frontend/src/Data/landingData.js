import { Columns3, Users, TrendingUp, UserPlus, ListChecks, Rocket, Store, Briefcase } from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#usecases" },
  { label: "Login", href: "/login" },
];

export const stats = [
  { end: 20, decimals: 0, suffix: "+", label: "Active Teams", text: "Small teams already using TaskFlow to get work done." },
  { end: 250, decimals: 0, suffix: "+", label: "Tasks Completed", text: "From daily to-dos to full project launches." },
  { end: 95, decimals: 0, suffix: "%", label: "Uptime", text: "Reliable and secure for your team." },
  { end: 4.5, decimals: 1, suffix: "/5", label: "Customer Rating", text: "Early users love how simple it is." },
];

export const features = [
  { icon: Columns3, title: "Kanban Boards", text: "Visualize your work with intuitive kanban boards. Move tasks, set priorities, and keep your team aligned." },
  { icon: Users, title: "Team Collaboration", text: "Work together in real-time. Share updates, comment on tasks, and keep everyone in the loop." },
  { icon: TrendingUp, title: "Progress Tracking", text: "Get a clear view of your team's progress with simple, actionable insights and real-time updates." },
];

export const steps = [
  { icon: UserPlus, title: "Create your account", text: "Sign up for free and set up your workspace in minutes." },
  { icon: Users, title: "Invite your team", text: "Add your teammates and start collaborating right away." },
  { icon: ListChecks, title: "Start managing tasks", text: "Create tasks, set priorities, and track progress — all in one place." },
];

export const showcasePoints = [
  "Real-time collaboration",
  "Customizable workflows",
  "Works on web, iOS and Android",
];

export const useCases = [
  { icon: Rocket, title: "Startups", text: "Manage tasks and sprints in one place, and ship faster with a small team." },
  { icon: Store, title: "Small Businesses", text: "Keep daily work, maintenance and records organized without any paperwork." },
  { icon: Briefcase, title: "Freelancers & Agencies", text: "Handle every client's project on a single board without confusion." },
];


export const faqs = [
  { q: "Is TaskFlow free to use?", a: "Yes, you can create an account and start using all features for free." },
  { q: "Can I use it for my company?", a: "Yes, startups and small businesses can create a workspace and invite their team." },
  { q: "Is my data secure?", a: "Your data is encrypted and protected with secure JWT-based authentication." },
  { q: "Can I integrate with other tools?", a: "Integrations with popular tools are on our roadmap and coming soon." },
];

export const footerColumns = [
  { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
  { title: "Company", links: ["About Us", "Careers", "Blog", "Contact"] },
  { title: "Support", links: ["Help Center", "Privacy Policy", "Terms of Service"] },
];

export const socials = [
  { name: "Instagram", icon: FaInstagram, href: "#" },
  { name: "Facebook", icon: FaFacebookF, href: "#" },
  { name: "LinkedIn", icon: FaLinkedinIn, href: "#" },
  { name: "Twitter", icon: FaXTwitter, href: "#" },
  { name: "WhatsApp", icon: FaWhatsapp, href: "#" },
];

// Sirf landing page ke preview ke liye dummy data (real API data nahi)
export const previewColumns = [
  { title: "To Do", count: 4, color: "bg-slate-100", tasks: [
    { title: "Design landing page", user: "Sarah Johnson", date: "Apr 22", bar: "bg-sky-400" },
    { title: "API integration", user: "Michael Lee", date: "Apr 24", bar: "bg-orange-400" },
    { title: "Write documentation", user: "Emily Davis", date: "Apr 26", bar: "bg-red-400" } ] },
  { title: "In Progress", count: 3, color: "bg-indigo-50", tasks: [
    { title: "Build authentication", user: "David Wilson", date: "Apr 21", bar: "bg-fuchsia-400" },
    { title: "Frontend components", user: "Jessica Brown", date: "Apr 23", bar: "bg-orange-400" },
    { title: "Testing & bug fixes", user: "Chris Taylor", date: "Apr 25", bar: "bg-orange-400" } ] },
  { title: "Done", count: 4, color: "bg-green-50", tasks: [
    { title: "Project setup", user: "Sarah Johnson", date: "Apr 18", bar: "bg-green-400" },
    { title: "Database design", user: "Michael Lee", date: "Apr 19", bar: "bg-teal-400" },
    { title: "UI/UX updates", user: "Emily Davis", date: "Apr 20", bar: "bg-green-400" } ] },
];
