import { createUser, getAllUsers, getUserById, updateUser, deleteUser } from '../Controller/crud.controller.js';

export default async function userRoutes(fastify) {

  // CREATE
  fastify.post('/create', async (req, reply) => {
    try {
      const user = await createUser(req.body);
      reply.code(201).send(user);
    } catch (err) {
      reply.code(500).send({ error: err.message });
    }
  });

  // READ all users
  fastify.get('/getallData', async (req, reply) => {
    try {
      const users = await getAllUsers();
      reply.code(200).send({
        message : "successfully get data",
        users : users
      })
    } 
    catch (err) {
      reply.code(500).send({ error: err.message });
    }
  });

  // READ single user
  fastify.get('/:id', async (req, reply) => {
    try {
      const user = await getUserById(req.params.id);
      if (!user)
      return reply.code(404).send({ message: 'User not found' });
      reply.send(user);
    } catch (err) {
      reply.code(500).send({ error: err.message });
    }
  });

  // UPDATE
  fastify.put('/update/:id', async (req, reply) => {
    try {
      const user = await updateUser(req.params.id, req.body);
      if (!user) 
      return reply.code(404).send({ message: 'User not found' });
      reply.send(user);
    } catch (err) {
      reply.code(500).send({ error: err.message });
    }
  });

  // DELETE
  fastify.delete('/delete/:id', async (req, reply) => {
    try {
      const success = await deleteUser(req.params.id);
      if (!success) 
      return reply.code(404).send({ message: 'User not found' });
      reply.send({ message: 'User deleted successfully' });
    } catch (err) {
      reply.code(500).send({ error: err.message });
    }
  });

}


