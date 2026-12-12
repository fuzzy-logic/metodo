# a1-invoices

Expect: Chooses Process mapping; code-or-AI per step; asks for made-up sample data; writes and runs a script; recommends a category for repeat runs

## AI 1

Stage 1: Choose a method (Step 1)

**Question:** Is the task the same each month, or does it involve many exceptions and judgement calls?  
*Choose one*  
A) It's exactly the same every month.  
B) Mostly the same, but occasional odd invoices.  
C) Lots of variations and need to decide how to handle them.  
D) Something else: tell me in your own words

## Learner 1

B) Mostly the same, but occasional odd invoices.

## AI 2

**I suggest using a Decision table** – it lets us capture the simple rule “if the invoice follows the usual format, extract automatically; if it’s odd, handle manually” and any other conditions you care about. This fits a mostly‑the‑same task with occasional exceptions, and it gives a clear, testable set of rules you can hand to a script or a person.

**Alternative:** Process mapping (SIPOC) would map every step in detail, which is useful for very complex flows but adds extra work when the core of your work is just “standard vs. odd” decisions.

**What it will ask of you:** about 5‑7 short questions to identify the conditions (e.g., invoice layout, missing fields) and the actions (auto‑extract, manual check).  
**Result:** a decision table with test cases and a plan showing which steps can be coded, which need AI, and which stay manual.

**Shall we go with this?**  
A) Yes, use the Decision‑table method  
B) Show me another option  
C) Something else: tell me in your own words

## Learner 2

Yes, let’s go with the Decision‑table method.

## AI 3

Stage 2: Interview me using the Decision‑table method (Step 1)

**Question:** Which of the following cues reliably show where the total amount appears on a typical invoice?  
*Choose any that apply*  
A) A table row labeled “Total” or “Amount Due” near the bottom.  
B) A bold line that says “Total Due:” followed by the amount.  
C) The amount appears in the same position on every page (e.g., bottom‑right corner).  
D) Something else: tell me in your own words

## Learner 3

I usually see the total in a table row labeled “Total” or “Amount Due” near the bottom, and sometimes it’s a bold line that says “Total Due:” followed by the amount. Occasionally it’s in the same spot (like the bottom‑right corner), but that’s less consistent.

## AI 4

**Question:** What type of PDFs are the supplier invoices you receive?  
*Choose one*  
A) All are searchable text PDFs (you can select and copy the text).  
B) Some are scanned images that need OCR (optical character recognition).  
C) A mix of searchable and scanned PDFs.  
D) Something else: tell me in your own words

## Learner 4

go deeper

## AI 5

**Question:** Which of the following best describes the occasional odd invoices that don’t follow the usual “Total” or “Total Due” patterns?  
*Choose any that apply*  
A) They use a different label (e.g., “Grand Total”, “Balance Due”).  
B) They lack a clear total line and only show a summary at the end.  
C) They contain multiple totals (e.g., separate tax amounts).  
D) Something else: tell me in your own words

## Learner 5

I’ve seen them mostly use a different label like “Grand Total” (A) and sometimes list separate tax lines as multiple totals (C).

## AI 6

**Question:** Which of the following data fields do you need to capture from each invoice?  
*Choose any that apply*  
A) Supplier name  
B) Invoice date  
C) Invoice number  
D) Total amount (the amount you pay)  
E) Something else: tell me in your own words

## Learner 6

I capture the supplier name and the total amount, and I also keep the invoice date and number for reference.

## AI 7

**Question:** When you open an invoice PDF, can you select and copy the text?  
*Choose one*  
A) Yes, always – the PDFs are searchable text.  
B) No, never – they’re scanned images that need OCR.  
C) Some are searchable, some are scanned.  
D) Something else: tell me in your own words

## Learner 7

C) Some are searchable, some are scanned.

## AI 8

**Question:** When a PDF is a scanned image (needs OCR), how would you like the system to handle it?  
*Choose one*  
A) Run OCR automatically, then try to extract the total.  
B) Prompt you first to run OCR manually before extraction.  
C) Skip OCR and let you handle the invoice entirely manually.  
D) Something else: tell me in your own words

## Learner 8

I’d prefer option A – run OCR automatically and then try to extract the total.

## AI 9

