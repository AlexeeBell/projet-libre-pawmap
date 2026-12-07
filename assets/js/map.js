const map = L.map("map");

map.setView([48.428, -71.068], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors" }).addTo(map);

let modeAjout = false;
let latitude;
let longitude;

const formulaire = document.getElementById("formulaire-lieu");

document.getElementById("ajouter-lieu")
    .addEventListener("click", async function() {

        const { user } = await Auth.getUser();

        if (!user) {

            alert("Vous devez vous connecter pour ajouter un lieu.");

            window.location.href = "index.html";

            return;
        }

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
    
formulaire.addEventListener("submit", async function(e) {

    e.preventDefault();

    let nom = document.getElementById("nom").value;
    let categorie = document.getElementById("categorie").value;
    let condition = document.getElementById("condition").value;
    let description = document.getElementById("description").value;
    const { error } = await supabaseClient
    .from("lieux")
    .insert({
        nom: nom,
        categorie: categorie,
        condition: condition,
        description: description,
        latitude: latitude,
        longitude: longitude
    });

if (error) {
    alert("Erreur : " + error.message);
    return;
}

    let contenu = document.createElement("div");

    contenu.textContent = nom + " - " + categorie
        + " - " + condition + " - " + description;

    L.marker([latitude, longitude])
        .addTo(map)
        .bindPopup(contenu);

    formulaire.hidden = true;
    formulaire.reset();
    window.location.reload();

});
async function chargerLieux() {

    const { user } = await Auth.getUser();

    const { data, error } = await supabaseClient
        .from("lieux")
        .select("*");

    if (error) {
        console.error("Erreur :", error.message);
        return;
    }

    data.forEach(function(lieu) {

       let contenu = document.createElement("div");
        contenu.className = "popup-lieu";

        let titre = document.createElement("h3");
            titre.textContent = lieu.nom;
            contenu.appendChild(titre);

        let categorie = document.createElement("p");
            categorie.className = "popup-categorie";
            categorie.textContent = lieu.categorie;
            contenu.appendChild(categorie);

        let condition = document.createElement("p");
            condition.className = "popup-condition";
            condition.textContent = "🐾 " + lieu.condition;
            contenu.appendChild(condition);

        let description = document.createElement("p");
            description.className = "popup-description";
            description.textContent = lieu.description || "";
            contenu.appendChild(description);

        let marqueur = L.marker([
            lieu.latitude,
            lieu.longitude
        ]).addTo(map);

        if (user && user.id === lieu.user_id) {

            let boutonSupprimer = document.createElement("button");

            boutonSupprimer.textContent = "Supprimer ce lieu";
            boutonSupprimer.className = "bouton-supprimer";

            boutonSupprimer.addEventListener("click", async function() {

                if (!confirm("Voulez-vous vraiment supprimer ce lieu ?")) {
                    return;
                }

                const { data, error } = await supabaseClient
                    .from("lieux")
                    .delete()
                    .eq("id", lieu.id)
                    .select("id");

                if (error || !data?.length) {
                    alert("Impossible de supprimer ce lieu.");
                    return;
                }

                map.removeLayer(marqueur);

            });

            contenu.appendChild(document.createElement("br"));
            contenu.appendChild(boutonSupprimer);
        }

        marqueur.bindPopup(contenu);

    });
}

chargerLieux();

const boutonConnexion = document.getElementById("connexion");
const boutonDeconnexion = document.getElementById("deconnexion");

async function verifierSession() {

    const { user } = await Auth.getUser();

    if (user) {
        boutonConnexion.hidden = true;
        boutonDeconnexion.hidden = false;
    } else {
        boutonConnexion.hidden = false;
        boutonDeconnexion.hidden = true;
    }
}

verifierSession();

boutonConnexion.addEventListener("click", function() {

    window.location.href = "index.html?login=true";
});
boutonDeconnexion.addEventListener("click", async function() {

    const { error } = await Auth.signOut();

    if (error) {
        alert("Erreur : " + error.message);
        return;
    }

    window.location.reload();

});