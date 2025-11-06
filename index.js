import express from "express"
import rutas from "./routes/rutas.js"
import conectarBD from "./bd/bd.js"
import session from "express-session";

async function conexion(){
	await conectarBD();
}
conexion()

const app = express()
app.use(express.urlencoded({extended: true}))
app.set("view engine", "ejs")

app.use(session({
  secret: "clave_super_secreta",  // puedes cambiarlo
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,  // en true si usas HTTPS
    maxAge: 1000 * 60 * 60 // 1 hora
  }
}));

// Use the router
app.use("/", rutas)

const PORT = process.env.PORT || 3000
app.listen(PORT, function(){
    console.log("http://localhost:" + PORT)
})


