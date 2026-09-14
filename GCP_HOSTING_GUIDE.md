# Zero-Cost GCP Hosting & Domain Verification Guide

This guide provides step-by-step instructions for hosting **The Grognard Codes** on Google Cloud Platform (GCP) with **$0.00/month ongoing cost**, custom domain mapping (`thegrognardcodes.com`), automated free TLS/SSL certificates, and verified domain ownership.

---

## Architecture Comparison & Cost Analysis

| Deployment Method | Ongoing Cost | Custom Domain | Free TLS / SSL | Maintenance | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Firebase Hosting (GCP)** *(Recommended)* | **$0.00 / mo** (Free Tier: 10GB storage, 360MB/day transfer) | Yes (Apex + `www`) | Automatic Google / Let's Encrypt TLS | Zero | **Static portfolio & domain verification** |
| **2. Cloud Run (Containerized Nginx)** | **$0.00 / mo** (Free Tier: 2M reqs, 360k GB-sec / mo) | Yes | Automatic Google-managed TLS | Minimal | If dynamic backend routes are added later |
| **3. Cloud Storage + HTTPS Load Balancer** | **~$18 - $22 / mo** (Forwarding rule minimum charge) | Yes | Automatic Google-managed TLS | High | High-traffic enterprise assets |

> [!TIP]
> **Recommendation**: Use **Firebase Hosting**. Because Firebase is a first-class GCP service sharing the same Google Cloud projects, billing accounts, and IAM roles, it is by far the most cost-effective and painless approach for low-to-moderate static web traffic. It completely avoids the \$18/month minimum load-balancer fee that standard Cloud Storage buckets incur for HTTPS custom domains.

---

## Method 1: Firebase Hosting on GCP (Recommended — $0/Month)

### Prerequisites
1. A Google Cloud account with an active project (e.g. `the-grognard-codes` or your existing GCP project ID).
2. [Node.js](https://nodejs.org) installed on your development machine.
3. Access to your DNS management console (e.g., Cloudflare, Namecheap, Google Domains / Squarespace).

### Step 1: Install the Firebase CLI
Open PowerShell and install the Firebase CLI globally:
```powershell
npm install -g firebase-tools
```

### Step 2: Log into Google Cloud / Firebase
Authenticate the CLI with your Google account:
```powershell
firebase login
```
*(This will open a browser window to grant deployment permissions to your GCP/Firebase account).*

### Step 3: Create or Link Your Firebase/GCP Project

> [!NOTE]
> If you have not created a Firebase project yet, `firebase use --add` will error with `ValidationError: No selectable choices`. You must have at least one project created first.

**Option A: Create in Firebase Console (Recommended)**
1. Open the [Firebase Console](https://console.firebase.google.com/) signed in with your Google account.
2. Click **Add project** (or **Create a project**).
3. Name your project (e.g. `the-grognard-codes-site` or select an existing GCP project).
4. Complete the creation (you can turn off Google Analytics since this is a static site).
5. Note your **Project ID** (e.g., `the-grognard-codes-site-12345`).

**Option B: Create via CLI**
```powershell
firebase projects:create the-grognard-codes-site --display-name "The Grognard Codes"
```

Once your project exists, link it to this repository:
```powershell
firebase use --add <your-project-id>
```
*(Or simply run `firebase use <your-project-id>`)*

### Step 4: Verify Local Files Before Deploying
You can run a local test server using Firebase's local emulator:
```powershell
firebase emulators:start --only hosting
```
Open `http://localhost:5000` in your browser to inspect the site.

### Step 5: Deploy to GCP
Deploy the website with one command:
```powershell
firebase deploy --only hosting
```
Upon completion, the CLI will output a live URL on `web.app` and `firebaseapp.com` (e.g., `https://the-grognard-codes.web.app`).

### Step 6: Connect Your Custom Domain (`thegrognardcodes.com`)
1. Open the [Firebase Console Hosting Section](https://console.firebase.google.com/) and select your project.
2. Under **Hosting**, click **Add custom domain**.
3. Enter `thegrognardcodes.com` (and optionally check "Redirect `thegrognardcodes.com` to `www.thegrognardcodes.com`" or vice versa depending on your preference).
4. Firebase will display the DNS records needed for ownership verification and traffic routing:
   - **Verification TXT Record**: (e.g. `_acme-challenge.thegrognardcodes.com` or Google site verification TXT record).
   - **A Records (IPv4)**: Two A records pointing to Firebase's high-availability Anycast IP addresses (typically `199.36.158.100`).
5. Log in to your domain registrar / DNS provider and create the records:
   ```text
   Type:  A
   Name:  @ (or apex)
   Value: 199.36.158.100

   Type:  A
   Name:  @ (or apex)
   Value: 199.36.158.100 (second IP if provided)

   Type:  CNAME
   Name:  www
   Value: thegrognardcodes.web.app.
   ```
6. **Automatic TLS Certificate Issuance**:
   Once DNS propagates, Firebase automatically requests and provisions a free SSL certificate from Let's Encrypt / Google Trust Services. The certificate renews automatically every 90 days with zero manual intervention required.

---

## Method 2: Google Cloud Run with Containerized Nginx ($0/Month Free Tier)

If you prefer deploying via Docker containers on Google Cloud Run:

### Step 1: Enable Cloud Run & Artifact Registry in GCP
```powershell
gcloud services enable run.googleapis.com artifactregistry.googleapis.com
```

### Step 2: Build & Deploy Directly via Cloud Build
Run the following from the repository root:
```powershell
gcloud run deploy the-grognard-codes `
  --source . `
  --platform managed `
  --region us-central1 `
  --allow-unauthenticated
```
Cloud Run will build the container using the provided `Dockerfile` and `nginx.conf`, then deploy it with autoscaling configured from `0` to `1` (scale-to-zero when idle).

### Step 3: Map Custom Domain in Cloud Run
```powershell
gcloud beta run domain-mappings create `
  --service the-grognard-codes `
  --domain thegrognardcodes.com `
  --region us-central1
```
Follow the output prompts to add the required CNAME or A/AAAA records to your DNS provider. Cloud Run automatically provisions a free Google-managed SSL certificate.

---

## Domain Ownership Verification Checklist

For validating domain ownership with external services (e.g., Google Search Console, GitHub, or API integrations):

1. **DNS TXT Record Verification**:
   - In Google Search Console, add `thegrognardcodes.com` as a Domain property.
   - Add the TXT verification record provided by Google to your DNS registrar.
2. **HTML Meta Tag Verification**:
   - If a service requires a `<meta name="...-site-verification" content="..." />` tag, add it inside the `<head>` section of `index.html` and run `firebase deploy --only hosting`.
3. **Dedicated File Verification**:
   - If a service requires placing a verification file at the root (such as `/.well-known/...` or `google[hash].html`), place the file in the repository root directory and redeploy. Firebase Hosting will serve it directly.

---

## Maintenance & Cost Summary

- **Server Maintenance**: Zero. No OS patching, no SSH keys to rotate, no database vulnerabilities.
- **SSL / TLS Renewal**: Automated.
- **Estimated Monthly Cost**: **$0.00 / month** under Google Cloud's permanent Free Tier allocations.
