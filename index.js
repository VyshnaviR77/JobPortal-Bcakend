const jsonServer = require('json-server')

const JobPortal = jsonServer.create()

const router = jsonServer.router('db.json')

const middleware = jsonServer.defaults()

JobPortal.use(middleware)
JobPortal.use(router)

const PORT = process.env.PORT || 3000

JobPortal.listen(PORT, () => {
    console.log(`JobPortal running at port ${PORT} and waiting for client request`);

})
