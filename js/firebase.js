// Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

// Function to get recent projects
function getRecentProjects() {
    return db.collection("projects")
        .orderBy("date", "desc")
        .limit(3)
        .get()
        .then((querySnapshot) => {
            const projects = [];
            querySnapshot.forEach((doc) => {
                projects.push(doc.data());
            });
            return projects;
        });
}

// Function to get organization statistics
function getStatistics() {
    return db.collection("statistics").doc("summary").get()
        .then((doc) => {
            if (doc.exists) {
                return doc.data();
            } else {
                return null;
            }
        });
}

// Example of how to use these functions in main.js:
/*
getRecentProjects().then(projects => {
    // Display projects in the UI
});

getStatistics().then(stats => {
    document.getElementById('total-donations').textContent = stats.totalDonations;
    document.getElementById('total-projects').textContent = stats.totalProjects;
    document.getElementById('total-beneficiaries').textContent = stats.totalBeneficiaries;
});
*/