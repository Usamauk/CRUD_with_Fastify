import Fastify from "fastify";
import sequelize from "./Database/db.js"; 
import userRoutes from "./Routes/User.route.js";


const fastify = Fastify({ logger: true });

await sequelize.authenticate();
await sequelize.sync();

// Routes
fastify.register(userRoutes, { prefix: '/users' }); 

// DB connection test
fastify.get("/", async () => {
  try {
    await sequelize.authenticate();
    return { message: "Database connected successfully" };
  }
  catch (error) {
    return { error: error.message };
  }
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log("Server running at http://localhost:3000");
  } 
  catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start() 










