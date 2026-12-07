# Inquiry email setup

The custom order form submits to the site's server. The server sends each inquiry through Gmail's SMTP service to the XVC inbox. The visitor sees a success message only after Gmail accepts the message; if sending fails, the form displays the direct XVC email address as a fallback.

## Required configuration

1. Turn on 2-Step Verification for the Google account `xvcleathergoods@gmail.com`.
2. Create a dedicated Google App Password for the website. Google only offers app passwords when 2-Step Verification is enabled. If the App Password option is unavailable for this account, stop here and use a Gmail OAuth setup instead.
3. In Vercel project settings, add `GMAIL_APP_PASSWORD` as a **Secret** for the Production environment. Do not paste it into chat or commit it to the repository.
4. `GMAIL_USER` and `XVC_INQUIRY_TO` are already set to `xvcleathergoods@gmail.com` in the Vercel Production environment.
5. Redeploy Production after saving the app password.
6. Submit a test inquiry and check Gmail's inbox and spam folder. The form sets the visitor's email as the reply-to address so XVC can respond directly.

The server connects to Gmail over encrypted SMTP on `smtp.gmail.com:465`. No custom sending domain is needed. Revoke the app password in Google Account security settings if it is no longer needed.
