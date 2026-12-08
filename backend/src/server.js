
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Array de tareas en memoria
let tareas = [
    {
        id: 1,
        titulo: 'Estudiar Angular',
        descripcion: 'Repasar módulos y servicios',
        completada: false
    },
    {
        id: 2,
        titulo: 'Practicar Express',
        descripcion: 'Crear una API REST',
        completada: false
    }
];

// Obtener todas las tareas
app.get('/api/tareas', (req, res) => {
    res.json(tareas);
});

// Agregar una nueva tarea
app.post('/api/tareas', (req, res) => {
    const nuevaTarea = {
        id: Date.now(),
        titulo: req.body.titulo,
        descripcion: req.body.descripcion,
        completada: false
    };

    if (!nuevaTarea.titulo || !nuevaTarea.descripcion) {
        return res.status(400).json({
            mensaje: 'El título y la descripción son obligatorios'
        });
    }

    tareas.push(nuevaTarea);

    res.status(201).json({
        mensaje: 'Tarea agregada correctamente',
        tarea: nuevaTarea
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
