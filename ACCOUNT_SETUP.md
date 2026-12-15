# Account setup

The account page uses Supabase Auth for email and password accounts and Google sign-in. The Site’s private access policy still controls who can open the hosted site.

1. In your Supabase project, enable email sign-ups and email confirmation. Set the minimum password length to 12 characters to match the project form.
2. In Supabase Authentication URL Configuration, set the Site URL to your deployment origin and allow the exact `/account/` redirect URL for each environment. The current hosted redirect is `https://galaxy-s27-launch-concept.memorablegrouse32.chatgpt.site/account/`. A default local development redirect is `http://localhost:3000/account/`.
3. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` to the project URL and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to its publishable key. The build includes these values in the browser bundle. Keep server keys and provider secrets in their respective provider dashboards.
4. For Google, create a Web application OAuth client, register the callback URL shown by Supabase in Google Cloud, and configure the Google client in Supabase. Set `NEXT_PUBLIC_CONCEPT_GOOGLE_SIGN_IN=true` once the provider is enabled. Follow the [Supabase Google setup guide](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).
5. Run `npm run dev` to test sign-up, confirmation, sign-in, and sign-out. For Sites, rebuild with `npm run build` and publish the updated static export.

The Google and email confirmation flows use PKCE. Complete the redirect in the same browser that started the flow. Accounts identify visitors within the concept site. Design Studio configurations remain browser-local.
