import { Router } from 'express';
import { Todo } from '../models/Todo.js';

export const todosRouter = Router();

// Create
todosRouter.post('/', async (req, res) => {
  try {
    const todo = await Todo.create({ title: req.body.title, completed: !!req.body.completed });
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Read all
todosRouter.get('/', async (_req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
});

// Update
todosRouter.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title, completed: req.body.completed },
      { new: true, runValidators: true }
    );
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.json(todo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete
todosRouter.delete('/:id', async (req, res) => {
  const result = await Todo.findByIdAndDelete(req.params.id);
  if (!result) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});