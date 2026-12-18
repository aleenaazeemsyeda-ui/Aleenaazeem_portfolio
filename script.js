document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

async function loadGitHubRepos() {
  const list = document.getElementById("repoList");
  try {
    const response = await fetch("https://api.github.com/users/aleenaazeemsyeda-ui/repos?sort=updated&per_page=8");
    if (!response.ok) throw new Error("GitHub API unavailable");
    const repos = await response.json();
    const visible = repos.filter(repo => !repo.fork);
    if (!visible.length) {
      list.innerHTML = '<p class="repo-error">No public repositories are available to display yet. Visit GitHub to see updates.</p>';
      return;
    }
    list.innerHTML = visible.map(repo => `
      <article class="repo-card">
        <a href="${repo.html_url}" target="_blank" rel="noreferrer">${escapeHTML(repo.name)} ↗</a>
        <p>${escapeHTML(repo.description || "Public GitHub repository. Open it to explore the source files.")}</p>
        <small>${repo.language ? escapeHTML(repo.language) + " · " : ""}Updated ${new Date(repo.updated_at).toLocaleDateString()}</small>
      </article>`).join("");
  } catch (error) {
    list.innerHTML = '<p class="repo-error">Live repository loading is unavailable right now. You can still visit <a href="https://github.com/aleenaazeemsyeda-ui" target="_blank" rel="noreferrer" style="color:#c6ed85">my GitHub profile ↗</a>.</p>';
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
loadGitHubRepos();