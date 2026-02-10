# Bajaj Finserv Health (BFHL) REST API

Qualifier 1 — Chitkara University 2026 | Class of 2027

## API Endpoints

### POST `/bfhl`
Accepts a JSON body with **exactly one** of the following keys:

| Key        | Input           | Output                  |
|------------|-----------------|-------------------------|
| `fibonacci`| Integer         | Fibonacci series array  |
| `prime`    | Integer array   | Filtered prime numbers  |
| `lcm`      | Integer array   | LCM value               |
| `hcf`      | Integer array   | HCF value               |
| `AI`       | Question string | Single-word AI response |

### GET `/health`
Returns server health status.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **AI:** Groq (Llama 3.3 70B)
- **Security:** Helmet, CORS, Rate Limiting

## Local Development

```bash
# Install dependencies
npm install

# Create .env file with your keys
# GROQ_API_KEY=your_key_here
# OFFICIAL_EMAIL=your_email@chitkara.edu.in

# Start server
npm start

# Start with auto-reload
npm run dev
```

## Deployment (Vercel)

1. Push code to a **public** GitHub repository
2. Go to [vercel.com](https://vercel.com) → Log in with GitHub
3. Click **Add New → Project** → Import your repo
4. Add environment variables:
   - `GROQ_API_KEY` = your Groq API key
   - `OFFICIAL_EMAIL` = your Chitkara email
5. Click **Deploy**
6. Copy the public URL

## API Response Format

**Success:**
```json
{
  "is_success": true,
  "official_email": "your_email@chitkara.edu.in",
  "data": "..."
}
```

**Error:**
```json
{
  "is_success": false,
  "official_email": "your_email@chitkara.edu.in",
  "error": "Error description"
}
```
