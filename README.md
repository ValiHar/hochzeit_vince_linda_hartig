# Linda & Vincent wedding website

The German-language invitation prototype uses the Next.js App Router, TypeScript, Tailwind CSS, and GSAP.

Use the Node.js version in `.nvmrc`, then start the development server.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The welcome, programme, and wedding party use sample content. In preview mode, the RSVP keeps the response in memory until the page is reloaded.

To preview alternate schedule content locally, set `WEDDING_PREVIEW_PROGRAMME` in `.env.local` to a JSON array of days with `day` and `events` fields, then run `WEDDING_PREVIEW=1 npm run dev`. Each event has a `time`, `title`, and `detail`. Preview data stays local to the development server.

`npm run build` type-checks the project and exports the site to `out/`.

GitHub Actions builds pull requests to `main` and deploys pushes to `main` to GitHub Pages. It reads the Pages base path during the build so the exported assets work under the repository URL.

## Save RSVPs to Google Sheets

The site uses preview mode when `RSVP_SHEETS_URL` is empty. Set it to a deployed [Google Apps Script web app](https://developers.google.com/apps-script/guides/web) to enable sending and receive a confirmation after the sheet accepts the response.

1. Create a Google spreadsheet and share it only with the people who will manage RSVPs. Open **Extensions → Apps Script** from the spreadsheet and paste [the RSVP script](scripts/google-sheets-rsvp.gs) into `Code.gs`.
2. In the Apps Script editor, select and run `configureRsvp`, then authorize spreadsheet access. This prepares the `RSVP` tab and saves the spreadsheet ID. To use a different tab, set the optional `RSVP_SHEET_NAME` script property before running `configureRsvp`.
3. Choose **Deploy → New deployment → Web app**, select **Me** for execution and **Anyone** for access, then copy the deployment URL ending in `/exec`. The web app accepts guest submissions while the spreadsheet stays private.
4. Put the URL in `.env.local` for local use and in the `RSVP_SHEETS_URL` repository variable under **Settings → Secrets and variables → Actions → Variables** for GitHub Pages. Restart the dev server or rebuild the site to apply it. The URL is included in the exported site.

```dotenv
RSVP_SHEETS_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Send a sample RSVP from a signed-out browser and confirm its rows in the spreadsheet before sharing the invitation. Each person gets one row, grouped with the other guests in the response by a common ID. Retrying an unconfirmed response from the same review uses the same ID to avoid duplicate rows.

After a confirmed submission, the site stores a receipt flag in the browser. The form shows confirmation on later visits from the same browser profile. Guest names and dietary preferences stay in Google Sheets.

If the web app receives the request but fails to save it, check **Project Settings → Script properties** for `RSVP_SPREADSHEET_ID`. Run `configureRsvp` again from the Apps Script project attached to the destination spreadsheet to verify access and prepare the response tab. Script property changes apply to the existing deployment. To apply changes to the script itself, edit the existing deployment and select a new version to keep the `/exec` URL. [Script properties](https://developers.google.com/apps-script/guides/properties) · [Updating a deployment](https://developers.google.com/apps-script/concepts/deployments#edit_a_versioned_deployment)
