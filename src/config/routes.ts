import { FastifyInstance, RouteShorthandOptions } from 'fastify';
import { configService } from './service.js';

export async function configRoutes(fastify: FastifyInstance) {
  const getTitleOpts: RouteShorthandOptions = {
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            title: { type: 'string' },
          },
          required: ['title'],
        },
      },
    },
  };

  fastify.get('/api/title', getTitleOpts, async () => {
    return { title: configService.getTitle() };
  });
}
