# Inquiry email setup

The custom order form submits to the site's server. The server sends each inquiry through Resend to the XVC inbox. The visitor sees a success message only after Resend accepts the email request; if sending fails, the form shows the direct XVC email address as a fallback.

## Required configuration

1. Create a Resend account and an API key with email-sending access.
2. Verify a domain you control in Resend. Set the sender to an address on that verified domain, such as `XVC Leather Goods <website@your-domain.com>`. The default `xvcleathergoods.vercel.app` address is not a domain you control for email verification.
3. In Vercel project settings, add these environment variables for Production:
   - `RESEND_API_KEY`: the Resend API key. Store it as a Secret.
   - `XVC_INQUIRY_FROM`: the sender name and email on the verified domain.
   - `XVC_INQUIRY_TO`: `xvcleathergoods@gmail.com`.
4. Redeploy the Production deployment after saving the variables.
5. Submit a test inquiry and check the Gmail inbox and spam folder. Check Resend's email logs if delivery is delayed or rejected.

The API key must stay in Vercel's server-side environment variables. Do not add it to client-side code or commit it to the repository. The form sets the visitor's email as the reply-to address so XVC can respond directly.
