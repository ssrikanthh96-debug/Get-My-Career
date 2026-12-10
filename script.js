/* ---------- DATA (sample data for demo) ---------- */
const careers = [
  { name: "Software Engineer", field: "IT", qual: "B.Tech/BE in CS or IT, BCA, or equivalent self-taught skills", skills: ["Programming", "Problem solving", "Databases", "Git"], path: "Intern → Junior developer → Senior developer → Tech lead or architect" },
  { name: "Data Analyst", field: "IT", qual: "Any degree with maths or statistics, plus analytics skills", skills: ["Excel", "SQL", "Statistics", "Data visualisation"], path: "Analyst → Senior analyst → Data scientist or analytics manager" },
  { name: "Mechanical / Civil Engineer", field: "Engineering", qual: "B.Tech/BE or Diploma in the chosen branch", skills: ["Design basics", "CAD tools", "Maths", "Teamwork"], path: "Trainee engineer → Project engineer → Project manager" },
  { name: "Doctor (MBBS)", field: "Medicine", qual: "12th with PCB, then NEET-UG and MBBS", skills: ["Biology", "Empathy", "Decision making", "Long-term study"], path: "MBBS → Internship → PG specialisation → Consultant" },
  { name: "Business Manager", field: "Management", qual: "BBA or any degree, then MBA (optional)", skills: ["Communication", "Leadership", "Planning", "Excel"], path: "Executive → Manager → Senior manager → Director" },
  { name: "Civil Services / Government Officer", field: "Government Jobs", qual: "Any graduation for most central exams (check each notification)", skills: ["General knowledge", "Writing", "Reasoning", "Consistency"], path: "Prepare → Exam → Training → Posting and promotion" },
  { name: "UI/UX Designer", field: "Design", qual: "B.Des, any degree with a strong portfolio, or certification", skills: ["Sketching", "Figma", "User research", "Visual design"], path: "Junior designer → Designer → Senior designer → Design lead" },
  { name: "Research Scientist", field: "Science", qual: "B.Sc, M.Sc, then PhD for research roles", skills: ["Curiosity", "Lab methods", "Maths", "Scientific writing"], path: "M.Sc → PhD → Postdoc → Scientist or professor" },
  { name: "Chartered Accountant / Finance Analyst", field: "Commerce", qual: "B.Com plus CA, CMA or CFA, or MBA Finance", skills: ["Accounting", "Numerical ability", "Excel", "Ethics"], path: "Articleship → Accountant → Finance manager → CFO" },
  { name: "Startup Founder", field: "Entrepreneurship", qual: "No fixed qualification; domain knowledge and business skills help", skills: ["Problem finding", "Sales", "Resilience", "Money basics"], path: "Idea → Prototype → First customers → Funding or profit → Scale" }
];

const courses = [
  { id: "c1", name: "Diploma in Engineering", level: "Diploma", duration: "3 years", elig: "10th pass", admission: "State polytechnic entrance or merit", jobs: "Junior engineer, technician; can join B.Tech in the 2nd year (lateral entry)" },
  { id: "c2", name: "B.Tech / BE Computer Science", level: "Undergraduate", duration: "4 years", elig: "12th with Physics, Chemistry, Maths", admission: "JEE Main or state entrance exams", jobs: "Software engineer, data analyst, system administrator" },
  { id: "c3", name: "MBBS", level: "Undergraduate", duration: "5.5 years including internship", elig: "12th with Physics, Chemistry, Biology", admission: "NEET-UG and counselling", jobs: "Doctor, medical officer, specialist after PG" },
  { id: "c4", name: "BBA", level: "Undergraduate", duration: "3 years", elig: "12th in any stream", admission: "Merit or college entrance test", jobs: "Management trainee, marketing or HR executive" },
  { id: "c5", name: "B.Com", level: "Undergraduate", duration: "3 years", elig: "12th, Commerce preferred", admission: "Merit or university entrance test", jobs: "Accountant, banking, CA/CMA pathway" },
  { id: "c6", name: "B.Sc (Physics / Chemistry / Maths)", level: "Undergraduate", duration: "3 years", elig: "12th with Science", admission: "Merit or university entrance test", jobs: "Researcher, teacher, data roles after further study" },
  { id: "c7", name: "B.Des (Design)", level: "Undergraduate", duration: "4 years", elig: "12th in any stream", admission: "Design entrance exams and portfolio", jobs: "UI/UX, graphic, product or fashion designer" },
  { id: "c8", name: "MBA", level: "Postgraduate", duration: "2 years", elig: "Bachelor's degree in any stream", admission: "CAT, MAT, state or college-level exams, plus interview", jobs: "Manager, consultant, analyst" },
  { id: "c9", name: "M.Tech", level: "Postgraduate", duration: "2 years", elig: "B.Tech/BE in a relevant branch", admission: "GATE or institute entrance", jobs: "Specialist engineer, research, teaching" },
  { id: "c10", name: "Certificate in Web Development", level: "Certification", duration: "3 to 6 months", elig: "Basic computer knowledge", admission: "Open enrolment on most platforms", jobs: "Junior web developer, freelancer" }
];

