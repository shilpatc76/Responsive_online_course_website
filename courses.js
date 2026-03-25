// ══════════════════════════════════════════
//  LEARNIFY — Course Data & Rendering
// ══════════════════════════════════════════

const COURSES = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp 2024",
    category: "Development",
    instructor: "Sarah Johnson",
    instructorInitials: "SJ",
    rating: 4.9,
    reviews: 12480,
    students: 54200,
    duration: "42h 30m",
    lessons: 312,
    level: "Beginner",
    price: 89,
    originalPrice: 199,
    emoji: "💻",
    gradient: "linear-gradient(135deg, #1a1a4e 0%, #0d2b54 100%)",
    tags: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    description: "Master web development from scratch. Build real projects with the latest technologies.",
    featured: true
  },
  {
    id: 2,
    title: "UI/UX Design Mastery: Figma to Prototype",
    category: "Design",
    instructor: "Alex Chen",
    instructorInitials: "AC",
    rating: 4.8,
    reviews: 8930,
    students: 38100,
    duration: "28h 15m",
    lessons: 189,
    level: "Intermediate",
    price: 74,
    originalPrice: 179,
    emoji: "🎨",
    gradient: "linear-gradient(135deg, #2d1b4e 0%, #4a1942 100%)",
    tags: ["Figma", "Prototyping", "User Research", "Design Systems"],
    description: "Create stunning user interfaces and seamless user experiences. From wireframes to polished prototypes.",
    featured: true
  },
  {
    id: 3,
    title: "Machine Learning & AI Fundamentals",
    category: "Data Science",
    instructor: "Dr. Marcus Rivera",
    instructorInitials: "MR",
    rating: 4.9,
    reviews: 15670,
    students: 72300,
    duration: "56h 00m",
    lessons: 421,
    level: "Intermediate",
    price: 109,
    originalPrice: 249,
    emoji: "🤖",
    gradient: "linear-gradient(135deg, #0f2740 0%, #1a3a4a 100%)",
    tags: ["Python", "TensorFlow", "Neural Networks", "NLP"],
    description: "Dive deep into machine learning algorithms, neural networks, and AI applications.",
    featured: true
  },
  {
    id: 4,
    title: "iOS & SwiftUI App Development",
    category: "Development",
    instructor: "Emma Watson",
    instructorInitials: "EW",
    rating: 4.7,
    reviews: 6240,
    students: 28900,
    duration: "34h 20m",
    lessons: 256,
    level: "Intermediate",
    price: 79,
    originalPrice: 189,
    emoji: "📱",
    gradient: "linear-gradient(135deg, #1a2e1a 0%, #0d3326 100%)",
    tags: ["Swift", "SwiftUI", "Xcode", "iOS 17"],
    description: "Build beautiful, native iOS applications using Swift and the latest SwiftUI framework.",
    featured: false
  },
  {
    id: 5,
    title: "Digital Marketing & Growth Hacking",
    category: "Marketing",
    instructor: "James Miller",
    instructorInitials: "JM",
    rating: 4.6,
    reviews: 9820,
    students: 45600,
    duration: "24h 45m",
    lessons: 178,
    level: "Beginner",
    price: 59,
    originalPrice: 149,
    emoji: "📈",
    gradient: "linear-gradient(135deg, #2d1a00 0%, #3d2200 100%)",
    tags: ["SEO", "Social Media", "Analytics", "Email Marketing"],
    description: "Master digital marketing strategies to grow your business and reach millions of customers.",
    featured: false
  },
  {
    id: 6,
    title: "Python for Data Analysis & Visualization",
    category: "Data Science",
    instructor: "Dr. Lisa Park",
    instructorInitials: "LP",
    rating: 4.8,
    reviews: 11350,
    students: 63200,
    duration: "38h 15m",
    lessons: 287,
    level: "Beginner",
    price: 69,
    originalPrice: 169,
    emoji: "🐍",
    gradient: "linear-gradient(135deg, #0d1f3d 0%, #162040 100%)",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    description: "Analyze real-world data and create stunning visualizations using Python's top libraries.",
    featured: false
  },
  {
    id: 7,
    title: "Photography Masterclass: From Beginner to Pro",
    category: "Photography",
    instructor: "Carlos Diaz",
    instructorInitials: "CD",
    rating: 4.7,
    reviews: 7640,
    students: 34500,
    duration: "22h 30m",
    lessons: 145,
    level: "Beginner",
    price: 49,
    originalPrice: 129,
    emoji: "📷",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2a1a2e 100%)",
    tags: ["Composition", "Lighting", "Photoshop", "Lightroom"],
    description: "Master the art of photography. Capture breathtaking images in any situation.",
    featured: false
  },
  {
    id: 8,
    title: "Cybersecurity & Ethical Hacking",
    category: "Development",
    instructor: "Ryan O'Brien",
    instructorInitials: "RO",
    rating: 4.8,
    reviews: 5920,
    students: 26700,
    duration: "48h 00m",
    lessons: 334,
    level: "Advanced",
    price: 99,
    originalPrice: 219,
    emoji: "🔐",
    gradient: "linear-gradient(135deg, #0d2010 0%, #1a1a0d 100%)",
    tags: ["Linux", "Penetration Testing", "Network Security", "CTF"],
    description: "Learn ethical hacking techniques and become a certified cybersecurity professional.",
    featured: false
  },
  {
    id: 9,
    title: "Business Strategy & Entrepreneurship",
    category: "Business",
    instructor: "Priya Sharma",
    instructorInitials: "PS",
    rating: 4.6,
    reviews: 8140,
    students: 41300,
    duration: "18h 40m",
    lessons: 132,
    level: "Intermediate",
    price: 64,
    originalPrice: 159,
    emoji: "🚀",
    gradient: "linear-gradient(135deg, #2a0d1a 0%, #3d1520 100%)",
    tags: ["Strategy", "Startup", "Finance", "Leadership"],
    description: "Build and scale your business with proven strategies from top entrepreneurs.",
    featured: false
  },
  {
    id: 10,
    title: "Cloud Architecture with AWS & DevOps",
    category: "Development",
    instructor: "Michael Torres",
    instructorInitials: "MT",
    rating: 4.9,
    reviews: 7290,
    students: 31800,
    duration: "52h 15m",
    lessons: 398,
    level: "Advanced",
    price: 119,
    originalPrice: 279,
    emoji: "☁️",
    gradient: "linear-gradient(135deg, #0d1a2e 0%, #0a1525 100%)",
    tags: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
    description: "Master cloud infrastructure and DevOps practices on Amazon Web Services.",
    featured: false
  },
  {
    id: 11,
    title: "Graphic Design: Adobe Creative Suite",
    category: "Design",
    instructor: "Sophia Lee",
    instructorInitials: "SL",
    rating: 4.7,
    reviews: 6870,
    students: 29400,
    duration: "30h 00m",
    lessons: 210,
    level: "Beginner",
    price: 0,
    originalPrice: 139,
    emoji: "✏️",
    gradient: "linear-gradient(135deg, #1a0d33 0%, #2d1a4a 100%)",
    tags: ["Photoshop", "Illustrator", "InDesign", "Branding"],
    description: "Master Adobe's creative tools and become a professional graphic designer.",
    featured: false
  },
  {
    id: 12,
    title: "Finance & Investment for Beginners",
    category: "Business",
    instructor: "David Kim",
    instructorInitials: "DK",
    rating: 4.5,
    reviews: 10230,
    students: 58700,
    duration: "16h 20m",
    lessons: 98,
    level: "Beginner",
    price: 0,
    originalPrice: 119,
    emoji: "💰",
    gradient: "linear-gradient(135deg, #0d2011 0%, #162a18 100%)",
    tags: ["Stocks", "Crypto", "Real Estate", "ETFs"],
    description: "Build financial literacy and start your investing journey with confidence.",
    featured: false
  }
];

