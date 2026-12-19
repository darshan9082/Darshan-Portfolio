# DARSHAN.exe — Classified Intelligence Portfolio

A responsive static HTML/CSS/JavaScript portfolio with a dark cybersecurity-inspired visual system, updated project showcase, internship experience, hackathon recognition, and social profile links.

## Project structure
- `index.html` — page structure and content
- `css/style.css` — visual design and responsive styles
- `js/script.js` — clock, mobile navigation, cursor glow, reveal animations
- `images/darshanpfp.webp` — supplied profile picture

## Preview on Windows
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Deploy on Kali Linux with Nginx
Copy the `darshan-portfolio` folder contents to `/var/www/darshan-portfolio`.

Example:
```bash
sudo mkdir -p /var/www/darshan-portfolio
sudo cp -r ./* /var/www/darshan-portfolio/
sudo chown -R www-data:www-data /var/www/darshan-portfolio
```

Create `/etc/nginx/sites-available/darshan-portfolio`:
```nginx
server {
    listen 8080;
    listen [::]:8080;
    server_name _;
    root /var/www/darshan-portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

Enable and test:
```bash
sudo ln -s /etc/nginx/sites-available/darshan-portfolio /etc/nginx/sites-enabled/darshan-portfolio
sudo nginx -t
sudo systemctl reload nginx
```

Open `http://127.0.0.1:8080`.

The example uses port 8080 to avoid disturbing the existing default site on port 80. Once verified, you can decide whether to make it the default site.


## Publishing and source-code safety

- Never commit `.env` files, API keys, access tokens, private keys, passwords, database dumps, or personal documents.
- Keep private project repositories private until you have reviewed the files and commit history.
- A public website's HTML, CSS, and client-side JavaScript can always be inspected by visitors. Do not place secrets or privileged logic in frontend code.
- If a repository is public and you do not want to grant reuse rights, do not add an open-source license casually. Review the repository's visibility and license choice before publishing.
- The portfolio links to the public `SOC-Log-Analyzer` repository. Other team hackathon projects are presented as project summaries without linking to repositories that may belong to teammates.
