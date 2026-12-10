
const courses = [
  {
    icon: "📐",
    name: "Mathematics",
    category: "High School",
    description: "Learn mathematics step by step."
  },
  {
    icon: "⚛️",
    name: "Physics",
    category: "High School",
    description: "Understand the laws of nature."
  },
  {
    icon: "🧪",
    name: "Chemistry",
    category: "High School",
    description: "Explore chemical science."
  },
  {
    icon: "💻",
    name: "Computer Science",
    category: "University",
    description: "Learn computing and programming."
  },
  {
    icon: "🌱",
    name: "Biology",
    category: "High School",
    description: "Discover living organisms."
  },
  {
    icon: "📊",
    name: "Economics",
    category: "University",
    description: "Understand economic principles."
  },
  {
    icon: "⚙️",
    name: "Engineering",
    category: "University",
    description: "Explore engineering fundamentals."
  },
  {
    icon: "📖",
    name: "English",
    category: "All Students",
    description: "Improve your English skills."
  }
];

const translations = {
  en: {
    heroTag: "YOUR EDUCATION, YOUR FUTURE",
    heroTitle: "Learn Today.<br>Lead Tomorrow.",
    heroText: "Discover courses, study materials and examinations in one learning platform.",
    exploreBtn: "Explore Courses →",
    welcomeTitle: "Welcome to Ethio Learn",
    welcomeText: "A learning platform for high school and university students.",
    coursesTitle: "Explore Courses",
    coursesSubtitle: "Choose your learning category.",
    search: "Search courses...",
    featuresTitle: "Learning Tools",
    notesTitle: "Study Notes",
    notesText: "Read learning materials.",
    examTitle: "Examinations",
    examText: "Practice and test your knowledge.",
    tutorTitle: "AI Tutor",
    tutorText: "Get help understanding subjects.",
    gpaTitle: "GPA Calculator",
    gpaText: "Calculate academic performance.",
    navHome: "Home",
    navCourses: "Courses",
    navStudy: "Study",
    navAccount: "Account",
    login: "Login",
    start: "View Course",
    empty: "No courses found.",
    selected: "You selected"
  },

  om: {
    heroTag: "BARUMSA KEETI, EGEREE KEETI",
    heroTitle: "Har'a Baradhu.<br>Boru Milkaa'i.",
    heroText: "Barnoota, kitaabota fi qormaata bakka tokkootti argadhu.",
    exploreBtn: "Barnoota Ilaali →",
    welcomeTitle: "Baga gara Ethio Learn dhuftan",
    welcomeText: "Waltajjii barnootaa barattoota mana barumsaa fi yunivarsiitiif.",
    coursesTitle: "Barnoota Filadhu",
    coursesSubtitle: "Gosa barnootaa kee filadhu.",
    search: "Barnoota barbaadi...",
    featuresTitle: "Meeshaalee Barnootaa",
    notesTitle: "Yaadannoo",
    notesText: "Meeshaalee barnootaa dubbisi.",
    examTitle: "Qormaata",
    examText: "Shaakali, beekumsa kee madaali.",
    tutorTitle: "Barsiisaa AI",
    tutorText: "Gargaarsa barnootaa argadhu.",
    gpaTitle: "Herrega GPA",
    gpaText: "Bu'aa barnootaa kee shallagi.",
    navHome: "Mana",
    navCourses: "Barnoota",
    navStudy: "Qo'annoo",
    navAccount: "Herrega",
    login: "Seeni",
    start: "Barnoota Ilaali",
    empty: "Barnoonni hin argamne.",
    selected: "Ati filatte"
  },

  am: {
    heroTag: "ትምህርትዎ፣ የወደፊትዎ",
    heroTitle: "ዛሬ ይማሩ።<br>ነገ ይምሩ።",
    heroText: "ትምህርቶችን፣ የጥናት መርጃዎችን እና ፈተናዎችን በአንድ ቦታ ያግኙ።",
    exploreBtn: "ትምህርቶችን ይመልከቱ →",
    welcomeTitle: "ወደ Ethio Learn እንኳን በደህና መጡ",
    welcomeText: "ለሁለተኛ ደረጃ እና ለዩኒቨርሲቲ ተማሪዎች የትምህርት መድረክ።",
    coursesTitle: "ትምህርቶችን ይምረጡ",
    coursesSubtitle: "የትምህርት ዘርፍዎን ይምረጡ።",
    search: "ትምህርቶችን ይፈልጉ...",
    featuresTitle: "የትምህርት መሣሪያዎች",
    notesTitle: "የጥናት ማስታወሻዎች",
    notesText: "የትምህርት መርጃዎችን ያንብቡ።",
    examTitle: "ፈተናዎች",
    examText: "ይለማመዱ እና እውቀትዎን ይፈትኑ።",
    tutorTitle: "AI አስተማሪ",
    tutorText: "የትምህርት እገዛ ያግኙ።",
    gpaTitle: "GPA ማስያ",
    gpaText: "የትምህርት ውጤትዎን ያስሉ።",
    navHome: "መነሻ",
    navCourses: "ትምህርቶች",
    navStudy: "ጥናት",
    navAccount: "መለያ",
    login: "ግባ",
    start: "ትምህርቱን ይመልከቱ",
    empty: "ምንም ትምህርት አልተገኘም።",
    selected: "መርጠዋል"
  }
};

function renderCourses(search = "") {
  const container = document.getElementById("courseList");
  const lang = document.getElementById("languageSelect").value;
  const t = translations[lang];

  const filtered = courses.filter(course =>
    (course.name + " " + course.category)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    container.innerHTML = `<p>${t.empty}</p>`;
    return;
  }

  container.innerHTML = filtered.map(course => `
    <article class="course-card">
      <div class="course-icon">${course.icon}</div>
      <h3>${course.name}</h3>
      <p>${course.category}</p>
      <p>${course.description}</p>
      <button class="course-button"
        data-course="${course.name}">
        ${t.start}
      </button>
    </article>
  `).join("");
}

function changeLanguage(lang) {
  const t = translations[lang];

  Object.keys(t).forEach(key => {
    const element = document.getElementById(key);

    if (element) {
      if (key === "heroTitle") {
        element.innerHTML = t[key];
      } else if (key === "search") {
        element.placeholder = t[key];
      } else {
        element.textContent = t[key];
      }
    }
  });

  document.getElementById("loginBtn").textContent = t.login;
  document.documentElement.lang = lang;

  renderCourses(document.getElementById("searchInput").value);
}

document.getElementById("languageSelect")
  .addEventListener("change", event => {
    changeLanguage(event.target.value);
  });

document.getElementById("searchInput")
  .addEventListener("input", event => {
    renderCourses(event.target.value);
  });

document.getElementById("courseList")
  .addEventListener("click", event => {
    const button = event.target.closest(".course-button");

    if (button) {
      const name = button.dataset.course;
      const lang = document.getElementById("languageSelect").value;

      alert(translations[lang].selected + ": " + name);
    }
  });

document.getElementById("loginBtn")
  .addEventListener("click", () => {
    alert("Student registration and login will be added in Phase 2.");
  });

document.getElementById("navProfile")
  .addEventListener("click", event => {
    event.preventDefault();
    alert("Student profile will be added in Phase 2.");
  });

// Start the application
renderCourses();
changeLanguage("en");
