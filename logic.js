 let jobs = [];

  function addJob() {
    const id = document.getElementById("jobId").value || `J${jobs.length + 1}`;
    const profit = parseInt(document.getElementById("profit").value);
    const deadline = parseInt(document.getElementById("deadline").value);

    if (!profit || !deadline) {
      alert("Please enter valid profit and deadline!");
      return;
    }

    jobs.push({ id, profit, deadline });
    renderJobs();
  }

  function generateJobs() {
    jobs = [
      { id: "A", profit: 100, deadline: 2 },
      { id: "B", profit: 19, deadline: 1 },
      { id: "C", profit: 27, deadline: 2 },
      { id: "D", profit: 25, deadline: 1 },
      { id: "E", profit: 15, deadline: 3 },
    ];
    renderJobs();
  }

  // 🧠 Render job cards with remove button
  function renderJobs() {
    const container = document.getElementById("job-container");
    container.innerHTML = "";
    jobs.forEach((job, index) => {
      const div = document.createElement("div");
      div.className =
        "relative p-3 bg-primary/10 border border-primary/30 rounded-lg w-32 text-center shadow-md";

      div.innerHTML = `
        <button onclick="removeJob(${index})"
          class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 hover:bg-red-600 transition">
          ✕
        </button>
        <strong>${job.id}</strong><br>
        Profit: ${job.profit}<br>
        Deadline: ${job.deadline}
      `;
      container.appendChild(div);
    });
  }

  // 🧹 Remove a job
  function removeJob(index) {
    jobs.splice(index, 1);
    renderJobs();
  }

  function runGreedy() {
    if (jobs.length === 0) {
      alert("Add or generate jobs first!");
      return;
    }

    let sorted = [...jobs].sort((a, b) => b.profit - a.profit);
    let maxDeadline = Math.max(...sorted.map((j) => j.deadline));
    let slots = Array(maxDeadline).fill(null);
    let totalProfit = 0;

    for (let job of sorted) {
      for (let t = job.deadline - 1; t >= 0; t--) {
        if (slots[t] === null) {
          slots[t] = job;
          totalProfit += job.profit;
          break;
        }
      }
    }

    renderSchedule(slots, totalProfit);
  }

  function renderSchedule(slots, profit) {
    const slotContainer = document.getElementById("slot-container");
    slotContainer.innerHTML = "";

    slots.forEach((slot, i) => {
      const div = document.createElement("div");
      div.className =
        "w-20 h-20 border-2 border-primary/50 flex flex-col items-center justify-center rounded-lg";
      div.innerHTML = slot
        ? `<strong>${slot.id}</strong><br>${slot.profit}`
        : `<span class='text-gray-400'>Empty</span>`;
      slotContainer.appendChild(div);
    });

    document.getElementById("greedyProfit").textContent = `$${profit}`;
  }

  
  function goHome() {
    // Redirect to home (index.html)
    window.location.href = "index.html";
  }

function showGreedyComparison() {
  const greedyResult = runGreedyComparison();
  renderScheduleComparison(greedyResult.slots, "greedy-compare-container", greedyResult.profit, "greedyProfitCompare");
}

function showGlobalComparison() {
  const globalResult = runGlobalOptimum();
  renderScheduleComparison(globalResult.slots, "global-compare-container", globalResult.profit, "globalProfitCompare");
}

function renderScheduleComparison(slots, containerId, profit, profitId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  slots.forEach(slot => {
    const div = document.createElement("div");
    div.className = "w-20 h-20 border-2 border-primary/50 flex flex-col items-center justify-center rounded-lg text-sm";
    div.innerHTML = slot
      ? `<strong>${slot.id}</strong><br><span>${slot.profit}</span>`
      : `<span class='text-gray-400'>Empty</span>`;
    container.appendChild(div);
  });
  document.getElementById(profitId).textContent = `$${profit}`;
}

// Greedy comparison logic (same as runGreedy)
function runGreedyComparison() {
  const sortedJobs = [...jobs].sort((a, b) => b.profit - a.profit);
  const maxDeadline = Math.max(...jobs.map(job => job.deadline));
  const slots = new Array(maxDeadline).fill(null);
  let totalProfit = 0;

  sortedJobs.forEach(job => {
    for (let j = job.deadline - 1; j >= 0; j--) {
      if (!slots[j]) {
        slots[j] = job;
        totalProfit += job.profit;
        break;
      }
    }
  });
  return { slots, profit: totalProfit };
}

// Brute-force Global Optimum
function runGlobalOptimum() {
  let bestProfit = 0;
  let bestSchedule = [];

  const allCombos = (arr) =>
    arr.reduce((acc, v) => acc.concat(acc.map((r) => [v].concat(r))), [[]]);

  const combos = allCombos(jobs).filter(c => c.length > 0);

  combos.forEach(combo => {
    let schedule = [];
    let profit = 0;
    combo.sort((a, b) => a.deadline - b.deadline);
    combo.forEach(job => {
      if (!schedule[job.deadline - 1]) {
        schedule[job.deadline - 1] = job;
        profit += job.profit;
      }
    });
    if (profit > bestProfit) {
      bestProfit = profit;
      bestSchedule = schedule;
    }
  });

  return { slots: bestSchedule, profit: bestProfit };
}
