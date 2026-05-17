# Portfolio Website (Astro)

A modern, fast, and responsive personal portfolio website built with [Astro](https://astro.build/).

## 🚀 Quick Start

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Start the local development server:**
   ```sh
   npm run dev
   ```
   Open `http://localhost:4321` in your browser to see the portfolio.

## 📝 How to Update Your Content (Public Use Guide)

This portfolio template is designed to be easily customizable. All the data for the website is centralized in a single file: `src/data/portfolio.ts`.

To update the portfolio with your own information, simply edit the objects in that file:

1. **Personal Information (`personalInfo`)**
   Update your name, role, email, social links, and short intro.
   ```typescript
   export const personalInfo = {
     name: "YOUR NAME",
     role: "Your Role",
     // ...
   };
   ```

2. **About Me (`aboutMe`)**
   Modify the paragraphs to tell your story. Each string in the array represents a new paragraph.

3. **Skills (`skills`)**
   Update the arrays for `backend`, `frontend`, `database`, and `tools` with your actual skills.

4. **Projects (`projects`)**
   Add or modify your projects. For each project, you can specify:
   - `title`: Project name
   - `description`: Brief description
   - `techStack`: Array of technologies used
   - `githubUrl`: Link to source code
   - `demoUrl`: Link to live demo
   - `category`: e.g., "Full Stack", "Frontend", "Mobile App"

5. **Experience & Education**
   Update the `experience` and `education` arrays with your work history and academic background.

6. **Certifications & Placing Images (`certifications`)**
   Add your certifications to the `certifications` array. For each certificate, specify the `title`, `issuer`, `date`, and `image` path:
   ```typescript
   export const certifications = [
     {
       title: "AWS Certified Cloud Practitioner",
       issuer: "Amazon Web Services",
       date: "2026",
       image: "/certificates/aws-cert.png"
     }
   ];
   ```

   **Where to place certificate images:**
   * Create a folder named `certificates` inside the `public/` directory (i.e. `public/certificates/`).
   * Put all your certificate images (like `.png`, `.jpg`, `.svg`) inside that folder.
   * Reference the image path in `portfolio.ts` using an absolute path relative to the `public/` root. For example, if your image is saved at `public/certificates/my-cert.png`, set the `image` field to `"/certificates/my-cert.png"`.

Once you save the file, the local dev server will automatically refresh and reflect your changes!

## 🌍 How to Deploy on Netlify

This project is pre-configured for seamless deployment on [Netlify](https://www.netlify.com/). The `netlify.toml` file handles the build command and publish directory automatically.

### Option 1: Deploy via GitHub (Recommended)

1. Push your updated code to a repository on GitHub.
2. Log in to [Netlify](https://app.netlify.com/).
3. Click **"Add new site"** -> **"Import an existing project"**.
4. Select **GitHub** and authorize Netlify.
5. Choose your portfolio repository.
6. The build settings will be automatically populated from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
7. Click **"Deploy site"**.

Your portfolio will be live in a few minutes! Netlify will automatically trigger a new deployment every time you push changes to your `main` branch.

### Option 2: Deploy using Netlify CLI

If you prefer using the terminal, you can deploy directly:

1. Install the Netlify CLI:
   ```sh
   npm install -g netlify-cli
   ```
2. Log in to your Netlify account:
   ```sh
   netlify login
   ```
3. Initialize the site and deploy:
   ```sh
   netlify deploy --prod
   ```

## 📂 Project Structure

```text
/
├── public/           # Static assets (images, icons, etc.)
├── src/
│   ├── components/   # Astro/UI components
│   ├── data/
│   │   └── portfolio.ts # ⬅️ EDIT THIS FILE TO UPDATE CONTENT
│   ├── layouts/      # Page layouts
│   └── pages/        # Astro pages (e.g., index.astro)
├── netlify.toml      # Netlify deployment configuration
└── package.json
```
