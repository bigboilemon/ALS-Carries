---
description: How to deploy the Next.js application to Netlify
---

# Deploying to Netlify

This guide will help you host your Anime Last Stand Carry Service website on Netlify.

## Prerequisites
- A [GitHub](https://github.com/) account.
- A [Netlify](https://www.netlify.com/) account.
- Git installed on your computer.

## Step 1: Push Code to GitHub

1.  **Initialize Git** (if not already done):
    ```powershell
    git init
    git add .
    git commit -m "Initial commit"
    ```

2.  **Create a Repository on GitHub**:
    - Go to GitHub and create a new repository (e.g., `als-carry-service`).
    - Do *not* initialize with README, .gitignore, or license (you already have them).

3.  **Push your code**:
    - Copy the commands shown by GitHub under "…or push an existing repository from the command line". They will look like this:
    ```powershell
    git remote add origin https://github.com/YOUR_USERNAME/als-carry-service.git
    git branch -M main
    git push -u origin main
    ```

## Step 2: Deploy on Netlify

1.  **Log in to Netlify**.
2.  Click **"Add new site"** > **"Import an existing project"**.
3.  Select **GitHub**.
4.  Authorize Netlify to access your GitHub repositories.
5.  Search for and select your `als-carry-service` repository.
6.  **Configure Build Settings**:
    - Netlify should automatically detect it's a Next.js project.
    - **Build command**: `npm run build`
    - **Publish directory**: `.next` (or leave default)
    - *Note: Netlify's "Next.js Runtime" usually handles this automatically.*
7.  Click **"Deploy"**.

## Step 3: Verify

- Wait for the deployment to finish (usually 1-2 minutes).
- Click the URL provided by Netlify (e.g., `https://random-name.netlify.app`) to view your live site.
