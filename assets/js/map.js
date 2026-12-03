const map = L.map("map");

map.setView([48.428, -71.068], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors" }).addTo(map);

let modeAjout = false;
let latitude;
let longitude;

const formulaire = document.getElementById("formulaire-lieu");

document.getElementById("ajouter-lieu")
    .addEventListener("click", function() {
        modeAjout = true;
    });

map.on("click", function(e) {

    if (modeAjout === true) {

        latitude = e.latlng.lat;
        longitude = e.latlng.lng;

        formulaire.hidden = false;

        modeAjout = false;
    }
});

document.getElementById("annuler")
    .addEventListener("click", function() {
        formulaire.hidden = true;
        formulaire.reset();
    });
    
formulaire.addEventListener("submit", function(e) {

    e.preventDefault();

    let nom = document.getElementById("nom").value;
    let categorie = document.getElementById("categorie").value;
    let condition = document.getElementById("condition").value;
    let description = document.getElementById("description").value;

    let contenu = document.createElement("div");

    contenu.textContent = nom + " - " + categorie
        + " - " + condition + " - " + description;

    L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup(contenu);

    formulaire.hidden = true;
    formulaire.reset();

});
async function chargerLieux() {

    const { data, error } = await clientSupabase
        .from("lieux")
        .select("*");

    if (error) {
        console.error("Erreur :", error.message);
        return;
    }

    data.forEach(function(lieu) {

        let contenu = document.createElement("div");

        contenu.textContent = lieu.nom + " - "
            + lieu.categorie + " - "
            + lieu.condition + " - "
            + lieu.description;

        L.marker([lieu.latitude, lieu.longitude])
            .addTo(map)
            .bindPopup(contenu);

    });
}

chargerLieux();