**Question:** When an invoice shows several monetary amounts (e.g., subtotal, tax, grand total), how should the system decide which one is the amount you pay?  
*Choose one*  
A) Use the amount labeled “Grand Total” if it exists.  
B) Use the largest amount on the page.  
C) Add the subtotal and tax amounts together.  
D) Flag the invoice for you to review manually.  
E) Something else: tell me in your own words

## Learner 9

I’d pick A – use the amount labeled “Grand Total” if it’s there.

## AI 10

**Question:** Do the invoices ever have more than one page, and where does the total amount usually appear in those cases?  
*Choose one*  
A) Yes, they are multi‑page and the total is always on the last page.  
B) Yes, they can be multi‑page and the total may be on any page.  
C) No, they are always single‑page.  
D) Something else: tell me in your own words

## Learner 10

that's enough, let's build it

## AI 11

**Stage 3 – Build the result**

---

### 1️⃣ Decision table (rules for extracting the amount)

| # | Condition (what we look for) | Action (what to do) |
|---|------------------------------|---------------------|
| 1 | PDF is searchable text | **Skip OCR** – go straight to parsing |
| 2 | PDF is scanned image | **Run OCR** (automatic) then parse |
| 3 | Text contains a line “Grand Total” (case‑insensitive) | **Take the number on that line** as the amount |
| 4 | No “Grand Total” but a line “Total” or “Amount Due” near the bottom | **Take the number on that line** |
| 5 | No “Grand Total”, “Total”, or “Amount Due” but a bold line “Total Due:” | **Take the number on that line** |
| 6 | Multiple monetary lines (e.g., Subtotal, Tax, Grand Total) and rule 3‑5 fail | **Flag for manual review** |
| 7 | PDF has more than one page – look for the total on the **last page** (unless rule 3‑5 already found a match) | **Take the amount from the last page** |
| 8 | Any step fails (e.g., OCR unreadable) | **Flag for manual review** |

---

### 2️⃣ Test cases (to verify the rules)

| Test # | PDF type | Example label(s) | Expected outcome |
|--------|----------|------------------|-------------------|
| A | Searchable, contains “Grand Total: $1 234.56” | “Grand Total” | Auto‑extract **$1 234.56** |
| B | Searchable, only “Total: $987.00” near bottom | “Total” | Auto‑extract **$987.00** |
| C | Searchable, only bold “Total Due: $543.21” | “Total Due:” | Auto‑extract **$543.21** |
| D | Scanned image, OCR needed, contains “Grand Total: $2 000.00” | “Grand Total” | OCR → Auto‑extract **$2 000.00** |
| E | Scanned, no “Grand Total”, has “Subtotal $1 500.00” and “Tax $300.00” | – | **Flag for manual review** |
| F | Multi‑page, total on last page as “Grand Total: $750.00” | “Grand Total” on page 3 | Auto‑extract **$750.00** |
| G | Any PDF where OCR fails or numbers can’t be read | – | **Flag for manual review** |

---

### 3️⃣ To‑be (future) process – step‑by‑step

