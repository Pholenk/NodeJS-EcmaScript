import express from 'express';

const app = express();

app.get('/', (_req, res) => {
    const response = {
        message: "Hello, there! I come from EcmaScript."
    };

    res.send(response);
});

app.listen(3000);
console.log('Server is served!');
