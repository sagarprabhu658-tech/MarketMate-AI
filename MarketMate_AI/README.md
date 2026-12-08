# MarketMate AI

A responsive Flask and SQLite marketing assistant for small businesses. The app includes account registration, an owner-scoped business profile, sales entry and CSV import, analytics, AI-assisted drafts, offer review, customer insights, and a marketing chat assistant.

## Run locally (Windows PowerShell)

1. Install Python 3.10 or newer.
2. From the project folder, create and activate a virtual environment:

   ```powershell
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

3. Install dependencies:

   ```powershell
   python -m pip install -r requirements.txt
   ```

4. Create your local environment file and edit it:

   ```powershell
   Copy-Item .env.example .env
   notepad .env
   ```

   Set `SECRET_KEY` to a long, random value. To enable Gemini, set `GEMINI_API_KEY` to your own key. The key stays on the server and is never sent to browser code. If it is blank, AI tools return clearly labelled demo drafts. A configured but unavailable Gemini service displays an error instead of pretending the draft was generated.

5. Start the development server:

   ```powershell
   python app.py
   ```

6. Open <http://127.0.0.1:5000>, create an account, and add your business profile. SQLite creates its database at `instance/marketmate.sqlite3` on first run.

## Sales data

You can add products and sales in Sales analytics or upload `data/sample_sales.csv`. The required CSV headers are `product_name`, `quantity`, and `unit_price`. Optional headers are `product_category`, `order_ref`, `sale_date` (ISO date, `YYYY-MM-DD`), and `customer_email`. Rows sharing an `order_ref` are grouped for average order value; without references, the app leaves that metric unavailable rather than treating each line item as an order. The import validates the file and all rows before saving; the import is rolled back if a row is invalid. Sample rows are examples only—import them only into a demo account.

## Security and deployment notes

- Passwords are stored as Werkzeug password hashes; sessions use HTTP-only, same-site cookies and state-changing requests require CSRF tokens.
- Business records are scoped to the logged-in user. Uploaded CSV files are parsed in memory and are not saved to disk.
- Keep `.env` private. Use a persistent random `SECRET_KEY`, HTTPS, and `COOKIE_SECURE=true` behind HTTPS in production. Do not enable Flask debug mode in production.
- The UI loads Google Fonts and Chart.js from their public CDNs; an internet connection is needed for those assets.

## Manual smoke test

1. Register, log out, and log back in.
2. Save a business profile and confirm it remains after refresh.
3. Add a product and sale; check revenue, product chart, and customer insights.
4. Upload the sample CSV and check category performance. Try an invalid file to confirm the import reports an error without partial rows.
5. Generate content, strategy, offer ideas, and a chat response. Confirm each result is labelled demo mode when no Gemini key is configured.
6. Mark a campaign reviewed and verify that the UI says no discount was applied.
7. Create a second account and confirm it cannot see the first account's products, sales, campaigns, or chat history.
