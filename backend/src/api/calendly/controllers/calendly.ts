import { connect } from "http2"
import sendBotpressMessage from "../../../services/botpress"

export default {
  async webhook(ctx: any) {
    try {
      await fetch("https://api.botpress.cloud/v1/chat/messages", {
        method: "POST",
        headers: {
          Authorization: "Bearer bp_bak_x78xkffHm-3L8TVdYLRzoiLtp4iUCLxbtXYi",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          conversationId: "convo-1",
          payload: {
            type: "text",
            text: "hola desde test real",
          },
        }),
      })
      const body = ctx.request?.body
      console.log(body)
      if (!body) {
        console.error("Webhook sin body")
        ctx.send({ ok: false }, 400)
        return
      }

      console.log("📩 Calendly webhook:", body?.event)

      const payload = body.payload
      const event = body.payload?.scheduled_event
      const email = payload.email.trim().toLowerCase()
        
      // cliente

      let client = await strapi.db.query("api::client.client").findOne({
        where: { email },
      })

      if (!client) {
        client = await strapi.entityService.create("api::client.client", {
          data: {
            email,
            name: payload.name,
          },
        })
    
      }

      // conversacion

      const conversationId = payload.tracking?.utm_content

      let conversation = null

      if (conversationId) {
        const existing = await strapi.db.query("api::conversation.conversation").findOne({
          where: { conversation_id: conversationId },
        })

        if (existing) {
          conversation = existing
        } else {
          conversation = await strapi.entityService.create("api::conversation.conversation", {
            data: {
              conversation_id: conversationId,
              client: {
                connect: [client.id],
              },
            },
          })
        }
      }


      // =========================
      // NUEVA RESERVA
      // =========================
      if (body.event === "invitee.created") {
        
        if (!payload.name || !event) {
          console.error("❌ Payload inválido:", body)
          ctx.send({ ok: false }, 400)
          return
        }

        
        
        await strapi.entityService.create("api::event.event", {
          data: {
            client:{ connect: client.id} ,
            event_uri: payload.scheduled_event.uri,
            invitee_uri: payload.uri,
            cancel_url: payload.cancel_url,
            reschedule_url: payload.reschedule_url,
            state: "scheduled",
            start_time: event.start_time,
            service: payload.scheduled_event.name,
          },
        })
        await sendBotpressMessage(conversationId, `${event.start_time}, ${payload.scheduled_event.name}`)
        console.log("✅ Evento creado")
      }

      // =========================
      // CANCELACIÓN
      // =========================
      if (body.event === "invitee.canceled") {
        const payload = body.payload

        if (!payload) {
          ctx.send({ ok: false }, 400)
          return
        }

        await strapi.db.query("api::event.event").updateMany({
          where: { invitee_uri: payload.uri },
          data: { state: "canceled" },
        })

        console.log("❌ Evento cancelado")
      }

      ctx.send({ ok: true })
    } catch (err) {
      console.error("🔥 Webhook error:", err)
      ctx.send({ ok: false }, 500)
    }
  },
}