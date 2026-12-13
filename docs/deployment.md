# Build and deployment

Run from `student-platform/`:

```powershell
pnpm.cmd install --frozen-lockfile
pnpm.cmd test
pnpm.cmd build
pnpm.cmd preview
```

Verify `http://127.0.0.1:4173/`, refresh a deep lesson link and download the public CSV and notebook. The build copies approved public lab resources from the lab sources, plus images under `public/`. The relative base and hash routing allow publishing the built folder at a subpath without server rewrites.

When explicitly approved, publish only the resulting `student-platform/dist/` as a static site using your authorised host. Verify assets and deep navigation from the host's deployed subpath. Keep the private files and loopback captain presenter on a captain device. A frontend switch or obscured URL does not protect restricted files.
