const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

let data = [{ auteur: "Système", texte: "Initialisation du Cloud IAI réussie." }];

app.get('/', (req, res) => {
    let items = data.map(d => `<li><strong>${d.auteur}:</strong> ${d.texte}</li>`).join('');
    res.send(`
        <html>
            <head><title>IAI PaaS Project</title></head>
            <body style="font-family: Arial; padding: 40px; line-height: 1.6;">
                <h1>🚀 Dashboard Cloud IAI</h1>
                <form action="/send" method="POST">
                    <input type="text" name="auteur" placeholder="Ton nom" required>
                    <input type="text" name="texte" placeholder="Message" required>
                    <button type="submit">Envoyer au serveur</button>
                </form>
                <hr>
                <h2>Messages en direct du serveur :</h2>
                <ul>${items}</ul>
            </body>
        </html>
    `);
});

app.post('/send', (req, res) => {
    data.push({ auteur: req.body.auteur, texte: req.body.texte });
    res.redirect('/');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Connecté sur le port ${PORT}`));