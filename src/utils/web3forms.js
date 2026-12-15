const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Submit form fields to Web3Forms as JSON using VITE_WEB3FORMS_KEY.
 * Logs the full response for debugging and succeeds only when result.success === true.
 */
export async function submitToWeb3Forms(fields, label = "form") {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!accessKey) {
    throw new Error("Missing VITE_WEB3FORMS_KEY in .env");
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      access_key: accessKey,
      ...fields
    })
  });

  const result = await response.json().catch(() => null);
  console.log(`Web3Forms [${label}] response:`, {
    status: response.status,
    ok: response.ok,
    result
  });

  if (!response.ok || result?.success !== true) {
    throw new Error(result?.message || `Request failed (HTTP ${response.status})`);
  }

  return result;
}
