export default {
    routes: [
        {
            method: "GET",
            path: "/events/by-email",
            handler: "custom-event.findByEmail",
            config: {
                auth: false,
            },
        },
    ],
}