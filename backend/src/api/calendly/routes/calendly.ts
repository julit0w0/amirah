export default {
  routes: [
    {
      method: "POST",
      path: "/calendly/webhook",
      handler: "calendly.webhook",
      config: {
        auth: false,
      },
    },
  ],
}