const express = require('express');
const app = express();
const PORT = 3002;

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.set('view engine', 'ejs');

let tasks = [
    { id: 1, title: 'Apprendre Express', done: false },
    { id: 2, title: 'Créer une application de démonstration', done: false },
];

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/tasks', (req, res) => {
    res.render('tasks', { 
        tasks: tasks,
        error: req.query.error 
    });
});

app.get('/about', (req, res) => {
    res.render('about');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
    if (!req.body.title || req.body.title.trim() === '') {
        return res.status(400).json({ error: "Le titre ne peut pas être vide" });
    }
    
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title.trim(),
        done: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.post('/tasks', (req, res) => {
    console.log('Données reçues:', req.body); 
    
    if (!req.body.title || req.body.title.trim() === '') {
        return res.redirect('/tasks?error=Le titre ne peut pas être vide');
    }
    
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title.trim(),
        done: false
    };
    tasks.push(newTask);
    res.redirect('/tasks');
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});