# Nexxus Fake API (Node.js)

API falsa para testar o front-end do projeto Nexxus com dados JSON locais.

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior

## Estrutura do projeto

```bash
nexxus-fakeapi/
├─ data/
│  ├─ casa-smart-home.json
│  ├─ esportes.json
│  ├─ ferramentas.json
│  ├─ users.json
│  ├─ games.json
│  ├─ moda.json
│  ├─ tech.json
│  └─ posts.json
├─ src/
│  └─ server.js
└─ package.json
```

## Como rodar (passo a passo)

1. Abra o terminal na pasta do projeto:

```bash
cd nexxus-fakeapi
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie a API:

```bash
npm start
```

4. Acesse no navegador:

- http://localhost:3333

## Swagger (documentação da API)

Com a API rodando, abra:

- http://localhost:3333/docs

Lá você consegue visualizar e testar os endpoints diretamente pela interface.

## Modo desenvolvimento (auto-reload)

Se quiser reiniciar automaticamente ao salvar arquivos:

```bash
npm run dev
```

## Endpoints disponíveis

- `GET /` → informações da API + recursos disponíveis
- `GET /docs` → interface Swagger (OpenAPI)
- `GET /health` → status da API
- `GET /api` → lista de recursos
- `GET /api/casa-smart-home`
- `GET /api/esportes`
- `GET /api/ferramentas`
- `GET /api/users`
- `GET /api/games`
- `GET /api/moda`
- `GET /api/tech`
- `GET /api/posts`
- `GET /api/:resource/:id` (exemplo: `/api/users/1`)

## Formato padrão dos dados

Todos os arquivos em `data/` seguem o mesmo schema e cada recurso possui 100 registros.

Campos por item:

- `id` (number)
- `name` (string)
- `category` (string)
- `description` (string)
- `price` (number)
- `stock` (number)
- `rating` (number)
- `imageUrl` (string)

Exemplo:

```json
{
  "id": 1,
  "name": "Casa Smart Home Item 1",
  "category": "casa-smart-home",
  "description": "Produto 1 da categoria Casa Smart Home",
  "price": 41.63,
  "stock": 199,
  "rating": 3.1,
  "imageUrl": "https://picsum.photos/seed/casa-smart-home-1/600/400"
}
```

## Como adicionar novos JSONs

1. Crie um novo arquivo `.json` dentro da pasta `data/`.
2. Exemplo: `products.json`.
3. Salve como array de objetos com `id`:

```json
[
  { "id": 1, "name": "Produto A" },
  { "id": 2, "name": "Produto B" }
]
```

4. Pronto: o endpoint já fica disponível em:

- `GET /api/products`
- `GET /api/products/1`

## Testes rápidos com curl

```bash
curl http://localhost:3333/api
curl http://localhost:3333/api/users
curl http://localhost:3333/api/users/1
```

## Erros comuns

- **Porta em uso**: altere a porta:

```bash
set PORT=4000 && npm start
```

- **Dependências não instaladas**:

```bash
npm install
```

## Licença

MIT