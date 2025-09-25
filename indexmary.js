const express = require('express');
const app = express();
const port = 3000;

function validarParametros(req, res, next) {
  const { parametro1, parametro2 } = req.params;
  if (isNaN(parametro1) || isNaN(parametro2)) {
    return res.status(400).send('Parâmetros devem ser números válidos.');
  }
  req.param1 = Number(parametro1);
  req.param2 = Number(parametro2);
  next();
}

app.get('/', (req, res) => {
  res.send('API de operações matemáticas: use /adicao/:parametro1/:parametro2, /subtracao/:parametro1/:parametro2, /multiplicacao/:parametro1/:parametro2 ou /divisao/:parametro1/:parametro2');
});

app.get('/adicao/:parametro1/:parametro2', validarParametros, (req, res) => {
  const resultado = req.param1 + req.param2;
  res.send(`Resultado da adição: ${resultado}`);
});

app.get('/subtracao/:parametro1/:parametro2', validarParametros, (req, res) => {
  const resultado = req.param1 - req.param2;
  res.send(`Resultado da subtração: ${resultado}`);
});

app.get('/multiplicacao/:parametro1/:parametro2', validarParametros, (req, res) => {
  const resultado = req.param1 * req.param2;
  res.send(`Resultado da multiplicação: ${resultado}`);
});

app.get('/divisao/:parametro1/:parametro2', validarParametros, (req, res) => {
  if (req.param2 === 0) {
    return res.status(400).send('Erro: divisão por zero não é permitida.');
  }
  const resultado = req.param1 / req.param2;
  res.send(`Resultado da divisão: ${resultado}`);
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