const scholarships = [
  { id: "s1", name: "Sample Merit Scholarship for 10th Pass Students", type: "Government", level: "10th", amount: "Up to ₹10,000 per year", deadline: "2027-02-15", docs: "Marksheet, income certificate, ID proof", elig: "Minimum 60% marks; family income limit applies", verified: false },
  { id: "s2", name: "Sample Higher Secondary Support Grant", type: "Private", level: "12th", amount: "₹15,000 one time", deadline: "2027-01-20", docs: "Marksheet, bank passbook, essay", elig: "Science or Commerce stream; 75% marks", verified: false },
  { id: "s3", name: "Sample Undergraduate Excellence Award", type: "Government", level: "Undergraduate", amount: "Up to ₹20,000 per year", deadline: "2027-03-31", docs: "College ID, previous marksheet, income certificate", elig: "Enrolled in a recognised college", verified: false },
  { id: "s4", name: "Sample Women in Technology Scholarship", type: "Private", level: "Undergraduate", amount: "₹50,000 per year", deadline: "2027-04-10", docs: "Resume, recommendation letter, marksheets", elig: "Female students in engineering or IT courses", verified: false },
  { id: "s5", name: "Sample Postgraduate Research Fellowship", type: "Government", level: "Postgraduate", amount: "₹25,000 per month", deadline: "2027-02-28", docs: "Admission proof, research proposal", elig: "Full-time PG or research students", verified: false }
];

const placements = [
  { id: "p1", company: "Sample Tech Pvt Ltd", role: "Web Development Intern", type: "Internship", elig: "Pursuing B.Tech or BCA", skills: "HTML, CSS, JavaScript", location: "Bengaluru (hybrid)", pay: "₹10,000 to ₹15,000 per month", deadline: "2027-01-31" },
  { id: "p2", company: "Sample Manufacturing Co.", role: "Graduate Engineer Trainee", type: "Entry-level job", elig: "B.Tech Mechanical or Electrical, 60%+", skills: "CAD, basic circuits, teamwork", location: "Pune", pay: "Not stated", deadline: "2027-02-20" },
  { id: "p3", company: "Sample Finance Services", role: "Junior Accounts Apprentice", type: "Apprenticeship", elig: "B.Com or equivalent", skills: "Tally, Excel, accounting basics", location: "Chennai", pay: "Stipend as per norms", deadline: "2027-03-05" },
  { id: "p4", company: "Sample Design Studio", role: "UI/UX Design Intern", type: "Internship", elig: "Design students with a portfolio", skills: "Figma, wireframing, user research", location: "Remote", pay: "₹8,000 per month", deadline: "2027-01-25" }
];

const questions = [
  { cat: "Logical reasoning", q: "Find the next letter in the series: A, C, F, J, ?", opts: ["N", "O", "P", "Q"], ans: 1 },
  { cat: "Logical reasoning", q: "If all pens are tools and all tools are useful, then all pens are:", opts: ["Useful", "Not useful", "Sometimes useful", "Cannot say"], ans: 0 },
  { cat: "Numerical ability", q: "A shirt costs ₹800 after a 20% discount. What was the original price?", opts: ["₹960", "₹1,000", "₹1,040", "₹900"], ans: 1 },
  { cat: "Numerical ability", q: "What is 15% of 240?", opts: ["32", "34", "36", "38"], ans: 2 },
  { cat: "Verbal ability", q: "Choose the correctly spelled word.", opts: ["Acommodation", "Accomodation", "Accommodation", "Acomodation"], ans: 2 },
  { cat: "Verbal ability", q: "Which word is closest in meaning to 'abundant'?", opts: ["Rare", "Plentiful", "Weak", "Hidden"], ans: 1 },
  { cat: "Analytical thinking", q: "A shop sells 40, 45 and 50 units on Monday, Tuesday and Wednesday. If the trend continues, how many on Friday?", opts: ["55", "60", "65", "70"], ans: 1 },
  { cat: "Analytical thinking", q: "5 machines make 5 items in 5 minutes. How long will 100 machines take to make 100 items?", opts: ["100 minutes", "20 minutes", "5 minutes", "1 minute"], ans: 2 },
  { cat: "Technical aptitude", q: "What is the binary number 101 in decimal?", opts: ["3", "4", "5", "6"], ans: 2 },
  { cat: "Technical aptitude", q: "Which data structure follows first-in, first-out order?", opts: ["Stack", "Queue", "Tree", "Graph"], ans: 1 },
  { cat: "General knowledge", q: "What is the capital of Karnataka?", opts: ["Mysuru", "Hubballi", "Bengaluru", "Mangaluru"], ans: 2 },
  { cat: "General knowledge", q: "What is the chemical symbol for gold?", opts: ["Ag", "Au", "Gd", "Go"], ans: 1 }
];

// which career fields each aptitude area points to
const catToFields = {
  "Logical reasoning": ["IT", "Engineering"],
  "Numerical ability": ["Commerce", "IT"],
  "Verbal ability": ["Management", "Government Jobs"],
  "Analytical thinking": ["Management", "Science"],
  "Technical aptitude": ["Engineering", "IT"],
  "General knowledge": ["Government Jobs", "Entrepreneurship"]
};

const interests = {
  "Building apps and websites": ["IT"], "Solving maths problems": ["Commerce", "Science", "IT"],
  "Helping people's health": ["Medicine"], "Leading teams": ["Management", "Entrepreneurship"],
  "Drawing and design": ["Design"], "Machines and gadgets": ["Engineering"],
  "Experiments and discovery": ["Science"], "Serving the public": ["Government Jobs"],
  "Money and business": ["Commerce", "Entrepreneurship"]
};

