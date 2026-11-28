
const request = require("supertest");
const app = require("../src/server");

describe("API Tests", () => {

  test("GET / should return success", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.message)
      .toBe("CI/CD Demo API is running!");
  });

  test("GET /health should return OK", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("OK");
  });

});
