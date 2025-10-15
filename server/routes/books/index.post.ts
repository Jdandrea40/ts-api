import { BookCreate, BookCreateSchema } from "~~/types/books";
import * as z from "zod/v4";
export default eventHandler(async (event) => {
  const { addBook } = useBooks();
  const user = event.context.user.sub;

  const body = await readBody(event);

  const parseResult = BookCreateSchema.safeParse(body);
  if (!parseResult.success) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid request",
      data: z.treeifyError(parseResult.error),
    });
  }
  const book = { ...body, owner: user } as BookCreate;

  return await addBook(book);
});
