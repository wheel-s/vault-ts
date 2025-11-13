import request from 'supertest'
import app from '../config/server.js'


describe('Auth Tests', ()=>{
    it('should sign up a user', async ()=>{
        const res = await request(app)
        .post('/api/auth/siginup')
        .send({username:'testuser', email:'test@example.com', password:'123456'})

        expect(res.statusCode).toBe(200)
        expect(res.body.user).toHaveProperty('id')

    })

    it('should login th user', async()=>{
        const res = await request(app)
        .post('/api/auth/login')
        .send({email:'test@example.com', password:'123455'})

        expect(res.statusCode).toBe(200)
        expect(res.body).toHaveProperty('token')
    })
})