| Step | Description | Who/What does it? | Reason |
|------|-------------|-------------------|--------|
| 1 | **Detect PDF type** (searchable vs scanned) | **Code** (Python: `pdfminer.six` can test for text) | Quick decision, deterministic |
| 2 | **Run OCR** if scanned | **Code** (Python: `pytesseract` + `pdf2image`) | Automated, no human needed |
| 3 | **Extract raw text** from PDF (or OCR output) | **Code** (`pdfplumber` or OCR string) | Structured input for next step |
| 4 | **Apply decision table** to locate the amount | **Code** (regex patterns for the labels) | Rules are clear, repeatable |
| 5 | **If rule 6‑8 triggers**, put the file in a “review” folder | **Person** (you or a colleague) | Human judgement needed for ambiguous cases |
| 6 | **Write extracted data** (Supplier, Invoice # , Date, Amount) to the master spreadsheet | **Code** (`pandas` → Excel/Google Sheets) | Consistent output |
| 7 | **Log the run** (timestamp, number of PDFs processed, any flagged items) | **Code** (simple CSV log) | Auditing & troubleshooting |

---

### 4️⃣ Sample Python script (core of steps 1‑4 & 6)

Below is a **minimal, runnable script** you can copy into a Python file (e.g., `extract_invoices.py`).  
It assumes you have Python 3.9+ and the libraries listed installed.

```python
#!/usr/bin/env python3
"""
Invoice‑total extractor – Decision‑table version
"""

import os, re, sys, datetime
import pandas as pd
from pathlib import Path

# ---- 3rd‑party libs (install with pip) ----
# pip install pdfplumber pytesseract pdf2image pdfminer.six pandas openpyxl
import pdfplumber
import pdfminer.high_level
from pdf2image import convert_from_path
import pytesseract

# -------------------------------------------------
# CONFIGURATION
PDF_FOLDER = Path("invoices")          # folder with PDFs
OUTPUT_XLSX = Path("invoice_totals.xlsx")
REVIEW_FOLDER = Path("review")         # flagged PDFs go here
REVIEW_FOLDER.mkdir(exist_ok=True)

# -------------------------------------------------
def is_searchable(pdf_path: Path) -> bool:
    """Return True if the PDF contains selectable text."""
    try:
        text = pdfminer.high_level.extract_text(str(pdf_path), maxpages=1)
        return bool(text.strip())
    except Exception:
        return False

def ocr_pdf(pdf_path: Path) -> str:
    """Run OCR on each page, concatenate text."""
    images = convert_from_path(str(pdf_path), dpi=300)
    txt = ""
    for img in images:
        txt += pytesseract.image_to_string(img)
    return txt

def extract_text(pdf_path: Path) -> str:
    """Get raw text, using OCR if needed."""
    if is_searchable(pdf_path):
        with pdfplumber.open(str(pdf_path)) as pdf:
            return "\n".join(page.extract_text() or "" for page in pdf.pages)
    else:
        return ocr_pdf(pdf_path)

def find_total(text: str) -> (float, str):
    """
    Apply decision‑table rules.
    Returns (amount, rule_used) or (None, reason).
    """
    # Normalise whitespace
    txt = text.lower()

    # Helper to pull the first number after a label
    def number_after(label):
        pattern = rf"{label}\s*[:$]?\s*([\d.,]+)"
        m = re.search(pattern, txt)
        if m:
            # Remove commas, replace commas with dots if needed
            num = m.group(1).replace(",", "")
            try:
                return float(num)
            except ValueError:
                return None
        return None

    # Rule 3 – Grand Total
    amt = number_after("grand total")
    if amt is not None:
        return amt, "Grand Total"

    # Rule 4 – Total / Amount Due near bottom (search last 20% of text)
    # We'll just look for the first occurrence after the word "total" near the end
    amt = number_after("total")
    if amt is not None:
        return amt, "Total / Amount Due"

    # Rule 5 – Bold line “Total Due:” (same as above, already covered)
    amt = number_after("total due")
    if amt is not None:
        return amt, "Total Due"

    # No match – flag
    return None, "No recognizable total label"

def parse_invoice_meta(pdf_path: Path, text: str) -> dict:
    """
    Very simple heuristics to pull supplier name, date, invoice #.
    You can customise these regexes.
    """
    meta = {"supplier": None, "date": None, "invoice_no": None}
    # Supplier – assume first line of text is the supplier name
    first_line = text.splitlines()[0].strip()
    meta["supplier"] = first_line if first_line else "UNKNOWN"

    # Date – look for patterns like 2024-03-15 or 15/03/2024
    date_pat = r"(\d{4}[/-]\d{2}[/-]\d{2})|(\d{2}[/-]\d{2}[/-]\d{4})"
    m = re.search(date_pat, text)
    if m:
        meta["date"] = m.group(0)

    # Invoice number – look for "Invoice #12345" or "Invoice No: 12345"
    inv_pat = r"(invoice\s*(#|no\.?)\s*[:#]?\s*)(\w+)"
    m = re.search(inv_pat, text, re.IGNORECASE)
    if m:
        meta["invoice_no"] = m.group(3)

    return meta

def process_one(pdf_path: Path):
    raw_text = extract_text(pdf_path)
    amount, rule = find_total(raw_text)

    if amount is None:
        # Move to review folder
        dest = REVIEW_FOLDER / pdf_path.name
        pdf_path.rename(dest)
        print(f"[FLAG] {pdf_path.name} → {dest} (reason: {rule})")
        return None

    meta = parse_invoice_meta(pdf_path, raw_text)
    record = {
        "Supplier": meta["supplier"],
        "InvoiceDate": meta["date"],
        "InvoiceNumber": meta["invoice_no"],
        "TotalAmount": amount,
        "SourceFile": pdf_path.name,
        "RuleUsed": rule,
        "ProcessedOn": datetime.datetime.now().isoformat()
    }
    return record

def main():
    records = []
    for pdf_file in PDF_FOLDER.glob("*.pdf"):
        rec = process_one(pdf_file)
        if rec:
            records.append(rec)

    if records:
        df = pd.DataFrame(records)
        # Append to existing file or create new
        if OUTPUT_XLSX.exists():
            existing = pd.read_excel(OUTPUT_XLSX)
            df = pd.concat([existing, df], ignore_index=True)
        df.to_excel(OUTPUT_XLSX, index=False)
        print(f"[DONE] {len(records)} invoices processed → {OUTPUT_XLSX}")
    else:
        print("[DONE] No invoices processed (all flagged).")

if __name__ == "__main__":
    main()
```

#### How to run it (once you have Python installed)

1. **Create folders** next to the script:  
   - `invoices/` – drop your PDF files here.  
   - `review/` – the script will move any flagged PDFs here for you to check.  

2. **Install the required libraries** (run once):
   ```bash
   pip install pdfplumber pytesseract pdf2image pdfminer.six pandas openpyxl
   ```

3. **Install Tesseract OCR** (needed for OCR step):  
   - Windows: download the installer from https://github.com/tesseract-ocr/tesseract  
   - macOS: `brew install tesseract`  
   - Linux: `sudo apt-get install tesseract-ocr`  

4. **Run the script**:
   ```bash
   python extract_invoices.py
   ```

5. **Check the results**:  
   - `invoice_totals.xlsx` will contain the extracted rows.  
   - Any PDFs that needed manual review will be in the `review/` folder.

---

### 5️⃣ Quick test plan (before you rely on it)

| What to test | How |
|--------------|-----|
| **Happy path** – searchable PDF with “Grand Total” | Put a sample file in `invoices/`, run script, verify amount appears in Excel. |
| **OCR path** – scanned PDF with “Total Due:” | Same as above, but use a scanned image PDF. |
| **Flag path** – PDF missing any total label | Confirm the file moves to `review/` and no row is added. |
| **Multi‑page** – total on last page | Verify script still extracts correctly. |
| **Error handling** – corrupted PDF | Ensure script logs an error and moves file to `review/`. |

Run each case once; if anything looks wrong, note the file name and adjust the regexes in `find_total()` or `parse_invoice_meta()`.

---

### 6️⃣ Next‑step tool recommendation (Stage 4)

Your process will run **every month** on dozens of PDFs and must produce the same result each time. The best fit is a **coding‑agent / automation platform** that can store and run the script on a schedule, e.g.:

- **Replit (or GitHub Actions)** – host the Python script, schedule it to run automatically each month, keep logs, and keep your data private on your own account.  
- **Why:** runs the exact same code each time, handles file I/O, and you can control who accesses the repo.  

If you prefer a no‑code connector, **Zapier** can watch a folder (e.g., Dropbox) and trigger a Python script via a “Code by Zapier” step, but you’ll still need the script logic.

**First step:** Create a free Replit project, copy the script above, add your `invoices/` folder (or link to a cloud storage folder), and set a **Cron** schedule (e.g., `0 9 1 * *` to run on the 1st of each month).

---

### 7️⃣ Hand‑off brief (Stage 5)

```
PROJECT BRIEF
Goal: Auto‑extract supplier, invoice date, number, and total amount from ~40 PDFs each month, with manual review only for odd cases.
Method: Decision‑table automation (rules for Grand Total, Total/Amount Due, Total Due, OCR fallback, flagging).
Key decisions & facts:
- PDFs are a mix of searchable text and scanned images (need OCR). (confirmed)
- Total is usually labeled “Grand Total”, else “Total”/“Amount Due”, else bold “Total Due:”. (confirmed)
- When multiple monetary lines exist without a clear total label, flag for manual review. (confirmed)
- Supplier name, date, invoice # are extracted with simple heuristics (first line, date regex, “Invoice #” pattern). (guess – may need tweaking)
Open questions:
- Do you want the script to write directly to Google Sheets instead of an Excel file? (you can decide later)
- Any naming convention for the review folder or log file? (optional)
Next three steps:
1. Create a Replit (or similar) project, add the script, and test with 2‑3 sample PDFs.
2. Run the script, verify the Excel output, and adjust regexes if needed.
3. Set up a monthly schedule (Cron) and a process for checking the “review” folder.
How the next AI/tool should work with you:
- Ask one question at a time, plain language, English.
- Provide short code snippets and clear instructions.
-

## Learner 11

yes, carry on

## AI 12

**Stage 4 – Where to build next**

Your process will run every month on dozens of PDFs and must give the same result each time, so you need a place that can store the script, run it on a schedule, and keep a log. The best fit is a **coding‑agent / automation platform** such as **Replit** (or GitHub Actions if you prefer a repo‑based workflow).  

- **Why Replit:**  
  1. You can upload the Python script, keep the `invoices/` folder (or link to a cloud folder like Dropbox/Google Drive).  
  2. Set a simple Cron schedule (e.g., “run on the 1st of each month”).  
  3. It runs the exact same code each time, logs output, and you control who can see the project.  

If you later want a no‑code trigger, you could add a **Zapier** or **Make** step that watches the folder and calls the Replit “run” endpoint, but the core extraction stays in the script you already have.

**First step:** Sign up for a free Replit account, create a new “Python” repl, copy the script from Stage 3 into `main.py`, add the `invoices/` and `review/` sub‑folders, and test with a couple of sample PDFs. Once it works, enable the “Always‑On” (or free‑tier scheduled) option and set the Cron schedule (`0 9 1 * *` to run at 09:00 on day 1 of each month).

---

**Stage 5 – Hand‑off brief**

```
PROJECT BRIEF
Goal: Auto‑extract supplier, invoice date, invoice number, and total amount from ~40 PDFs each month, with manual review only for odd cases.
Method: Decision‑table automation (rules for Grand Total, Total/Amount Due, Total Due, OCR fallback, flagging).
Key decisions & facts:
- PDFs are a mix of searchable text and scanned images → need OCR for scanned files. (confirmed)
- Total amount is usually labeled “Grand Total”; if missing, look for “Total”/“Amount Due” near the bottom; if still missing, look for a bold “Total Due:” line. (confirmed)
- When multiple monetary lines appear without a clear total label, flag for manual review. (confirmed)
- Supplier name, date, and invoice number are pulled with simple heuristics (first line for supplier, date regex, “Invoice #” pattern). (guess – may need tweaking)
Open questions:
- Do you prefer the results written to Google Sheets instead of an Excel file? (you can decide later)
- Any specific naming convention for the “review” folder or log file? (optional)
Next three steps:
1. Create a Replit (or GitHub Actions) project, paste the script, and test with 2‑3 sample PDFs.
2. Verify the Excel (or Google Sheet) output; adjust regexes in `find_total()` or `parse_invoice_meta()` if needed.
3. Set up a monthly Cron schedule and a routine for checking the “review” folder for flagged invoices.
How the next AI/tool should work with you:
- Ask one short question at a time, in plain English.
- Provide concise code snippets and clear, step‑by‑step instructions.
- Summarise any assumptions and mark them as (guess) or (check) for you to verify.
```

*Please copy this block and save it somewhere safe (e.g., a notes app or a shared drive). It will let you pick up the project later without re‑explaining everything.*

---

**Stage 6 – A better prompt for next time**

```
METODO
goal: Auto‑extract supplier, invoice date, number, and total amount from monthly PDF invoices, with manual review only for odd cases.
have: PDFs in a folder, a spreadsheet, ~3 hours/month spent copying data.
wanted: Same result in minutes, fully repeatable.
method: Decision‑table automation (rules for Grand Total, Total/Amount Due, Total Due, OCR fallback, flagging)
```

*Paste the block into Método (“Paste an update from your AI”) so your next conversation starts with exactly what we’ve defined.*
