import { Request, Response, Router } from 'express';
import { Model } from 'mongoose';

export function createResourceRouter(model: Model<any>): Router {
  const router = Router();

  router.get('/', async (_request: Request, response: Response) => {
    response.json(await model.find().lean());
  });

  router.get('/:id', async (request: Request, response: Response) => {
    const resource = await model.findById(request.params.id).lean();
    if (!resource) {
      response.status(404).json({ error: 'Resource not found' });
      return;
    }
    response.json(resource);
  });

  router.post('/', async (request: Request, response: Response) => {
    const resource = await model.create(request.body);
    response.status(201).json(resource);
  });

  router.delete('/:id', async (request: Request, response: Response) => {
    const resource = await model.findByIdAndDelete(request.params.id).lean();
    if (!resource) {
      response.status(404).json({ error: 'Resource not found' });
      return;
    }
    response.status(204).send();
  });

  return router;
}