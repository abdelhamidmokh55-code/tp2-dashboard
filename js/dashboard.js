
// Graphique des inscriptions par mois
const graphInscriptions = document.querySelector("#graph-inscriptions");

new Chart(graphInscriptions, {
    type: "line",

    data: {
        labels: ["Sept.", "Oct.", "Nov.", "Déc."],

        datasets: [{
            label: "Inscriptions",
            data: [32, 45, 28, 19]
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});


// Graphique de répartition par filière
const graphFilieres = document.querySelector("#graph-filieres");

new Chart(graphFilieres, {
    type: "doughnut",

    data: {
        labels: ["Génie Informatique", "Génie Mécanique", "Gestion"],

        datasets: [{
            label: "Étudiants",
            data: [45, 35, 20]
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});
