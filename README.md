# studybuddy_pharmtech
A tool to help future Pharmacy Technicians study for the PTCB exam.

### Public URLs

Set `SITE_URL` to the confirmed production HTTPS origin on production and preview builds.
For search metadata, Vercel builds default to the repository homepage `https://study-buddy-pharmtech.vercel.app`. Local builds default to `http://localhost:3000`. Changing domains requires updating `SITE_URL` and rebuilding. The fallback does not configure account callbacks.
Run `SEO_TEST_URL=http://localhost:3000 node --test tests/metadata.test.mjs` against a running production build.
