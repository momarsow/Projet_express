const express = require("express");
const app = express();
const port = 3000;

// Middleware pour vérifier les horaires
app.use((req, res, next) => {
  const date = new Date();
  const jour = date.getDay(); // 0=Dimanche, 1=Lundi, etc.
  const heure = date.getHours();

  if (jour >= 1 && jour <= 5 && heure >= 9 && heure < 17) {
    next(); // On continue
  } else {
    res.send(
      "Désolé, nous sommes fermés ! Revenez pendant les heures d'ouverture (Lun-Ven, 9h-17h)."
    );
  }
});

// Servir les fichiers statiques CSS
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

app.get("/services", (req, res) => {
  res.sendFile(__dirname + "/views/services.html");
});

app.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/views/contact.html");
});

app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
