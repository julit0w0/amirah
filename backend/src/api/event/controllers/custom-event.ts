import { factories } from "@strapi/strapi"
import { Context } from "koa"

export default {

  async findByEmail(ctx: Context) {
    const { email } = ctx.query as { email: string }

    if (!email) {
      return ctx.badRequest("Email requerido")
    }

    const events = await strapi.db.query("api::event.event").findMany({
      where: {
        client: {
          email,
        },
        state: "scheduled",
      },
      populate: ["client"],
    })

    ctx.send(events)
  }

}