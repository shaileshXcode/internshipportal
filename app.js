const views = {
  login: renderLogin,
  profile: renderProfile,
  search: renderSearch
};

function renderLogin() {
  return `
    <div class="glass-card max-w-[400px] mx-auto text-center mt-12">
      <h2 class="mb-2 text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-300 to-brand-500">Welcome Back</h2>
      <p class="text-slate-400 mb-8">Log in to access internships</p>
      
      <form>
        <div class="mb-6 text-left">
          <label class="block mb-2 text-sm text-slate-400">Email Address</label>
          <input type="email" class="input-base" placeholder="student@university.edu" />
        </div>
        <div class="mb-6 text-left">
          <label class="block mb-2 text-sm text-slate-400">Password</label>
          <input type="password" class="input-base" placeholder="••••••••" />
        </div>
        <button type="button" class="btn-primary w-full mt-4" onclick="switchTab('profile')">Log In</button>
      </form>
    </div>
  `;
}

function renderProfile() {
  return `
    <div class="flex flex-col gap-8">
      <div class="card-base flex items-center gap-8">
        <div class="relative w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden cursor-pointer border border-slate-200 group shrink-0 shadow-sm" onclick="alert('File upload mocked')">
          <div class="flex items-center justify-center w-full h-full">
            <span class="text-4xl text-slate-400">👤</span>
            <div class="absolute inset-x-0 bottom-0 bg-slate-900/80 text-white text-xs text-center py-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">Upload</div>
          </div>
        </div>
        <div>
          <h2 class="text-2xl font-bold text-slate-900">John Doe</h2>
          <p class="text-slate-500 font-medium mt-1">Computer Science Student @ Tech University</p>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="card-base">
          <div class="flex items-center justify-between mb-4 border-b border-slate-100 pb-4">
            <h3 class="text-xl font-bold text-slate-900">Achievements</h3>
          </div>
          <ul class="flex flex-col gap-3" id="achievements-list">
            <li class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-700 shadow-sm transition-all hover:bg-white">🏆 1st Place - National Hackathon 2025</li>
            <li class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-700 shadow-sm transition-all hover:bg-white">⭐ Published research paper on AI</li>
          </ul>
          <div class="mt-6 flex gap-3">
            <input type="text" id="new-achievement" class="input-base" placeholder="Add an achievement..." />
            <button class="btn-primary whitespace-nowrap" onclick="addListItem('achievements-list', 'new-achievement')">Add</button>
          </div>
        </div>

        <div class="card-base">
          <div class="flex items-center justify-between mb-4 border-b border-slate-100 pb-4">
            <h3 class="text-xl font-bold text-slate-900">Experience</h3>
          </div>
          <ul class="flex flex-col gap-3" id="experience-list">
            <li class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-700 shadow-sm transition-all hover:bg-white">💼 Frontend Developer Intern @ Startup Inc. (Summer 2024)</li>
          </ul>
          <div class="mt-6 flex gap-3">
            <input type="text" id="new-experience" class="input-base" placeholder="Add an experience..." />
            <button class="btn-primary whitespace-nowrap" onclick="addListItem('experience-list', 'new-experience')">Add</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Global helper for profile additions
window.addListItem = function (listId, inputId) {
  const input = document.getElementById(inputId);
  if (!input.value.trim()) return;
  const list = document.getElementById(listId);
  const li = document.createElement('li');
  // Just use a dynamic emoji based on context
  const icon = listId.includes('achievements') ? '⭐' : '💼';
  li.className = 'bg-black/20 p-4 rounded-xl border border-white/10 text-slate-100';
  li.innerHTML = `${icon} ${escapeHtml(input.value)}`;
  list.appendChild(li);
  input.value = '';
};

// basic xss prevention
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderSearch() {
  return `
    <div class="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 items-start">
      <!-- Sidebar Filters -->
      <aside class="card-base">
        <h3 class="text-xl font-bold mb-6 text-slate-900">Filters</h3>
        
        <div class="mb-6">
          <label class="block mb-2 text-sm font-medium text-slate-700">Field of Internship</label>
          <select class="input-base appearance-none">
            <option>All Fields</option>
            <option>Software Engineering</option>
            <option>Data Science</option>
            <option>Marketing</option>
            <option>Design</option>
          </select>
        </div>

        <div class="mb-6">
          <label class="block mb-2 text-sm font-medium text-slate-700">Work Mode</label>
          <div class="flex flex-col gap-3 mt-2">
            <label class="flex items-center gap-2 text-slate-700 cursor-pointer"><input type="radio" name="mode" class="accent-brand-600 w-4 h-4" checked> Any</label>
            <label class="flex items-center gap-2 text-slate-700 cursor-pointer"><input type="radio" name="mode" class="accent-brand-600 w-4 h-4"> WFH</label>
            <label class="flex items-center gap-2 text-slate-700 cursor-pointer"><input type="radio" name="mode" class="accent-brand-600 w-4 h-4"> Offline</label>
          </div>
        </div>

        <div class="mb-6">
          <label class="block mb-2 text-sm font-medium text-slate-700">Minimum Stipend (Monthly)</label>
          <input type="range" min="0" max="50000" step="5000" value="10000" class="w-full accent-brand-600 cursor-pointer" oninput="document.getElementById('stipend-val').innerText = '₹' + this.value + '/mo'" />
          <div class="text-right text-brand-600 font-bold mt-2" id="stipend-val">₹10000/mo</div>
        </div>

        <div class="mb-6">
          <label class="block mb-2 text-sm font-medium text-slate-700">Internship Period (Months)</label>
          <select class="input-base appearance-none">
            <option>Any Duration</option>
            <option>1-3 Months</option>
            <option>3-6 Months</option>
            <option>6+ Months</option>
          </select>
        </div>

        <button class="btn-primary w-full mt-4" onclick="alert('Filters Applied!')">Apply Filters</button>
      </aside>

      <!-- Main Job Listings -->
      <main class="flex flex-col gap-6">
        <div class="card-base flex flex-col hover:-translate-y-1 hover:shadow-md cursor-pointer">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h3 class="text-xl font-bold text-slate-900 mb-1">Frontend Developer Intern</h3>
              <p class="text-brand-600 font-medium">TechNova Solutions</p>
            </div>
            <span class="bg-brand-50 text-brand-700 px-3 py-1 rounded-full text-sm font-semibold border border-brand-200">WFH</span>
          </div>
          <p class="text-slate-600 mb-6 leading-relaxed">We are looking for a passionate frontend developer intern to help build beautiful user interfaces using modern web technologies.</p>
          <div class="flex items-center gap-6 mt-auto text-sm font-medium text-slate-500">
            <span class="flex items-center gap-2">💰 ₹15,000/mo</span>
            <span class="flex items-center gap-2">📅 3 Months</span>
          </div>
          <button class="btn-primary mt-6 self-start px-8" onclick="alert('Application Sent!')">Apply Now</button>
        </div>

        <div class="card-base flex flex-col hover:-translate-y-1 hover:shadow-md cursor-pointer">
          <div class="flex justify-between items-start mb-4">
            <div>
              <h3 class="text-xl font-bold text-slate-900 mb-1">Data Science Intern</h3>
              <p class="text-brand-600 font-medium">AI Research Labs</p>
            </div>
            <span class="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-semibold border border-slate-200">Offline</span>
          </div>
          <p class="text-slate-600 mb-6 leading-relaxed">Join our core team to design advanced prediction models for retail demand. Strong analytical skills required.</p>
          <div class="flex items-center gap-6 mt-auto text-sm font-medium text-slate-500">
            <span class="flex items-center gap-2">💰 ₹25,000/mo</span>
            <span class="flex items-center gap-2">📅 6 Months</span>
          </div>
          <button class="btn-primary mt-6 self-start px-8" onclick="alert('Application Sent!')">Apply Now</button>
        </div>
      </main>
    </div>
  `;
}

function switchTab(tabId) {
  // Update auth simulation (simulate log in navigation)
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  const contentArea = document.getElementById('content-area');
  contentArea.innerHTML = views[tabId]();
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      switchTab(e.target.dataset.tab);
    });
  });
  switchTab('login');
});
