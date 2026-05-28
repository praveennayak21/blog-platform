// ===========================
//  THINKINK — app.js
// ===========================

// ---- Sample seed posts (Day 2 will use localStorage) ----
const SEED_POSTS = [
  {
    id: 1,
    title: "How I Built My First Web App in 7 Days",
    excerpt: "Starting from scratch with zero frameworks — just HTML, CSS, and vanilla JavaScript. Here's everything I learned along the way.",
    category: "tutorial",
    emoji: "🛠️",
    date: "May 20, 2025",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Why I Quit Social Media for 30 Days",
    excerpt: "An honest reflection on productivity, boredom, and what I actually found on the other side of the dopamine loop.",
    category: "life",
    emoji: "📵",
    date: "May 15, 2025",
    readTime: "4 min read"
  },
  {
    id: 3,
    title: "The Future of AI in Everyday Software",
    excerpt: "AI isn't replacing developers — it's changing what developers spend their time on. A pragmatic look at the shift.",
    category: "tech",
    emoji: "🤖",
    date: "May 10, 2025",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "Stop Waiting to Feel Ready",
    excerpt: "Readiness is a myth. The best time to start your project, your blog, or your career change was yesterday. The second best time is now.",
    category: "opinion",
    emoji: "🚀",
    date: "May 5, 2025",
    readTime: "3 min read"
  },
  {
    id: 5,
    title: "CSS Grid vs Flexbox: When to Use Which",
    excerpt: "After years of confusion, here's my simple mental model for choosing between Grid and Flexbox every single time.",
    category: "tutorial",
    emoji: "🎨",
    date: "Apr 28, 2025",
    readTime: "5 min read"
  },
  {
    id: 6,
    title: "Lessons from My First Open Source Contribution",
    excerpt: "It took me 3 weeks to submit one pull request. Here's what made it terrifying, and why I'd do it again in a heartbeat.",
    category: "tech",
    emoji: "🌐",
    date: "Apr 20, 2025",
    readTime: "7 min read"
  }
];

// ---- Load posts from localStorage or seed ----
function getPosts() {
  const stored = localStorage.getItem("thinkink_posts");
  if (stored) return JSON.parse(stored);
  localStorage.setItem("thinkink_posts", JSON.stringify(SEED_POSTS));
  return SEED_POSTS;
}

// ---- Build a card element ----
function createCard(post) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.cat = post.category;
  card.style.animationDelay = `${Math.random() * 0.2}s`;

  card.innerHTML = `
    <div class="card-thumb">${post.emoji || "📝"}</div>
    <div class="card-body">
      <span class="card-cat">${post.category}</span>
      <h2 class="card-title">${post.title}</h2>
      <p class="card-excerpt">${post.excerpt}</p>
      <div class="card-footer">
        <span>${post.date} · ${post.readTime}</span>
        <a class="card-read" href="post.html?id=${post.id}">Read →</a>
      </div>
    </div>
  `;

  card.addEventListener("click", (e) => {
    if (!e.target.classList.contains("card-read")) {
      window.location.href = `post.html?id=${post.id}`;
    }
  });

  return card;
}

// ---- Render posts ----
function renderPosts(posts) {
  const grid = document.getElementById("postsGrid");
  const empty = document.getElementById("emptyState");

  grid.innerHTML = "";

  if (!posts.length) {
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  posts.forEach(post => grid.appendChild(createCard(post)));
}

// ---- Filter + Search logic ----
let activeCategory = "all";

function applyFilters() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const posts  = getPosts();

  const filtered = posts.filter(post => {
    const matchCat  = activeCategory === "all" || post.category === activeCategory;
    const matchText = post.title.toLowerCase().includes(query) ||
                      post.excerpt.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  renderPosts(filtered);
}

// ---- Event listeners ----
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    applyFilters();
  });
});

document.getElementById("searchInput").addEventListener("input", applyFilters);

// ---- Init ----
applyFilters();