const roadmaps = {
  "Software Engineer": [["Learn one language well", "Start with Python or JavaScript. Build small programs daily."], ["Data structures and algorithms", "Practise arrays, strings, recursion and sorting."], ["Databases and Git", "Learn SQL basics and push projects to GitHub."], ["Build 2 or 3 projects", "A portfolio site, a CRUD app and one idea of your own."], ["Prepare for interviews", "Mock interviews, resume review and aptitude practice."]],
  "Data Analyst": [["Excel and statistics", "Pivot tables, averages, spread and basic probability."], ["SQL", "Learn SELECT, JOIN, GROUP BY on practice datasets."], ["Visualisation", "Make dashboards in a free tool such as Power BI or Looker Studio."], ["Python for data", "Use pandas and matplotlib on a public dataset."], ["Portfolio case study", "Publish one end-to-end analysis with clear conclusions."]],
  "Doctor (MBBS)": [["Strengthen Biology and Chemistry", "Cover NCERT thoroughly in Classes 11 and 12."], ["Prepare for NEET-UG", "Solve previous papers and take timed mocks."], ["Counselling and admission", "Track official counselling notices and documents."], ["Build clinical basics", "Volunteer or shadow where permitted."]],
  "Business Manager": [["Communication", "Practise writing clearly and speaking in groups."], ["Excel and business basics", "Learn accounting, marketing and operations basics."], ["Lead something small", "Run a club event or a college project."], ["Entrance or internship", "Prepare for MBA exams or apply for a business internship."]],
  "UI/UX Designer": [["Design basics", "Layout, colour, typography and spacing."], ["Learn Figma", "Recreate three apps you like."], ["User research", "Interview 5 people and write what you learned."], ["Portfolio", "Publish 2 or 3 case studies with your process."]],
  "Civil Services / Government Officer": [["Know the exams", "Read the official notification of each exam you target."], ["Build a daily habit", "Newspaper, current affairs notes and revision."], ["Cover the syllabus", "Start with NCERT books and a standard reference."], ["Practise answer writing and mocks", "Review each mock and track weak topics."]]
};

/* ---------- HELPERS ---------- */
const $ = (id) => document.getElementById(id);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const fields = [...new Set(careers.map((c) => c.field))];

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove("show"), 1800);
}
function daysLeft(dateStr) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.ceil((new Date(dateStr) - today) / 86400000);
}
function fmtDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

let bookmarks = load("cp_bookmarks", []);
let savedOpps = load("cp_saved", {});   // { id: "Saved" | "Applied" | "Interview" | "Offer" }
let results = load("cp_results", []);

/* ---------- THEME + NAV ---------- */
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  $("themeBtn").textContent = t === "dark" ? "☀️" : "🌙";
}
applyTheme(load("cp_theme", window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("themeBtn").onclick = () => {
  const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(t); save("cp_theme", t);
};
$("menuBtn").onclick = () => {
  const open = $("nav").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
};
$("nav").querySelectorAll("a").forEach((a) => a.addEventListener("click", () => $("nav").classList.remove("open")));

// highlight current section in nav
const navLinks = [...$("nav").querySelectorAll("a")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

/* ---------- STATS ---------- */
function updateStats() {
  $("statResults").textContent = results.length;
  $("statBest").textContent = results.length ? Math.max(...results.map((r) => r.pct)) + "%" : "–";
  $("statBookmarks").textContent = bookmarks.length;
  $("statSaved").textContent = Object.keys(savedOpps).length;
}

/* ---------- HOME: INTEREST PICKER ---------- */
const picked = new Set();
Object.keys(interests).forEach((name) => {
  const b = document.createElement("button");
  b.className = "chip"; b.textContent = name; b.setAttribute("aria-pressed", "false");
  b.onclick = () => {
    picked.has(name) ? picked.delete(name) : picked.add(name);
    b.setAttribute("aria-pressed", picked.has(name));
    renderInterest();
  };
  $("interestChips").appendChild(b);
});
function renderInterest() {
  const box = $("interestResult");
  if (!picked.size) { box.textContent = "Select an interest to see suggestions."; return; }
  const count = {};
  picked.forEach((p) => interests[p].forEach((f) => (count[f] = (count[f] || 0) + 1)));
  const top = Object.entries(count).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  box.innerHTML = "Fields to explore: " + top.map((f) => `<a href="#careers" data-field="${f}">${f}</a>`).join("");
  box.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    $("careerField").value = a.dataset.field; renderCareers();
  }));
}

/* ---------- CAREERS ---------- */
fields.forEach((f) => $("careerField").insertAdjacentHTML("beforeend", `<option>${f}</option>`));
function renderCareers() {
  const q = $("careerSearch").value.trim().toLowerCase();
  const f = $("careerField").value;
  const list = careers.filter((c) =>
    (f === "all" || c.field === f) &&
    (!q || (c.name + " " + c.field + " " + c.skills.join(" ")).toLowerCase().includes(q)));
  $("careerGrid").innerHTML = list.length ? list.map((c) => `
    <article class="card item">
      <span class="tag">${c.field}</span>
      <h3>${c.name}</h3>
      <dl>
        <dt>Qualification</dt><dd>${c.qual}</dd>
        <dt>Key skills</dt><dd>${c.skills.join(", ")}</dd>
        <dt>Career path</dt><dd>${c.path}</dd>
      </dl>
    </article>`).join("") : `<p class="empty">No careers match your search. Try a different word or field.</p>`;
}
$("careerSearch").oninput = renderCareers;
$("careerField").onchange = renderCareers;

