// Sirf dummy data. Baad mein yahan ki jagah Spring Boot API se data aayega.
// Shapes backend entities se match karte hain: status = TODO | IN_PROGRESS | DONE,
// priority = HIGH | MEDIUM | LOW

export const admin = { name: "Alex Carter", role: "ADMIN" };

export const employees = [
  { id: 1, name: "Rahul Sharma", email: "rahul@company.com" },
  { id: 2, name: "Priya Verma", email: "priya@company.com" },
  { id: 3, name: "Amit Singh", email: "amit@company.com" },
  { id: 4, name: "Neha Gupta", email: "neha@company.com" },
];

export const projects = [
  { id: 1, title: "Sharma Traders Website", clientName: "Sharma Traders",
    description: "Company website redesign with product catalogue and contact form.", deadline: "2026-11-20" },
  { id: 2, title: "FreshKart Mobile App", clientName: "FreshKart",
    description: "Grocery delivery app with login, cart and payments.", deadline: "2026-12-05" },
  { id: 3, title: "Bright Dental Marketing", clientName: "Bright Dental",
    description: "Blog content, social media posters and Google Ads campaign.", deadline: "2026-11-12" },
];

export const tasks = [
  { id: 1, title: "Design homepage layout", description: "Hero, features and footer sections.", projectId: 1, assigneeId: 1, status: "DONE", priority: "HIGH", workDate: "2026-10-28" },
  { id: 2, title: "Build responsive navbar", description: "Mobile menu and sticky header.", projectId: 1, assigneeId: 2, status: "DONE", priority: "MEDIUM", workDate: "2026-10-29" },
  { id: 3, title: "Integrate contact form", description: "Validation and email sending.", projectId: 1, assigneeId: 1, status: "IN_PROGRESS", priority: "MEDIUM", workDate: "2026-10-29" },
  { id: 4, title: "Product page UI", description: "Product grid, filters and detail page.", projectId: 1, assigneeId: 2, status: "TODO", priority: "HIGH", workDate: "2026-10-31" },
  { id: 5, title: "SEO meta tags", description: "Titles, descriptions and Open Graph tags.", projectId: 1, assigneeId: 3, status: "TODO", priority: "LOW", workDate: "2026-11-02" },
  { id: 6, title: "Setup React Native project", description: "Project setup and folder structure.", projectId: 2, assigneeId: 3, status: "DONE", priority: "HIGH", workDate: "2026-10-27" },
  { id: 7, title: "Login and signup screens", description: "Forms with validation.", projectId: 2, assigneeId: 4, status: "IN_PROGRESS", priority: "HIGH", workDate: "2026-10-30" },
  { id: 8, title: "Product listing API", description: "Connect product list to backend.", projectId: 2, assigneeId: 3, status: "IN_PROGRESS", priority: "MEDIUM", workDate: "2026-10-31" },
  { id: 9, title: "Cart screen", description: "Add, remove and update quantity.", projectId: 2, assigneeId: 4, status: "TODO", priority: "MEDIUM", workDate: "2026-11-03" },
  { id: 10, title: "Payment integration", description: "Razorpay checkout flow.", projectId: 2, assigneeId: 1, status: "TODO", priority: "HIGH", workDate: "2026-11-05" },
  { id: 11, title: "Write 4 blog posts", description: "Dental care tips for patients.", projectId: 3, assigneeId: 4, status: "DONE", priority: "LOW", workDate: "2026-10-26" },
  { id: 12, title: "Design social media posters", description: "Festive offer posters.", projectId: 3, assigneeId: 2, status: "DONE", priority: "MEDIUM", workDate: "2026-10-28" },
  { id: 13, title: "Google Ads campaign setup", description: "Keywords, ad copy and budget.", projectId: 3, assigneeId: 2, status: "IN_PROGRESS", priority: "HIGH", workDate: "2026-10-30" },
  { id: 14, title: "Monthly report", description: "Leads and traffic summary.", projectId: 3, assigneeId: 4, status: "TODO", priority: "LOW", workDate: "2026-11-01" },
];

export const activity = [
  { id: 1, user: "Rahul Sharma", text: "marked “Design homepage layout” as Done", time: "10 min ago" },
  { id: 2, user: "Priya Verma", text: "started “Google Ads campaign setup”", time: "35 min ago" },
  { id: 3, user: "Neha Gupta", text: "started “Login and signup screens”", time: "1 hour ago" },
  { id: 4, user: "Amit Singh", text: "marked “Setup React Native project” as Done", time: "3 hours ago" },
  { id: 5, user: "Priya Verma", text: "marked “Design social media posters” as Done", time: "Yesterday" },
];

// ---- helpers (backend ke aggregate queries ki jagah, abhi frontend pe) ----
export const getEmployee = (id) => employees.find((e) => e.id === id);
export const getProject = (id) => projects.find((p) => p.id === id);

export const getProjectStats = (projectId) => {
  const list = tasks.filter((t) => t.projectId === projectId);
  const done = list.filter((t) => t.status === "DONE").length;
  const memberIds = [...new Set(list.map((t) => t.assigneeId))];
  return {
    total: list.length,
    done,
    progress: list.length ? Math.round((done / list.length) * 100) : 0,
    members: memberIds.map(getEmployee),
  };
};