const CATEGORIES = ["All", "Development", "Design", "Data Science", "Marketing", "Business", "Photography"];

// ── Badge color map ───────────────────────
function getBadgeClass(category) {
  const map = {
    "Development": "badge-purple",
    "Design": "badge-pink",
    "Data Science": "badge-cyan",
    "Marketing": "badge-green",
    "Business": "badge-pink",
    "Photography": "badge-cyan"
  };
  return map[category] || "badge-purple";
}

function getLevelBadge(level) {
  const map = { Beginner: "badge-green", Intermediate: "badge-cyan", Advanced: "badge-pink" };
  return map[level] || "badge-purple";
}

// ── Render Stars ──────────────────────────
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "★".repeat(full);
  if (half) stars += "☆";
  return stars;
}

// ── Render a single course card ───────────
function renderCourseCard(course, link = "course-detail.html") {
  const priceHTML = course.price === 0
    ? `<span class="course-price free">Free</span>`
    : `<span class="course-price">$${course.price}</span><span class="course-price-original">$${course.originalPrice}</span>`;

  return `
    <article class="course-card reveal" onclick="location.href='${link}?id=${course.id}'">
      <div class="course-thumb" style="background:${course.gradient}">
        <div class="course-thumb-emoji">${course.emoji}</div>
        <span class="badge ${getBadgeClass(course.category)}">${course.category}</span>
        <div class="course-duration">⏱ ${course.duration}</div>
      </div>
      <div class="course-body">
        <p class="course-category">${course.level}</p>
        <h3 class="course-title">${course.title}</h3>
        <div class="course-instructor">
          <div class="instructor-avatar">${course.instructorInitials}</div>
          <span class="instructor-name">${course.instructor}</span>
        </div>
        <div class="course-meta">
          <span class="stars">${renderStars(course.rating)}</span>
          <span class="course-rating">${course.rating}</span>
          <span class="course-reviews">(${course.reviews.toLocaleString()})</span>
        </div>
        <div class="course-footer">
          <div>${priceHTML}</div>
          <button class="enroll-btn" onclick="event.stopPropagation(); location.href='${link}?id=${course.id}'">Enroll →</button>
        </div>
      </div>
    </article>
  `;
}