/* ---------- APTITUDE TEST ---------- */
const TEST_SECONDS = 600;
let qi = 0, answers = [], timeLeft = TEST_SECONDS, tick = null;

function show(id) { ["testStart", "testRun", "testResult"].forEach((x) => ($(x).hidden = x !== id)); }
function startTest() {
  qi = 0; answers = new Array(questions.length).fill(null); timeLeft = TEST_SECONDS;
  show("testRun"); renderQuestion(); updateTimer();
  clearInterval(tick);
  tick = setInterval(() => { timeLeft--; updateTimer(); if (timeLeft <= 0) finishTest(); }, 1000);
}
function updateTimer() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  $("timer").textContent = `${m}:${s}`;
  $("timer").classList.toggle("low", timeLeft <= 60);
}
function renderQuestion() {
  const q = questions[qi];
  $("qCount").textContent = `Question ${qi + 1} of ${questions.length}`;
  $("progressBar").style.width = (qi / questions.length) * 100 + "%";
  $("qCat").textContent = q.cat;
  $("qText").textContent = q.q;
  $("qOptions").innerHTML = "";
  q.opts.forEach((o, i) => {
    const b = document.createElement("button");
    b.className = "option" + (answers[qi] === i ? " selected" : "");
    b.textContent = o;
    b.onclick = () => { answers[qi] = i; renderQuestion(); };
    $("qOptions").appendChild(b);
  });
  $("prevQ").disabled = qi === 0;
  $("nextQ").textContent = qi === questions.length - 1 ? "Finish test" : "Next";
}
$("startTest").onclick = startTest;
$("prevQ").onclick = () => { if (qi > 0) { qi--; renderQuestion(); } };
$("nextQ").onclick = () => {
  if (qi < questions.length - 1) { qi++; renderQuestion(); }
  else if (answers.includes(null) && !confirm("Some questions are unanswered. Finish anyway?")) return;
  else finishTest();
};

function finishTest() {
  clearInterval(tick);
  const byCat = {};
  questions.forEach((q, i) => {
    byCat[q.cat] = byCat[q.cat] || { right: 0, total: 0 };
    byCat[q.cat].total++;
    if (answers[i] === q.ans) byCat[q.cat].right++;
  });
  const right = Object.values(byCat).reduce((s, c) => s + c.right, 0);
  const pct = Math.round((right / questions.length) * 100);

  // top areas -> recommended fields
  const ranked = Object.entries(byCat).sort((a, b) => b[1].right / b[1].total - a[1].right / a[1].total);
  const recs = [];
  ranked.slice(0, 3).forEach(([cat]) => catToFields[cat].forEach((f) => { if (!recs.includes(f)) recs.push(f); }));

  results.unshift({ date: new Date().toISOString(), right, total: questions.length, pct, recs: recs.slice(0, 3) });
  results = results.slice(0, 10);
  save("cp_results", results);

  $("scoreTotal").textContent = `${right} / ${questions.length} (${pct}%)`;
  $("catBars").innerHTML = ranked.map(([cat, c]) => `
    <div class="bar-row">
      <div class="label"><span>${cat}</span><span>${c.right}/${c.total}</span></div>
      <div class="bar"><div style="width:${(c.right / c.total) * 100}%"></div></div>
    </div>`).join("");
  $("recChips").innerHTML = recs.slice(0, 3).map((f) => `<span class="chip static">${f}</span>`).join("");
  show("testResult"); renderHistory(); updateStats();
  if (profile && !$("gResult").hidden) showGuide(); // refresh guide with test result
}
$("retake").onclick = () => show("testStart");

function renderHistory() {
  $("historyList").innerHTML = results.length
    ? "<ul>" + results.map((r) => `<li><span>${fmtDate(r.date)}</span><span>${r.right}/${r.total} (${r.pct}%) · ${r.recs.join(", ")}</span></li>`).join("") + "</ul>"
    : "No tests taken yet.";
}
$("clearHistory").onclick = () => { results = []; save("cp_results", results); renderHistory(); updateStats(); };

