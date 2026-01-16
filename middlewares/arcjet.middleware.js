import aj from '../config/arcjet.js'

const arcjetMiddleware = async (req, res, next) => {
    try {
        const decision = await aj.protect(req, { requested: 1 })

        if(decision.isDenied()) {
            if(decision.reason.isRateLimit()) return res.status(429).json({ error: 'Limite de taxa excedido' })
            if(decision.reason.isBot()) return res.status(403).json({ error: 'Bot detectado' })

                return res.status(403).json({ error: 'Acesso negado' })
        }

        next()
    } catch (error) {
        console.log(`Arcjet Middleware Error: ${error}`)
        next(error)
    }
}

export default arcjetMiddleware