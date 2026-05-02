import { z } from "zod";

const schema = z.object({
  userId: z.string(),
  conversationId: z.string(),
  token: z.string(),
});
export default defineEventHandler(async (event) => {
  const body = schema.safeParse(await readBody(event));
  if (!body.success) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid input",
    });
  }

  const { userId, conversationId, token } = body.data;
  await wsSend(userId, { type: 'chunk', conversationId, content: token })
  await wsSend(userId, { type: 'done', conversationId })
});
