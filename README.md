<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1A1A1A,50:3B2F0B,100:D4AF37&height=230&section=header&text=Gangche%20Gold&fontSize=58&fontColor=ffffff&fontAlignY=38&desc=From%20the%20Mountains%20of%20Gilgit%20Baltistan&descSize=20&descAlignY=60&animation=fadeIn" alt="Gangche Gold" width="100%" />

Premium e-commerce website for **Gangche Gold**, From the Mountains of Gilgit Baltistan.

Sirf do products: **Himalayan Shilajit** aur **Tumburuk Herbal Sip**.

[![Order on WhatsApp](https://img.shields.io/badge/Order%20on-WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/923405169129)
![COD](https://img.shields.io/badge/Checkout-Cash%20on%20Delivery-D4AF37?style=for-the-badge)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=flat-square&logo=postgresql&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

<br>

[Tech Stack](#tech-stack) &nbsp;|&nbsp; [Prices](#prices-official) &nbsp;|&nbsp; [Local Run](#local-run) &nbsp;|&nbsp; [Deploy](#deploy-github--netlify) &nbsp;|&nbsp; [Domain](#domain-connect-karna-baad-mein) &nbsp;|&nbsp; [Phase 2](#phase-2-supabase) &nbsp;|&nbsp; [Notes](#important-notes) &nbsp;|&nbsp; [Author](#author)

</div>

<br>

<table width="100%">
  <tr>
    <td align="center" width="50%"><h2>Himalayan Shilajit</h2>10g to 50g</td>
    <td align="center" width="50%"><h2>Tumburuk Herbal Sip</h2>10g to 50g</td>
  </tr>
</table>

---

## Tech Stack

<table width="100%">
  <tr>
    <td width="30%"><b>Framework</b></td>
    <td>Next.js App Router + TypeScript</td>
  </tr>
  <tr>
    <td><b>Styling</b></td>
    <td>Tailwind CSS</td>
  </tr>
  <tr>
    <td><b>Shopping</b></td>
    <td>Cart (localStorage), COD checkout, WhatsApp order confirmation</td>
  </tr>
  <tr>
    <td><b>Admin</b></td>
    <td>Admin dashboard (<code>/admin</code>)</td>
  </tr>
  <tr>
    <td><b>Database</b></td>
    <td>Supabase / PostgreSQL schema tayyar (<code>supabase/schema.sql</code>) Phase 2 ke liye</td>
  </tr>
  <tr>
    <td><b>Deployment</b></td>
    <td>Netlify deployment (<code>netlify.toml</code>)</td>
  </tr>
</table>

---

## Prices (official)

<table width="100%">
  <tr>
    <th align="left">Product</th>
    <th align="right">10g</th>
    <th align="right">20g</th>
    <th align="right">30g</th>
    <th align="right">40g</th>
    <th align="right">50g</th>
  </tr>
  <tr>
    <td><b>Himalayan Shilajit</b></td>
    <td align="right">Rs 1,300</td>
    <td align="right">Rs 2,500</td>
    <td align="right">Rs 3,500</td>
    <td align="right">Rs 4,200</td>
    <td align="right">Rs 4,999</td>
  </tr>
  <tr>
    <td><b>Tumburuk Herbal Sip</b></td>
    <td align="right">Rs 1,200</td>
    <td align="right">Rs 2,400</td>
    <td align="right">Rs 3,300</td>
    <td align="right">Rs 4,200</td>
    <td align="right">Rs 4,999</td>
  </tr>
</table>

> [!TIP]
> Price change karna ho to `lib/products.ts` mein change karein, poori website update ho jayegi.

---

## Local Run

```bash
npm install
npm run dev
```

---

## Deploy (GitHub + Netlify)

1. GitHub par naya repository banayein: `Gangche-Gold`
2. Is project ki saari files upload karein (`node_modules` aur `.next` upload nahi karne, `.gitignore` mein hain)
3. Netlify mein **Add new site > Import an existing project > GitHub** se repo select karein
4. Build command `npm run build`, publish directory `.next` (netlify.toml mein pehle se hai)
5. Netlify **Site settings > Environment variables** mein add karein:
   - `NEXT_PUBLIC_SITE_URL` = aap ki site ka URL (domain ke baad domain)
   - `NEXT_PUBLIC_ADMIN_PASSCODE` = apna mazboot passcode (default `gangche-admin` lazmi change karein)
6. Deploy karein, site live ho jayegi

---

## Domain Connect Karna (baad mein)

1. Domain buy karein (sirf domain, hosting nahi chahiye)
2. Netlify mein **Domain management > Add a domain** mein domain likhein
3. Domain registrar (Hostinger waghera) ke DNS mein Netlify ki di hui values lagayein
4. `NEXT_PUBLIC_SITE_URL` ko naye domain par update karke dobara deploy karein
5. SSL certificate Netlify khud free laga dega

---

## Phase 2: Supabase

1. supabase.com par project banayein
2. SQL Editor mein `supabase/schema.sql` run karein
3. Netlify env mein `NEXT_PUBLIC_SUPABASE_URL` aur `NEXT_PUBLIC_SUPABASE_ANON_KEY` add karein
4. Phir orders/prices database se connect kiye jayenge

---

## Important Notes

<table width="100%">
  <tr>
    <td width="5%" align="center">1</td>
    <td>Delivery charges abhi confirm nahi, is liye checkout par "WhatsApp par confirm" likha aata hai. Admin panel se shipping fee set ki ja sakti hai.</td>
  </tr>
  <tr>
    <td align="center">2</td>
    <td>Online payment gateway abhi connect nahi, checkout par woh option disabled hai taake koi fake payment na ho. COD fully working hai.</td>
  </tr>
  <tr>
    <td align="center">3</td>
    <td>Koi fake review, discount ya medical claim website par nahi hai.</td>
  </tr>
  <tr>
    <td align="center">4</td>
    <td>WhatsApp number <code>lib/config.ts</code> mein hai: 0340 5169129</td>
  </tr>
</table>

---

## Author

<div align="center">

**Mubarak Sharif**

Data Analyst

[LinkedIn](https://www.linkedin.com/in/mubarak-sharif) &nbsp;|&nbsp; [GitHub](https://github.com/Mubarak-Sharif) &nbsp;|&nbsp; [Portfolio](https://mubarak-sharif.github.io/)

</div>