/* ---------- COURSES ---------- */
let compare = [];
function renderCourses() {
  const q = $("courseSearch").value.trim().toLowerCase();
  const lv = $("courseLevel").value;
  const onlySaved = $("onlySaved").checked;
  const list = courses.filter((c) =>
    (lv === "all" || c.level === lv) &&
    (!onlySaved || bookmarks.includes(c.id)) &&
    (!q || (c.name + " " + c.jobs).toLowerCase().includes(q)));
  $("courseGrid").innerHTML = list.length ? list.map((c) => `
    <article class="card item">
      <span class="tag">${c.level}</span><span class="tag sample">Sample</span>
      <h3>${c.name}</h3>
      <dl>
        <dt>Duration</dt><dd>${c.duration}</dd>
        <dt>Eligibility</dt><dd>${c.elig}</dd>
        <dt>Admission</dt><dd>${c.admission}</dd>
        <dt>Career options</dt><dd>${c.jobs}</dd>
      </dl>
      <div class="item-actions">
        <button class="icon-btn" data-bm="${c.id}" aria-pressed="${bookmarks.includes(c.id)}">${bookmarks.includes(c.id) ? "Saved" : "Save"}</button>
        <button class="icon-btn" data-cmp="${c.id}" aria-pressed="${compare.includes(c.id)}">${compare.includes(c.id) ? "Added to compare" : "Compare"}</button>
      </div>
    </article>`).join("") : `<p class="empty">${onlySaved ? "You haven't saved any courses yet. Use Save on a course card." : "No courses match your search."}</p>`;

  $("courseGrid").querySelectorAll("[data-bm]").forEach((b) => b.onclick = () => {
    const id = b.dataset.bm;
    bookmarks = bookmarks.includes(id) ? bookmarks.filter((x) => x !== id) : [...bookmarks, id];
    save("cp_bookmarks", bookmarks); renderCourses(); updateStats();
  });
  $("courseGrid").querySelectorAll("[data-cmp]").forEach((b) => b.onclick = () => {
    const id = b.dataset.cmp;
    if (compare.includes(id)) compare = compare.filter((x) => x !== id);
    else if (compare.length >= 2) { toast("You can compare two courses at a time."); return; }
    else compare.push(id);
    renderCourses(); renderCompare();
  });
}
function renderCompare() {
  const box = $("compareBox");
  if (compare.length < 2) {
    box.hidden = compare.length === 0;
    if (compare.length === 1) box.innerHTML = "<p class='muted'>Pick one more course to compare.</p>";
    return;
  }
  const [a, b] = compare.map((id) => courses.find((c) => c.id === id));
  const rows = [["Level", "level"], ["Duration", "duration"], ["Eligibility", "elig"], ["Admission", "admission"], ["Career options", "jobs"]];
  box.hidden = false;
  box.innerHTML = `<table><tr><th></th><th>${a.name}</th><th>${b.name}</th></tr>` +
    rows.map(([l, k]) => `<tr><th>${l}</th><td>${a[k]}</td><td>${b[k]}</td></tr>`).join("") + "</table>" +
    `<button class="btn ghost small" id="clearCompare">Clear comparison</button>`;
  $("clearCompare").onclick = () => { compare = []; renderCourses(); renderCompare(); };
}
$("courseSearch").oninput = renderCourses;
$("courseLevel").onchange = renderCourses;
$("onlySaved").onchange = renderCourses;

/* ---------- SCHOLARSHIPS ---------- */
function renderScholarships() {
  const lv = $("schLevel").value, ty = $("schType").value;
  const list = scholarships
    .filter((s) => (lv === "all" || s.level === lv) && (ty === "all" || s.type === ty))
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  $("schGrid").innerHTML = list.length ? list.map((s) => {
    const d = daysLeft(s.deadline);
    const badge = d < 0 ? `<span class="tag">Closed</span>` : d <= 30 ? `<span class="tag soon">Closes in ${d} days</span>` : `<span class="tag">${d} days left</span>`;
    return `
    <article class="card item">
      <span class="tag">${s.type}</span><span class="tag">${s.level}</span>
      <span class="tag sample">${s.verified ? "Verified" : "Unverified sample"}</span>
      <h3>${s.name}</h3>
      <p class="meta">${badge} Deadline: ${fmtDate(s.deadline)}</p>
      <dl>
        <dt>Amount</dt><dd>${s.amount}</dd>
        <dt>Eligibility</dt><dd>${s.elig}</dd>
        <dt>Documents</dt><dd>${s.docs}</dd>
        <dt>Application link</dt><dd>Not available for sample listings. Use the official scholarship portal.</dd>
      </dl>
    </article>`;
  }).join("") : `<p class="empty">No scholarships match these filters.</p>`;
}
$("schLevel").onchange = renderScholarships;
$("schType").onchange = renderScholarships;

/* ---------- PLACEMENTS ---------- */
const statuses = ["Saved", "Applied", "Interview", "Offer", "Rejected"];
function renderPlacements() {
  const ty = $("plType").value, onlySaved = $("plSaved").checked;
  const list = placements.filter((p) => (ty === "all" || p.type === ty) && (!onlySaved || savedOpps[p.id]));
  $("plGrid").innerHTML = list.length ? list.map((p) => {
    const st = savedOpps[p.id];
    return `
    <article class="card item">
      <span class="tag">${p.type}</span><span class="tag sample">Sample</span>
      <h3>${p.role}</h3>
      <p class="meta">${p.company} · ${p.location}</p>
      <dl>
        <dt>Eligibility</dt><dd>${p.elig}</dd>
        <dt>Skills</dt><dd>${p.skills}</dd>
        <dt>Stipend / salary</dt><dd>${p.pay}</dd>
        <dt>Apply by</dt><dd>${fmtDate(p.deadline)}</dd>
      </dl>
      <div class="item-actions">
        <button class="icon-btn" data-save="${p.id}" aria-pressed="${!!st}">${st ? "Saved" : "Save"}</button>
        ${st ? `<select data-status="${p.id}" aria-label="Application status">${statuses.map((s) => `<option ${s === st ? "selected" : ""}>${s}</option>`).join("")}</select>` : ""}
      </div>
    </article>`;
  }).join("") : `<p class="empty">${onlySaved ? "You haven't saved any opportunities yet." : "No listings match this filter."}</p>`;

  $("plGrid").querySelectorAll("[data-save]").forEach((b) => b.onclick = () => {
    const id = b.dataset.save;
    if (savedOpps[id]) delete savedOpps[id]; else savedOpps[id] = "Saved";
    save("cp_saved", savedOpps); renderPlacements(); updateStats();
  });
  $("plGrid").querySelectorAll("[data-status]").forEach((s) => s.onchange = () => {
    savedOpps[s.dataset.status] = s.value; save("cp_saved", savedOpps); toast("Status updated to " + s.value);
  });
}
$("plType").onchange = renderPlacements;
$("plSaved").onchange = renderPlacements;

