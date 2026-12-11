import type { QuestionnaireInput } from "@/lib/validation";

/**
 * Google Sheets is the sole data store for this app (no database).
 *
 * Server-only. Works in Node.js and Cloudflare Workers: it uses the
 * Web Crypto API (`crypto.subtle`) to sign a service-account JWT and
 * the global `fetch` to call the Google Sheets API — no SDK needed.
 */

export const SHEET_HEADERS = [
  "Reference",
  "Submitted At",
  "Full Name",
  "Email",
  "Phone",
  "Category",
  "Problem Description",
  "Duration",
  "Previous Attempts",
  "Obstacles",
  "Desired Outcome",
  "Support Format",
  "Urgency",
  "Additional Context",
  "Privacy Consent",
  "Status",
  "Internal Notes",
] as const;

export const QUESTIONNAIRE_SHEET_HEADERS = SHEET_HEADERS;

type SheetsConfig = {
  spreadsheetId: string;
  clientEmail: string;
  privateKey: string;
  sheetName: string;
};

function getConfig(): SheetsConfig | null {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.trim();
  if (!spreadsheetId || !clientEmail || !privateKey) return null;
  return {
    spreadsheetId,
    clientEmail,
    privateKey,
    sheetName: process.env.GOOGLE_SHEETS_SHEET_NAME?.trim() || "Sheet1",
  };
}

export function isGoogleSheetsConfigured(): boolean {
  return getConfig() !== null;
}

function base64UrlEncode(input: Uint8Array): string {
  let binary = "";
  for (const byte of input) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function encodeJson(value: unknown): string {
  return base64UrlEncode(new TextEncoder().encode(JSON.stringify(value)));
}

function pemToBuffer(pem: string): Uint8Array {
  const normalized = pem.replace(/\\n/g, "\n");
  const base64 = normalized
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  const binary = atob(base64);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAccessToken(config: SheetsConfig): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.token;
  }
  const nowSeconds = Math.floor(Date.now() / 1000);
  const header = encodeJson({ alg: "RS256", typ: "JWT" });
  const payload = encodeJson({
    iss: config.clientEmail,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    exp: nowSeconds + 3600,
    iat: nowSeconds,
  });
  const unsigned = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToBuffer(config.privateKey).buffer as ArrayBuffer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned));
  const assertion = `${unsigned}.${base64UrlEncode(new Uint8Array(signature))}`;
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  if (!response.ok) throw new Error(`Google token request failed (${response.status})`);
  const data = (await response.json()) as { access_token: string; expires_in?: number };
  cachedToken = { token: data.access_token, expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000 };
  return cachedToken.token;
}

function rangeUrl(config: SheetsConfig, range: string, method: "GET" | "POST" | "PUT" = "GET"): string {
  const base = `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${encodeURIComponent(range)}`;
  return base;
}

export async function appendQuestionnaireToGoogleSheet(input: {
  reference: string;
  submittedAt: Date;
  data: QuestionnaireInput;
}): Promise<{ stored: boolean; configured: boolean }> {
  const config = getConfig();
  if (!config) return { stored: false, configured: false };
  const token = await getAccessToken(config);
  const escapedSheetName = config.sheetName.replace(/'/g, "''");
  const range = `'${escapedSheetName}'!A:Q`;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;
  const d = input.data;
  const row = [
    input.reference,
    input.submittedAt.toISOString(),
    d.fullName,
    d.email,
    d.phone ?? "",
    d.category,
    d.problemDescription,
    d.duration,
    d.previousAttempts ?? "",
    d.obstacles,
    d.desiredOutcome,
    d.supportFormat,
    d.urgency,
    d.additionalContext ?? "",
    "Yes",
    "NEW",
    "",
  ];
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ values: [row] }),
  });
  if (!response.ok) throw new Error(`Google Sheets append failed (${response.status})`);
  return { stored: true, configured: true };
}

