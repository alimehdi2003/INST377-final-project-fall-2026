async function loadJobs() {
    const response = await fetch('/api/test-freehire');
    const data = await response.json();

    const jobs = data.data.slice(0, 5);

    const jobListings = document.getElementById('job-listings');

    jobs.forEach((job) => {
        const jobBox = document.createElement('div');
        const jobTitle = document.createElement('h3');
        const jobCompany = document.createElement('p');
        

        jobTitle.innerHTML = job['title'];
        jobCompany.innerHTML = job['company'];

        jobBox.appendChild(jobTitle);
        jobBox.appendChild(jobCompany);

        jobListings.appendChild(jobBox);

        





    });
    const ctx = document.getElementById('myChart');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: jobs.map((job) => job['title']),
      datasets: [{
        label: 'Tech Jobs vs Automation',
        data: jobs.map((job) => 1),
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });




}

  


window.onload = loadJobs;

function aboutPage() {
    window.location.href = "about.html";
}

function homePage() {
    window.location.href = "final.html"
}

function projectPage() {
    window.location.href = "function.html"
}


