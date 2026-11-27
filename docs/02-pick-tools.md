# Pick Tools for Your Team

Ollama runs the model, but most people prefer a chat-style window rather than a terminal. This section helps you choose an interface that fits a small, non-technical team.

## Your options

| Tool | Best for | Technical level | Cost |
|------|----------|-----------------|------|
| Ollama alone | Quick tests, one person | Low | Free |
| Open WebUI | A full team, shared chats, polished look | Medium | Free, self-hosted |
| Enchanted (macOS/iOS) | Mac-heavy offices, native apps | Low | Free |

### Ollama alone

Good for one person trying things out. Type `/bye` to leave. Not ideal for a whole team because there is no history or shared interface.

### Open WebUI

Open WebUI looks like a modern chat app. It connects to Ollama on your office computer, keeps chat history, and lets multiple people use the same model. It runs on the same office computer as Ollama, so nothing leaves your network.

Run it with Docker:

```bash
docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart=always ghcr.io/open-webui/open-webui:main
```

Then open `http://localhost:3000` on the host computer, or `http://<host-ip>:3000` from another office computer.

If Docker is new to you, install Docker Desktop first. Ask someone comfortable with software installation to help with this step.

### Enchanted

If your office uses Macs, Enchanted is a free native app for macOS and iOS that connects to Ollama. It feels like a regular app, no terminal needed.

## Our recommendation for small offices

Start with Ollama on one office computer. If more than one person will use AI regularly, add Open WebUI on the same computer so the team shares one interface and one model. Keep it simple: one host computer, one model, one interface.

## Safety note

Even with a local interface, treat AI output as a draft. Read everything before you send it to a client or put it in a patient record. Local AI keeps data in your office, but it does not guarantee accuracy.

---

Written by Dylan Asdale, founder of Asdale Dynamics, LLC.
Copyright (c) 2026 Asdale Dynamics, LLC.