// ── Render Featured Courses (homepage) ────
function renderFeaturedCourses() {
  const grid = document.getElementById('featured-courses-grid');
  if (!grid) return;
  const featured = COURSES.filter(c => c.featured);
  grid.innerHTML = featured.map(c => renderCourseCard(c)).join('');
}

// ── Render All Courses (courses page) ─────
let currentCategory = "All";
let currentSearch = "";

function renderAllCourses() {
  const grid = document.getElementById('all-courses-grid');
  const count = document.getElementById('results-count');
  if (!grid) return;

  const filtered = COURSES.filter(course => {
    const matchCat = currentCategory === "All" || course.category === currentCategory;
    const matchSearch = course.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
                        course.instructor.toLowerCase().includes(currentSearch.toLowerCase()) ||
                        course.tags.some(t => t.toLowerCase().includes(currentSearch.toLowerCase()));
    return matchCat && matchSearch;
  });

  if (count) count.textContent = `Showing ${filtered.length} of ${COURSES.length} courses`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results" style="grid-column:1/-1">
        <div class="emoji">🔍</div>
        <p>No courses found. Try a different search or category.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => renderCourseCard(c)).join('');
  initReveal();
}

// ── Category tabs ─────────────────────────
function initCategoryTabs() {
  const tabsContainer = document.getElementById('category-tabs');
  if (!tabsContainer) return;

  tabsContainer.innerHTML = CATEGORIES.map((cat, i) =>
    `<button class="cat-tab ${i === 0 ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
  ).join('');

  tabsContainer.addEventListener('click', e => {
    if (!e.target.classList.contains('cat-tab')) return;
    tabsContainer.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentCategory = e.target.dataset.cat;
    renderAllCourses();
  });
}

// ── Search input ──────────────────────────
function initSearch() {
  const input = document.getElementById('course-search');
  if (!input) return;
  input.addEventListener('input', e => {
    currentSearch = e.target.value;
    renderAllCourses();
  });
}

// ── Sidebar checkboxes filter ─────────────
function initSidebarFilters() {
  const sidebar = document.getElementById('sidebar-filters');
  if (!sidebar) return;
  sidebar.addEventListener('change', () => {
    renderAllCourses();
  });
}
