// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('nav ul');
    
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });
    
    // Load recent projects
    loadRecentProjects();
    
    // Load statistics
    loadStatistics();
});

// Load recent projects from Firebase
function loadRecentProjects() {
    const projectsContainer = document.getElementById('recent-projects');
    
    // This would be replaced with actual Firebase code
    // For now, we'll use mock data
    const mockProjects = [
        {
            title: "ঈদে কাপড় বিতরণ ২০২৩",
            description: "৫০০ গরীব পরিবারের মধ্যে নতুন কাপড় বিতরণ",
            image: "images/project1.jpg",
            date: "জুন ২০২৩",
            beneficiaries: "৫০০ পরিবার"
        },
        {
            title: "শিক্ষাবৃত্তি প্রদান",
            description: "১০০ মেধাবী কিন্তু অসচ্ছল শিক্ষার্থীদের শিক্ষাবৃত্তি প্রদান",
            image: "images/project2.jpg",
            date: "জানুয়ারী ২০২৩",
            beneficiaries: "১০০ শিক্ষার্থী"
        },
        {
            title: "বৃক্ষরোপণ কর্মসূচি",
            description: "৫০০ ফলজ ও বনজ গাছ রোপণ",
            image: "images/project3.jpg",
            date: "জুলাই ২০২৩",
            beneficiaries: "সমগ্র সমাজ"
        }
    ];
    
    projectsContainer.innerHTML = mockProjects.map(project => `
        <div class="project-card">
            <img src="${project.image}" alt="${project.title}">
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-meta">
                    <span><i class="fas fa-calendar-alt"></i> ${project.date}</span>
                    <span><i class="fas fa-users"></i> ${project.beneficiaries}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load statistics from Firebase
function loadStatistics() {
    // This would be replaced with actual Firebase code
    // For now, we'll use mock data
    document.getElementById('total-donations').textContent = "৫,২৫,০০০";
    document.getElementById('total-projects').textContent = "২৩";
    document.getElementById('total-beneficiaries').textContent = "২,৫০০";
}