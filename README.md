# KrishiMitra – APMC price lookup update

This package keeps the existing HTML/CSS/JS app and adds the missing Netlify `prices` function.

## Important setup

1. Deploy this folder to Netlify (or connect it to your Git repository).
2. In Netlify: **Site configuration → Environment variables**, add:
   - `DATA_GOV_KEY` = your own API key from data.gov.in
3. Trigger a new deployment after setting the environment variable.
4. Test with Karnataka → Davanagere → Arecanut and compare the returned date and prices with the official AGMARKNET portal.

## Notes

- The browser-side hardcoded API key has been removed. If the previous key was real, revoke/rotate it because it was exposed in client-side JavaScript.
- The function searches up to 14 calendar days to account for Sundays and market holidays.
- If no matching record exists for the selected district, it searches the state and returns those records. The UI should be checked to ensure the fallback is clearly labelled.
- APMCs do not all report every crop every day. A missing record does not prove that trading did not occur.
- This code has not been deployed against your Netlify site or verified against a live data.gov.in response. Validate the API key, data availability, commodity naming and district filters after deployment.
- The existing `schemes` function is not included in the uploaded files; the app currently hides announcement errors, so this does not block market-price lookup.