/* ---------- SKILLS ---------- */
Object.keys(roadmaps).forEach((g) => $("goalSelect").insertAdjacentHTML("beforeend", `<option>${g}</option>`));
function renderRoadmap() {
  const g = $("goalSelect").value;
  $("roadmap").innerHTML = `<h3>Roadmap: ${g}</h3><ol class="steps">` +
    roadmaps[g].map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join("") + `</ol>
    <p class="muted">Look for both free and paid courses on platforms such as NPTEL, SWAYAM, Coursera and YouTube, and compare reviews before paying.</p>`;
}
$("goalSelect").onchange = renderRoadmap;

/* ---------- INIT ---------- */
renderCareers(); renderCourses(); renderScholarships(); renderPlacements();
renderRoadmap(); renderHistory(); updateStats();

/* ---------- PERSONAL CAREER GUIDE ---------- */
const levels = ["10th", "12th", "Diploma", "Undergraduate", "Postgraduate"];
const levelLabel = { "10th": "10th standard", "12th": "12th standard", "Diploma": "Diploma", "Undergraduate": "Undergraduate degree", "Postgraduate": "Postgraduate degree" };
const degreeStreams = ["Engineering or IT", "Medical or life sciences", "Commerce or business", "Science (B.Sc / M.Sc)", "Arts or humanities", "Design", "Other"];
const streamOptions = {
  "10th": ["Leaning to Science", "Leaning to Commerce", "Leaning to Arts or humanities", "Not sure yet"],
  "12th": ["Science (PCM)", "Science (PCB)", "Science (PCMB)", "Commerce", "Arts or humanities", "Vocational or other"],
  "Diploma": ["Engineering diploma", "Computer or IT diploma", "Pharmacy or health diploma", "Other diploma"],
  "Undergraduate": degreeStreams,
  "Postgraduate": degreeStreams
};
const streamFields = {
  "Leaning to Science": ["Engineering", "IT", "Medicine", "Science"],
  "Leaning to Commerce": ["Commerce", "Management", "Entrepreneurship"],
  "Leaning to Arts or humanities": ["Government Jobs", "Design", "Management"],
  "Science (PCM)": ["Engineering", "IT", "Science"],
  "Science (PCB)": ["Medicine", "Science"],
  "Science (PCMB)": ["Medicine", "Engineering", "IT", "Science"],
  "Commerce": ["Commerce", "Management", "Entrepreneurship"],
  "Arts or humanities": ["Government Jobs", "Design", "Management"],
  "Engineering diploma": ["Engineering"], "Computer or IT diploma": ["IT"], "Pharmacy or health diploma": ["Medicine", "Science"],
  "Engineering or IT": ["Engineering", "IT"], "Medical or life sciences": ["Medicine", "Science"],
  "Commerce or business": ["Commerce", "Management", "Entrepreneurship"], "Science (B.Sc / M.Sc)": ["Science", "IT"],
  "Design": ["Design"]
};
const strengthFields = {
  "Maths and logic": ["IT", "Engineering", "Commerce", "Science"],
  "Speaking and communication": ["Management", "Government Jobs", "Entrepreneurship"],
  "Creativity": ["Design", "Entrepreneurship"],
  "Biology and caring for people": ["Medicine", "Science"],
  "Leading and organising": ["Management", "Entrepreneurship"],
  "Hands-on, practical work": ["Engineering", "Design"],
  "Reading, writing and general knowledge": ["Government Jobs", "Management"]
};
const goalFields = {
  "Get a job soon": ["IT", "Engineering", "Commerce", "Management"],
  "Study further": ["Science", "Medicine", "Engineering"],
  "Get a government job": ["Government Jobs"],
  "Start my own business": ["Entrepreneurship", "Management"],
  "Not sure yet": []
};
const fieldCourses = {
  "IT": ["c2", "c10"], "Engineering": ["c1", "c2", "c9"], "Medicine": ["c3"], "Management": ["c4", "c8"],
  "Commerce": ["c5"], "Design": ["c7"], "Science": ["c6"], "Government Jobs": ["c5", "c6", "c4"], "Entrepreneurship": ["c4", "c8"]
};
const allowedLevels = { "10th": ["Diploma", "Certification"], "12th": ["Undergraduate", "Diploma", "Certification"], "Diploma": ["Undergraduate", "Certification"], "Undergraduate": ["Postgraduate", "Certification"], "Postgraduate": ["Certification"] };
const schLevelFor = { "10th": "10th", "12th": "12th", "Diploma": "Undergraduate", "Undergraduate": "Undergraduate", "Postgraduate": "Postgraduate" };
const goalTips = {
  "Get a job soon": "Prepare a one-page resume, practise aptitude and interview questions, and apply to internships early.",
  "Study further": "List the entrance exams for your target course, and check their syllabus and dates on official websites.",
  "Get a government job": "Read the official notification of each exam you want, and start a daily current-affairs and revision habit.",
  "Start my own business": "Talk to 10 possible customers about a problem you want to solve before building anything.",
  "Not sure yet": "Take the aptitude test and try one small project in two different fields before choosing."
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const blank = () => ({ name: "", level: "", stream: "", interests: [], strengths: [], goal: "" });
let profile = load("cp_profile", null);
let draft = blank();
let gStep = 0;

const gSteps = [
  { title: () => "What are you studying now?", help: () => "Choose your current education level.", valid: () => !!draft.level, msg: "Choose your education level to continue." },
  { title: () => draft.level === "10th" ? "Which stream are you leaning towards?" : draft.level === "Diploma" ? "Which diploma are you doing?" : draft.level === "12th" ? "Which stream are you in?" : "What is your branch or subject area?", help: () => "Pick the closest match.", valid: () => !!draft.stream, msg: "Choose one option to continue." },
  { title: () => "What do you enjoy doing?", help: () => "Pick all that apply.", valid: () => draft.interests.length > 0, msg: "Pick at least one interest." },
  { title: () => "What are you good at?", help: () => "Pick up to three strengths.", valid: () => draft.strengths.length > 0, msg: "Pick at least one strength." },
  { title: () => "What is your main goal after this?", help: () => "Choose the closest one. You can change it later.", valid: () => !!draft.goal, msg: "Choose a goal to finish." }
];

function chipGroup(options, key, multi, max) {
  const row = document.createElement("div");
  row.className = "choice-row";
  options.forEach((o) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = o;
    const on = () => (multi ? draft[key].includes(o) : draft[key] === o);
    b.setAttribute("aria-pressed", on());
    b.onclick = () => {
      if (multi) {
        if (draft[key].includes(o)) draft[key] = draft[key].filter((x) => x !== o);
        else if (max && draft[key].length >= max) { toast("You can pick up to " + max + "."); return; }
        else draft[key].push(o);
      } else {
        draft[key] = o;
        if (key === "level") draft.stream = "";
      }
      renderWizard();
    };
    row.appendChild(b);
  });
  return row;
}

