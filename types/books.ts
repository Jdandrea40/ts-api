import * as z from "zod/v4";

export type Book = {
  id: string;
  title: string;
  author: string;
  year: number;
};
export const BookCreateSchema = z.object({
  title: z.string().min(2).max(100),
  author: z.string().min(2).max(100),
  year: z.number().min(1000).max(3000),
});
export type BookCreate = z.infer<typeof BookCreateSchema>;
