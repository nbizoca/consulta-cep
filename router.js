const express = require('express');

const router = express.Router();

router.get('/cep/:cep', async (req, res) => {

    const cep = req.params.cep.replace('-', '');

    if (!/^\d{8}$/.test(cep)) {
        return res.status(400).json({
            mensagem: 'O CEP deve possuir exatamente oito dígitos.'
        });
    }

    const signal = AbortSignal.timeout(5000);

    try {

        const response = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`,
            { signal: signal }
        );

        if (!response.ok) {
            return res.status(502).json({
                mensagem: 'Erro na comunicação com a API ViaCEP.'
            });
        }

        const dados = await response.json();

        if (dados.erro) {
            return res.status(404).json({
                mensagem: 'CEP não encontrado.'
            });
        }

        const endereco = {
            cep: dados.cep,
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            estado: dados.uf
        };

        return res.status(200).json(endereco);

    } catch (error) {

        if (signal.aborted) {
            return res.status(504).json({
                mensagem: 'Tempo limite de consulta excedido.'
            });
        }

        return res.status(502).json({
            mensagem: 'Não foi possível consultar o ViaCEP.'
        });

    }

});

module.exports = router;
