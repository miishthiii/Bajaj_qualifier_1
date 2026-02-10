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
- **AI:** Google Gemini (gemini-2.0-flash)
- **Security:** Helmet, CORS, Rate Limiting

## Local Development

```bash
# Install dependencies
npm install

# Create .env file with your keys
# GEMINI_API_KEY=your_key_here
# OFFICIAL_EMAIL=your_email@chitkara.edu.in

# Start server
npm start

# Start with auto-reload
npm run dev
```

## Deployment (Render)

1. Push code to a **public** GitHub repository
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables: `GEMINI_API_KEY`, `OFFICIAL_EMAIL`
6. Deploy and copy the public URL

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
