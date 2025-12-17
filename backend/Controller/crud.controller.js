// import User from '../Model/model.schema.js';

// async function userRoutes(fastify, options) {

//   // CREATE user
//   fastify("/", async (req, reply) => {
//     try {
//       const { name, email, image, age, password } = req.body;
//       const user = await User.create({ name, email, image, age, password });
//       return reply.code(201).send(user); // 201 = created
//     } catch (err) {
//       return reply.code(500).send({ error: err.message });
//     }
//   });

//   // READ all users
//   fastify("/", async (req, reply) => {
//     try {
//       const users = await User.findAll();
//       return reply.send(users);
//     } catch (err) {
//       return reply.code(500).send({ error: err.message });
//     }
//   });

//   // READ single user
//   fastify("/:id", async (req, reply) => {
//     try {
//       const user = await User.findByPk(req.params.id);
//       if (!user) return reply.code(404).send({ error: "User not found" });
//       return reply.send(user);
//     } catch (err) {
//       return reply.code(500).send({ error: err.message });
//     }
//   });

//   // UPDATE user
//   fastify("/:id", async (req, reply) => {
//     try {
//       const { name, email, image, password } = req.body;
//       const user = await User.findByPk(req.params.id);
//       if (!user) return reply.code(404).send({ error: "User not found" });

//       await user.update({ name, email, image, password });
//       return reply.send(user);
//     } catch (err) {
//       return reply.code(500).send({ error: err.message });
//     }
//   });

//   // DELETE user
//   fastify("/:id", async (req, reply) => {
//     try {
//       const user = await User.findByPk(req.params.id);
//       if (!user) return reply.code(404).send({ error: "User not found" });

//       await user.destroy();
//       return reply.send({ message: "User deleted successfully" });
//     } catch (err) {
//       return reply.code(500).send({ error: err.message });
//     }
//   });
// }

// export default userRoutes;

import User from '../Model/model.schema.js';


// CREATE
export const createUser = async (data) => {
  return await User.create(data);
};

// READ all users
export const getAllUsers = async () => {
  return await User.findAll();
};

// READ single user by ID
export const getUserById = async (id) => {
  return await User.findByPk(id);
};

// UPDATE
export const updateUser = async (id, data) => {
  const user = await User.findByPk(id);
  if (!user) 
    return null;
  await user.update(data);
  return user;
};

// DELETE
export const deleteUser = async (id) => {
  const user = await User.findByPk(id);
  if (!user) 
    return false;
  await user.destroy();
  return true;
};

