
// HT 2.0 – Habit Tracker
// Streak logic: TYPE A – streak counts only if habit is completed today

const STORAGE_KEY = "ht2_data";

const today = () => new Date().toISOString().slice(0,10);

function loadData(){
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    habits: [],
    checks: {}
  };
}

function saveData(data){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let data = loadData();

// ===== STREAK =====
function getStreak(habitId){
  const t = today();
  return data.checks[t]?.includes(habitId) ? 1 : 0;
}

// ===== UI =====
function renderHabits(){
  const list = document.getElementById("habitList");
  list.innerHTML = "";
  data.habits.forEach(h => {
    const li = document.createElement("li");
    li.className = "habit";

    const streak = getStreak(h.id);

    li.innerHTML = `
      <span>${h.name}</span>
      <span class="streak">🔥 ${streak}</span>
      <button onclick="toggleHabit('${h.id}')">✓</button>
    `;
    list.appendChild(li);
  });
}

function toggleHabit(id){
  const t = today();
  if(!data.checks[t]) data.checks[t] = [];
  if(data.checks[t].includes(id)){
    data.checks[t] = data.checks[t].filter(x => x !== id);
  } else {
    data.checks[t].push(id);
  }
  saveData(data);
  renderHabits();
}

function addHabit(name){
  data.habits.push({
    id: crypto.randomUUID(),
    name
  });
  saveData(data);
  renderHabits();
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("addHabitBtn").onclick = () => {
    const name = prompt("Nazwa nawyku:");
    if(name) addHabit(name);
  };
  renderHabits();
});
