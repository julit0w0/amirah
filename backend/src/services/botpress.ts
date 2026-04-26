export default async function sendBotpressMessage(conversationId: string, text: string) {
  await fetch("https://api.botpress.cloud/v1/chat/messages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.BOTPRESS_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      conversationId,
      payload: {
        type: "text",
        text,
      },
    }),
  })
}