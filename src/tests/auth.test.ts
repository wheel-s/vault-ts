
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../config/server.js"; // note `.js` because ESM transpiles TS to JS

describe("API Tests", () => {
  it("GET  ", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({message: 'aha woking' });
  });
});


describe('Auth Tests', ()=>{
    it('should sign up a user', async ()=>{
        const res = await request(app)
        .post('/api/v1/register')
        .send({username:'testuser', email:'test@exampless.com', password:'123456', role:"admin"})

        expect(res.status).toBe(201)
        expect(res.body.user).toHaveProperty('id')

    })

    it('should login th user', async()=>{
        const res = await request(app)
        .post('/api/v1/login')
        .send({email:'test@exampless.com', password:'123456'})

        expect(res.status).toBe(200)
        expect(res.body).toHaveProperty('token')
    })
})