export async function appendContactToGoogleSheet(input: {
  reference: string;
  submittedAt: Date;
  data: { fullName: string; email: string; phone?: string; category: string; problemDescription: string };
}): Promise<{ stored: boolean; configured: boolean }> {
  const config = getConfig();
  if (!config) return { stored: false, configured: false };
  const token = await getAccessToken(config);
  const escapedSheetName = config.sheetName.replace(/'/g, "''");
  const range = `'${escapedSheetName}'!A:Q`;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;
  const d = input.data;
  const row = [
    input.reference,
    input.submittedAt.toISOString(),
    d.fullName,
    d.email,
    d.phone ?? "",
    d.category,
    d.problemDescription,
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "Yes",
    "NEW",
    "",
  ];
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ values: [row] }),
  });
  if (!response.ok) throw new Error(`Google Sheets append failed (${response.status})`);
  return { stored: true, configured: true };
}

export type SheetRow = {
  reference: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  problemDescription: string;
  duration: string;
  previousAttempts: string;
  obstacles: string;
  desiredOutcome: string;
  supportFormat: string;
  urgency: string;
  additionalContext: string;
  privacyConsent: string;
  status: string;
  notes: string;
  rowIndex: number; // 1-based sheet row number
};

export async function readAllSheetRows(): Promise<SheetRow[]> {
  const config = getConfig();
  if (!config) return [];
  const token = await getAccessToken(config);
  const escapedSheetName = config.sheetName.replace(/'/g, "''");
  const range = `'${escapedSheetName}'!A:Q`;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${encodeURIComponent(range)}`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok) throw new Error(`Google Sheets read failed (${response.status})`);
  const data = (await response.json()) as { values?: string[][] };
  const values = data.values ?? [];
  // skip header row if present
  const start = values.length && values[0][0] === "Reference" ? 1 : 0;
  const rows: SheetRow[] = [];
  for (let i = start; i < values.length; i++) {
    const v = values[i];
    if (!v || v.length === 0 || !v[0]) continue;
    rows.push({
      reference: v[0] ?? "",
      submittedAt: v[1] ?? "",
      fullName: v[2] ?? "",
      email: v[3] ?? "",
      phone: v[4] ?? "",
      category: v[5] ?? "",
      problemDescription: v[6] ?? "",
      duration: v[7] ?? "",
      previousAttempts: v[8] ?? "",
      obstacles: v[9] ?? "",
      desiredOutcome: v[10] ?? "",
      supportFormat: v[11] ?? "",
      urgency: v[12] ?? "",
      additionalContext: v[13] ?? "",
      privacyConsent: v[14] ?? "",
      status: v[15] ?? "NEW",
      notes: v[16] ?? "",
      rowIndex: i + 1,
    });
  }
  return rows;
}

export async function findSheetRowByReference(reference: string): Promise<SheetRow | null> {
  const rows = await readAllSheetRows();
  return rows.find((r) => r.reference === reference) ?? null;
}

export async function updateSheetRow(reference: string, status: string, note?: string): Promise<void> {
  const config = getConfig();
  if (!config) throw new Error("Google Sheets not configured");
  const row = await findSheetRowByReference(reference);
  if (!row) throw new Error("Row not found");
  const token = await getAccessToken(config);
  const escapedSheetName = config.sheetName.replace(/'/g, "''");
  // update P:Q for that row
  const range = `'${escapedSheetName}'!P${row.rowIndex}:Q${row.rowIndex}`;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${encodeURIComponent(range)}?valueInputOption=USER_ENTERED`;
  const existingNotes = row.notes;
  const newNotes = note && note.trim() ? (existingNotes ? `${existingNotes}\n${note.trim()}` : note.trim()) : existingNotes;
  const response = await fetch(url, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ values: [[status, newNotes]] }),
  });
  if (!response.ok) throw new Error(`Google Sheets update failed (${response.status})`);
}

export async function deleteSheetRow(reference: string): Promise<void> {
  const config = getConfig();
  if (!config) throw new Error("Google Sheets not configured");
  const row = await findSheetRowByReference(reference);
  if (!row) return;
  const token = await getAccessToken(config);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}:batchUpdate`;
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId: 0,
              dimension: "ROWS",
              startIndex: row.rowIndex - 1,
              endIndex: row.rowIndex,
            },
          },
        },
      ],
    }),
  });
  if (!response.ok) throw new Error(`Google Sheets delete failed (${response.status})`);
}