function renderWizard() {
  const s = gSteps[gStep];
  $("gStepLabel").textContent = `Question ${gStep + 1} of ${gSteps.length}`;
  $("gBar").style.width = (gStep / gSteps.length) * 100 + "%";
  $("gTitle").textContent = s.title();
  $("gHelp").textContent = s.help();
  const body = $("gBody");
  body.innerHTML = "";
  if (gStep === 0) {
    body.insertAdjacentHTML("beforeend", `<label class="field-label" for="gName">Your name (optional)</label><input id="gName" class="name-input" type="text" maxlength="40" placeholder="For example, Asha" value="${esc(draft.name)}">`);
    $("gName").oninput = (e) => (draft.name = e.target.value.trim());
    body.insertAdjacentHTML("beforeend", `<span class="field-label">Education level</span>`);
    body.appendChild(chipGroup(levels.map((l) => l), "level", false));
    // show friendly labels
    body.querySelectorAll(".chip").forEach((c) => (c.textContent = levelLabel[c.textContent] || c.textContent));
    body.querySelectorAll(".chip").forEach((c, i) => {
      c.onclick = () => { draft.level = levels[i]; draft.stream = ""; renderWizard(); };
    });
  } else if (gStep === 1) body.appendChild(chipGroup(streamOptions[draft.level], "stream", false));
  else if (gStep === 2) body.appendChild(chipGroup(Object.keys(interests), "interests", true));
  else if (gStep === 3) body.appendChild(chipGroup(Object.keys(strengthFields), "strengths", true, 3));
  else body.appendChild(chipGroup(Object.keys(goalFields), "goal", false));
  body.insertAdjacentHTML("beforeend", `<p class="error-text" id="gError"></p>`);
  $("gBack").disabled = gStep === 0;
  $("gNext").textContent = gStep === gSteps.length - 1 ? "Show my guide" : "Next";
}

$("gBack").onclick = () => { if (gStep > 0) { gStep--; renderWizard(); } };
$("gNext").onclick = () => {
  const s = gSteps[gStep];
  if (!s.valid()) { $("gError").textContent = s.msg; return; }
  if (gStep < gSteps.length - 1) { gStep++; renderWizard(); return; }
  profile = JSON.parse(JSON.stringify(draft));
  save("cp_profile", profile);
  showGuide();
  toast("Your career guide is ready.");
};

function scoreFields(p) {
  const s = {};
  const add = (arr, w) => (arr || []).forEach((f) => (s[f] = (s[f] || 0) + w));
  add(streamFields[p.stream], 2);
  p.interests.forEach((i) => add(interests[i], 2));
  p.strengths.forEach((x) => add(strengthFields[x], 1));
  add(goalFields[p.goal], 1);
  if (results.length) results[0].recs.forEach((f) => add([f], 1.5));
  return s;
}
function whyField(p, f) {
  const r = [];
  if ((streamFields[p.stream] || []).includes(f)) r.push("your stream");
  const ints = p.interests.filter((i) => interests[i].includes(f));
  if (ints.length) r.push("you enjoy " + ints.map((i) => i.toLowerCase()).join(", "));
  const st = p.strengths.filter((x) => strengthFields[x].includes(f));
  if (st.length) r.push("you are strong in " + st.map((x) => x.toLowerCase()).join(", "));
  if ((goalFields[p.goal] || []).includes(f)) r.push("your goal");
  if (results.length && results[0].recs.includes(f)) r.push("your aptitude test");
  return r.length ? "Matches " + r.join("; ") + "." : "";
}
function nextSteps(p) {
  const L = p.level, out = [];
  if (L === "10th") {
    out.push("Choose your Class 11 stream using the fields suggested above. Science (PCM or PCB) keeps the most doors open.");
    out.push("Compare a 3-year diploma (earlier jobs, lateral entry into B.Tech) with Class 11 and 12 before you decide.");
    out.push("Take the aptitude test below and discuss your results with a teacher or counsellor.");
  } else if (L === "12th") {
    const exam = {
      "Science (PCM)": "Prepare for JEE Main or your state engineering entrance exam.",
      "Science (PCB)": "Prepare for NEET-UG if you want medicine. B.Sc in life sciences is another route.",
      "Science (PCMB)": "Choose between engineering (JEE) and medicine (NEET-UG) early, and prepare for one first.",
      "Commerce": "Look at B.Com, BBA and CA Foundation, and check CUET for central universities.",
      "Arts or humanities": "Look at CUET, law and design entrance exams. Start civil services reading if government jobs interest you.",
      "Vocational or other": "Look at diplomas and certifications that lead to jobs, and at bridge options for a degree."
    };
    out.push(exam[p.stream]);
    out.push("Shortlist 5 colleges and check eligibility, fees and last year's cutoffs on their official websites.");
    out.push("Apply for scholarships before the deadlines listed below.");
  } else if (L === "Diploma") {
    out.push("If you want a degree, look at lateral entry into the 2nd year of B.Tech after your diploma.");
    out.push("Build one practical project and apply for apprenticeships or junior roles in your final year.");
  } else if (L === "Undergraduate") {
    out.push("Build 2 or 3 projects or case studies in your chosen field.");
    out.push("Apply for internships from your second or third year, and keep your resume updated.");
  } else {
    out.push("Pick a thesis or major project close to the role you want.");
    out.push("Start applying for jobs or research positions about six months before you finish.");
  }
  out.push(goalTips[p.goal]);
  return out;
}

