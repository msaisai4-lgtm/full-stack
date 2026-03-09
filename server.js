const express = require('express');
const app = express();
const port = 5000;

app.get('/tasks', (req, res) => {
    res.json([
        { id: 1, title: 'Learn Node.js', completed: true },
        { id: 2, title: 'Setup GitHub Actions', completed: false },
        { id: 3, title: 'Deploy to AWS', completed: false }
    ]);
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
