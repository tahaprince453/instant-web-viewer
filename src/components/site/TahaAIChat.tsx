import { useEffect } from "react";
import "./taha-ai-chat.css";

const chatUrl = "https://smith86.app.n8n.cloud/webhook/2c8bf8f3-5e4e-4c22-b596-55afd074c83d/chat";

export function TahaAIChat() {
  useEffect(() => {
    let cancelled = false;
    let chatApp: { unmount: () => void } | undefined;

    const mountChat = async () => {
      const [, { createChat }] = await Promise.all([
        import("@n8n/chat/style.css"),
        import("@n8n/chat"),
      ]);

      if (cancelled) return;

      chatApp = createChat({
        webhookUrl: chatUrl,
        target: "#taha-ai-chat",
        mode: "window",
        chatInputKey: "chatInput",
        chatSessionKey: "sessionId",
        loadPreviousSession: true,
        showWelcomeScreen: false,
        initialMessages: [
          "Hey! 👋 I'm Taha's AI Assistant. Ask me about AI automation, my projects or services.",
        ],
        i18n: {
          en: {
            title: "Taha AI Assistant",
            subtitle: "AI automation, projects & services",
            footer: "",
            getStarted: "Start a new chat",
            inputPlaceholder: "Ask Taha AI...",
            closeButtonTooltip: "Close chat",
          },
        },
      });
    };

    void mountChat().catch((error: unknown) => {
      console.error("Taha AI Assistant could not load.", error);
    });

    return () => {
      cancelled = true;
      chatApp?.unmount();
    };
  }, []);

  return <div id="taha-ai-chat" aria-label="Taha AI Assistant" />;
}