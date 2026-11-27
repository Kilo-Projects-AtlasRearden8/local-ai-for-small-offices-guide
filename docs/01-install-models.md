# Install Local Models

This section walks you through installing an AI model that runs entirely on an office computer. We use Ollama, a free, open-source tool that downloads and runs models locally. Everything below works offline after the initial download.

## Step 1: Check the computer

Pick one office computer to be the AI host. It does not need to be a server rack. A desktop or laptop with at least 8 GB of RAM works for small models; 16 GB or more is more comfortable.

You will also need about 10 to 20 GB of free disk space for the model files.

## Step 2: Install Ollama

On Windows or macOS, download Ollama from ollama.com and run the installer. On Linux, run this copy-paste command in a terminal:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

After installation, start Ollama. On Windows and macOS it runs as a small icon in the menu bar. On Linux, start it with:

```bash
ollama serve
```

Leave it running in the background. You only need to set this up once.

## Step 3: Download a model

For a small office, start with a compact, capable model such as Llama 3.2. Download and run it with:

```bash
ollama run llama3.2
```

The first time you run this, Ollama downloads the model file (about 2 GB). After that, the model lives on your computer and works without internet.

To test it, type a question at the prompt, such as:

```
Draft a friendly appointment reminder for a dental patient.
```

Type `/bye` to exit.

Other models you can try later:

```bash
ollama run llama3.2:3b
ollama run phi3
```

Smaller models (such as the 3B variants) run faster on modest computers. Larger models are more capable but need more RAM.

## Step 4: Use it from your desk

Once Ollama is running, any computer on your office network can reach it. From another computer, open a browser and go to:

```
http://<host-computer-name-or-ip>:11434
```

If you do not know the host computer's name, run this on the host:

```bash
hostname
```

Ollama itself is a background service. Most teams prefer a friendlier face for daily use, which is covered in the next section, Pick Tools.

## Offline checklist

- [ ] Ollama installed on the office host computer
- [ ] `ollama serve` running in the background
- [ ] At least one model downloaded (`ollama list` shows it)
- [ ] Model responds to a test question
- [ ] Team knows the host computer's address on the network

---

Written by Dylan Asdale, founder of Asdale Dynamics, LLC.
Copyright (c) 2026 Asdale Dynamics, LLC.
