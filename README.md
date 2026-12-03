# Consulta de CEP

Aplicação web para consultar endereços a partir de um CEP. O front-end envia o CEP para um back-end em Node.js com Express, que busca os dados do endereço e devolve logradouro, bairro, cidade e UF.

## Funcionalidades

- Máscara automática no campo de CEP (`00000-000`)
- Validação do CEP antes de enviar a requisição
- Indicador de carregamento durante a consulta
- Mensagens de erro para CEP inválido, CEP não encontrado e falha de conexão com o servidor
- Layout responsivo

## Tecnologias

- **Back-end:** Node.js, Express
- **Front-end:** HTML, CSS e JavaScript puro
- **Requisições:** Fetch API

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado

### Passos

1. Clone o repositório:

   ```bash
   git clone https://github.com/nbizoca/consulta-cep.git
   cd consulta-cep
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor:

   ```bash
   npm start
   ```

   O back-end ficará disponível em `http://localhost:3000`.

4. Abra o arquivo `index.html` no navegador e digite um CEP.

## Endpoint da API

```
GET /api/cep/:cep
```

**Exemplo:** `GET http://localhost:3000/api/cep/01001000`

| Status | Significado            |
| ------ | ---------------------- |
| 200    | Endereço encontrado    |
| 400    | CEP inválido           |
| 404    | CEP não encontrado     |
| 500    | Erro interno no servidor |
