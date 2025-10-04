function login() {
    const email = document.getElementById('emailLog').value;
    const password = document.getElementById('passwordLog').value;

   
    if (email === "admin@example.com" && password === "password123") {
      
        window.location.href = "../Home/home.html"; 
        alert("bienvenue");
    } else {
        alert("Identifiants incorrects !");
    }
}

function signup() {
    
    const nom = document.getElementById('nom').value;
    const prenom = document.getElementById('prenom').value;
    const email = document.getElementById('emailSig').value;
    const password = document.getElementById('passwordSig').value;
    const confirmpassword = document.getElementById('ConfpasswordSig').value;

   
    if (!nom || !prenom || !email || !password || !confirmpassword) {
        alert("Tous les champs doivent être remplis.");
        return;
    }


    
    if (password.length < 6) {
        alert("Le mot de passe doit contenir au moins 6 caractères.");
        return;
    }


    if (password !== confirmpassword) {
        alert("Les mots de passe ne correspondent pas !");
        return;
    }

  
    alert("Inscription réussie !");
    window.location.href = "../Login/login.html";
}
