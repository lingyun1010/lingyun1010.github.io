# Lingyun Zhao — AI Implementation Consulting

Source for https://lingyun1010.github.io, the consulting homepage of Lingyun Zhao (AI implementation consulting, Sydney).

## What this is

- A single static page: `index.html`. No framework, no build step, no dependencies.
- Deployed by GitHub Actions (`.github/workflows/pages.yml`) on every push to `main`. The workflow uploads the repository root as the Pages artifact.
- In **Settings → Pages**, Source must be **GitHub Actions**.

## Contact form

The enquiry form posts to [Web3Forms](https://web3forms.com). Web3Forms forwards each submission to the email address the access key was created with. There is no backend in this repo.

The WhatsApp button opens `https://wa.me/<number>`.

## Editing CONFIG

Near the bottom of `index.html` there is a block marked `EDIT THESE`:

```js
const CONFIG = {
  accessKey: "...",   // Web3Forms access key (create one at web3forms.com with the inbox you want)
  whatsapp: "61...",  // country code + number, digits only, no + or spaces
  rateLabel: "$300"   // hourly rate shown in the Pricing section
};
```

The Web3Forms access key is designed to be public (it only allows sending to the inbox it was registered with), so it is fine to commit. Do not put any other secrets in this file.

To change the key or the destination inbox, create a new key on web3forms.com and replace `accessKey`.

## Local preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
