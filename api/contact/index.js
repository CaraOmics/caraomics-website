const { EmailClient } = require("@azure/communication-email");

module.exports = async function (context, req) {
    context.log('Contact form submission received');

    // CORS headers
    const headers = {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
    };

    // Handle preflight
    if (req.method === "OPTIONS") {
        context.res = { status: 200, headers };
        return;
    }

    if (req.method !== "POST") {
        context.res = {
            status: 405,
            headers,
            body: { error: "Method not allowed" }
        };
        return;
    }

    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
        context.res = {
            status: 400,
            headers,
            body: { error: "Missing required fields: name, email, message" }
        };
        return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        context.res = {
            status: 400,
            headers,
            body: { error: "Invalid email format" }
        };
        return;
    }

    try {
        const connectionString = process.env.ACS_CONNECTION_STRING;
        const contactEmail = process.env.CONTACT_EMAIL || "info@caraomics.ai";
        const senderAddress = process.env.SENDER_ADDRESS;

        if (!connectionString || !senderAddress) {
            throw new Error("Email service not configured");
        }

        const emailClient = new EmailClient(connectionString);

        const emailMessage = {
            senderAddress: senderAddress,
            content: {
                subject: `NoReply: Inbound Lead — ${name}`,
                plainText: `New contact form submission from CaraOmics.ai website\n\n` +
                    `Name: ${name}\n` +
                    `Email: ${email}\n\n` +
                    `Message:\n${message}\n\n` +
                    `---\nSubmitted at: ${new Date().toISOString()}`
            },
            recipients: {
                to: [{ address: contactEmail }]
            },
            replyTo: [{ address: email, displayName: name }]
        };

        const poller = await emailClient.beginSend(emailMessage);
        const result = await poller.pollUntilDone();

        context.log('Email sent successfully:', result.id);

        context.res = {
            status: 200,
            headers,
            body: {
                success: true,
                message: "Thank you for your message. We'll be in touch soon!"
            }
        };

    } catch (error) {
        context.log.error('Email sending failed:', error.message);

        context.res = {
            status: 500,
            headers,
            body: {
                error: "Failed to send message. Please try again or email us directly at colm@caraomics.ai"
            }
        };
    }
};
