import { Router } from "express";
import { createSubscription, getUserSubscriptions } from "../controllers/subscription.controller.js";
import authorize from "../middlewares/auth.middleware.js";

const subscriptionRouter = Router()

subscriptionRouter.get('/', (req, res) => res.send({ title: 'GET todas assinaturas' }))

subscriptionRouter.get('/:id', (req, res) => res.send({ title: 'GET detalhes da assinatura' }))

subscriptionRouter.post('/', authorize, createSubscription)

subscriptionRouter.put('/:id', (req, res) => res.send({ title: 'UPDATE todas assinaturas' }))

subscriptionRouter.delete('/:id', (req, res) => res.send({ title: 'DELETE assinatura' }))

subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions)

subscriptionRouter.put('/:id/cancel', (req, res) => res.send({ title: 'CANCEL assinatura' }))

subscriptionRouter.get('/upcoming-renewals', (req, res) => res.send({ title: 'GET próximas renovações' }))

export default subscriptionRouter