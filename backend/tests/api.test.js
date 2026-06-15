const request = require("supertest");
const app = require("../app");

//GET http://localhost:3000/api/games
// Testando código de retorno da API
test("Listar Jogos mostrando apenas o código 200", async () => {
    const response = await request(app).get("/api/games");
    expect(response.statusCode).toBe(200);
});

// Testando conteúdo da resposta e se é maior que 0
test("Retornando se é uma lista de jogos", async () => {
    const response = await request(app).get("/api/games");
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
});

//POST http://localhost:3000/api/games
test("Criar um novo jogo", async () => {
    const response = await request(app).post("/api/games")
        .send({
            id: 1,
            title: "Game Post",
            genre: "Diversão",
            release_year: 2026
        });
    expect(response.statusCode).toBe(200);
    expect(response.body.title).toBe("Game Post");
    //expect(response.body.id).toBe(1);
    expect(response.body.genre).toBe("Diversão");
    expect(response.body.release_year).toBe(2026);
})
//POST com retorno de erros
test("Post com retorno de erro 500", async () => {
    const response = await request(app).post("/api/games").send({});
    expect(response.statusCode).toBe(500);
})

test("Verificar estrutura do objeto retornado", async () => {
    const response = await request(app).post("/api/games")
            .send({
                id: 1,
                title: "Game Post",
                genre: "Diversão",
                release_year: 2026
            });
    expect(response.body).toHaveProperty("title");
    expect(response.body).toHaveProperty("title", "Game Post");
    expect(response.body).toHaveProperty("genre");
    expect(response.body).toHaveProperty("release_year");
    expect(response.body).toHaveProperty("id");
});

test("Buscar jogo por ID", async() => {
    const response = await request(app).post("/api/games")
            .send({
                title: "Game Post",
                genre: "Diversão",
                release_year: 2026
            });
    const response2 = await request(app)
        .get(`/api/games/${response.body.id}`);

    expect(response2.statusCode).toBe(200);    
});