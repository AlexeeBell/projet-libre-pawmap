const inputEmailsignup = document.getElementById("signup-email");
const inputPasswordsignup = document.getElementById("signup-password");

const inputEmailsignin = document.getElementById("signin-email");
const inputPasswordsignin = document.getElementById("signin-password");

function readCredentials(inputEmail, inputPassword) {
    return {
        email: inputEmail.value.trim(),
        password: inputPassword.value,
    };
}

function validateCredentials(credentials) {
    if (!credentials.email)
        return "Veuillez saisir votre adresse courriel.";

    if (!credentials.password)
        return "Veuillez saisir votre mot de passe.";

    return null;
}


function getValidCredentials(inputEmail, inputPassword) {

    const credentials = readCredentials(inputEmail, inputPassword);
    const validationError = validateCredentials(credentials);

    if (validationError) {
        alert(validationError);
        return null;
    }

    return credentials;
}
document.getElementById("form-signin")
    .addEventListener("submit", async (event) => {

        event.preventDefault();

        const credentials = getValidCredentials(
            inputEmailsignin,
            inputPasswordsignin
        );

        if (!credentials) return;

        const { error } = await Auth.signIn(
            credentials.email,
            credentials.password
        );

        if (error) {
            alert("Échec de la connexion : " + error.message);
        }
    });

document.getElementById("form-signup")
    .addEventListener("submit", async (event) => {

        event.preventDefault();

        const credentials = getValidCredentials(
            inputEmailsignup,
            inputPasswordsignup
        );

        if (!credentials) return;

        const nom = document.getElementById("name").value;
        const prenom = document.getElementById("surname").value;

        const username = prenom + " " + nom;

        const { error } = await Auth.signUp(
            credentials.email,
            credentials.password,
            username
        );

        if (error) {
            alert("Erreur : " + error.message);
        } else {
            alert("Compte créé ! Si la confirmation par courriel est activée, veuillez vérifier votre boîte de réception.");
        }
    });

Auth.onSessionChange((event, session) => {
    if (session?.user) {
        window.location.replace("map.html");
    }
});