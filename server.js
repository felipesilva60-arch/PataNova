
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/api/pix/criar", async (req, res) => {
    try {
        const { valor, pedido } = req.body;

        if (!Number.isFinite(valor) || valor <= 0) {
            return res.status(400).json({
                erro: "Valor inválido"
            });
        }

        if (!pedido) {
            return res.status(400).json({
                erro: "Pedido inválido"
            });
        }

        if (!process.env.BARRISUL_API_URL ||
            !process.env.BARRISUL_API_TOKEN) {
            return res.status(503).json({
                erro: "API da Barrisul ainda não configurada"
            });
        }

        // Aqui será implementada a chamada oficial
        // conforme a documentação da Barrisul.

        return res.status(501).json({
            erro: "Aguardando configuração do endpoint oficial da Barrisul"
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            erro: "Erro interno"
        });
    }
});

app.listen(3000, () => {
    console.log("PataNova rodando na porta 3000");
});