function showGuide() {
  const p = profile;
  const score = scoreFields(p);
  const ranked = careers.map((c, i) => ({ c, s: score[c.field] || 0, i })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, 4);

  // courses
  const topFields = [...new Set(ranked.map((x) => x.c.field))];
  let ids = [];
  topFields.forEach((f) => (fieldCourses[f] || []).forEach((id) => { if (!ids.includes(id)) ids.push(id); }));
  let cs = ids.map((id) => courses.find((c) => c.id === id)).filter((c) => allowedLevels[p.level].includes(c.level)).slice(0, 4);
  if (!cs.length) cs = courses.filter((c) => allowedLevels[p.level].includes(c.level)).slice(0, 3);

  // scholarships
  const lv = schLevelFor[p.level];
  const sch = scholarships.filter((s) => s.level === lv && daysLeft(s.deadline) >= 0).sort((a, b) => new Date(a.deadline) - new Date(b.deadline)).slice(0, 2);

  const roadCareer = ranked.find((x) => roadmaps[x.c.name]);
  const hi = p.name ? `Hi ${esc(p.name)}, here is your guide` : "Here is your guide";

  $("gResult").innerHTML = `
    <div class="guide-head">
      <div>
        <h3>${hi}</h3>
        <p class="summary-line">${levelLabel[p.level]} · ${esc(p.stream)} · Goal: ${esc(p.goal.toLowerCase())}</p>
      </div>
      <button class="btn ghost small" id="gEdit">Change my answers</button>
    </div>

    <div class="guide-block">
      <h4>Careers that fit your answers</h4>
      ${ranked.length ? `<div class="grid">` + ranked.map((x) => `
        <article class="card item">
          <span class="tag">${x.c.field}</span>
          <h3>${x.c.name}</h3>
          <dl><dt>Qualification</dt><dd>${x.c.qual}</dd><dt>Key skills</dt><dd>${x.c.skills.join(", ")}</dd></dl>
          <p class="why">${whyField(p, x.c.field)}</p>
        </article>`).join("") + `</div>` : `<p class="empty">We need a little more information. Change your answers and pick more interests.</p>`}
    </div>

    <div class="guide-block">
      <h4>What to do next</h4>
      <ul class="guide-list">${nextSteps(p).map((t) => `<li>${t}</li>`).join("")}</ul>
    </div>

    <div class="guide-block">
      <h4>Courses to look at (sample data)</h4>
      ${cs.length ? cs.map((c) => `<div class="mini"><span>${c.name}</span><span>${c.level} · ${c.duration}</span></div>`).join("") : `<p class="empty">Open the courses section to browse.</p>`}
    </div>

    <div class="guide-block">
      <h4>Scholarship deadlines for your level (sample data)</h4>
      ${sch.length ? sch.map((s) => `<div class="mini"><span>${s.name}</span><span>Closes ${fmtDate(s.deadline)}</span></div>`).join("") : `<p class="empty">No sample scholarships for this level right now.</p>`}
    </div>

    <div class="btn-row">
      ${roadCareer ? `<button class="btn primary" id="gRoad">See skill roadmap: ${roadCareer.c.name}</button>` : ""}
      <a class="btn ghost" href="#test">${results.length ? "Retake aptitude test" : "Take the aptitude test to sharpen this"}</a>
      <a class="btn ghost" href="#placements">See internships</a>
    </div>`;

  $("gWizard").hidden = true;
  $("gResult").hidden = false;
  $("gEdit").onclick = () => { draft = JSON.parse(JSON.stringify(profile)); gStep = 0; $("gResult").hidden = true; $("gWizard").hidden = false; renderWizard(); };
  if ($("gRoad")) $("gRoad").onclick = () => { $("goalSelect").value = roadCareer.c.name; renderRoadmap(); document.getElementById("skills").scrollIntoView({ behavior: "smooth" }); };

  // use the profile elsewhere on the page
  $("schLevel").value = lv; renderScholarships();
}

if (profile && profile.level && profile.stream) showGuide(); else renderWizard();
