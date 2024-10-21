import { IResolvers } from '@graphql-tools/utils';
import { pool } from './db';

export const resolvers: IResolvers = {
  Query: {
    movies: async (
      _: unknown,
      args: {
        search?: string;
        sortBy?: string;
        sortOrder?: string;
        page?: number;
        limit?: number;
      }
    ) => {
      let query = 'SELECT * FROM Movie';
      const values: string[] = [];

      // Search filtering
      if (args.search) {
        query += ` WHERE LOWER(title) LIKE $1`;
        values.push(`%${args.search.toLowerCase()}%`);
      }

      // Sorting
      if (args.sortBy) {
        query += ` ORDER BY ${args.sortBy}`;
        if (args.sortOrder === 'desc') {
          query += ' DESC';
        } else {
          query += ' ASC';
        }
      }

      // Pagination
      const page = args.page || 1;
      const limit = args.limit || 10;
      const offset = (page - 1) * limit;

      query += ` LIMIT $${values.length + 1} OFFSET $${values.length + 2}`;
      values.push(limit.toString(), offset.toString());

      try {
        const result = await pool.query(query, values);
        return result.rows;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch movies from database');
      }
    },

    movie: async (_: unknown, args: { id: string }) => {
      try {
        const result = await pool.query('SELECT * FROM Movie WHERE id = $1', [
          args.id,
        ]);
        return result.rows[0];
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch movie');
      }
    },
  },
};
