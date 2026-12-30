# Bharat Parmar, full stack developer

My portfolio website: who I am, the products I have built, and how they work inside.

**Live at [bparmar.vercel.app](https://bparmar.vercel.app)**

![First screen of the portfolio](docs/preview.webp)

## What is on the site

- **Home**: a 3D first screen, selected work, experience and the tools I use
- **One offer, four layers**: scroll to follow one bargain on MyAhmedabad from the screen to the API, the rules and the database
- **Case studies**: SeaNeB Jobs, MyAhmedabad, SeaNeB Central and FinWise
- **Two working demos**: bargain with a shopkeeper in four languages, and see how one login opens several products
- **Experience, About and Contact** pages, with my resume as a PDF

## Live products in the portfolio

| Product | What it is | Links |
| --- | --- | --- |
| SeaNeB Jobs | Local job portal | [Website](https://jobs.seaneb.com), [Android](https://play.google.com/store/apps/details?id=com.seaneb.jobs), [iOS](https://apps.apple.com/us/app/seaneb-jobs/id6771252744) |
| MyAhmedabad | Marketplace for local shops | [Website](https://myahmedabadshops.com), [Android](https://play.google.com/store/apps/details?id=com.myahmedabad), [iOS](https://apps.apple.com/in/app/my-ahmedabad-app/id6841885261) |

## Built with

- **Next.js 16** (App Router) and **React 19**, with every page rendered ahead of time
- **TypeScript** in strict mode
- **GSAP** with ScrollTrigger and SplitText for motion, and CSS 3D transforms for depth
- Plain CSS, with **Geist** and Geist Mono as the typefaces

The site works on phones, tablets and large screens. It respects the "reduce motion" setting, and the content can be read without JavaScript.

## Run it on your computer

You need Node.js 20.9 or newer.

```sh
git clone https://github.com/Parmarbharatp/bharat-dev.git
cd bharat-dev
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads on changes |
| `npm run build` | Makes the production build |
| `npm start` | Runs the production build |
| `npm run lint` | Checks the code style |
| `npm run typecheck` | Checks the types |

Two settings are optional, and belong where the site is deployed:

- `NEXT_PUBLIC_SITE_URL`: the public address. Link previews and the sitemap use it.
- `GOOGLE_SITE_VERIFICATION`: the code from Google Search Console.

## Where things are

```text
app/           Pages, styles and fonts
components/    3D scene, layers, project cards, demos and motion.tsx (all animation)
content/       Text and data: profile.ts, projects.ts, logos.ts
lib/           Rules of the bargaining demo
public/        Images and the resume
```

## Contact

- Email: [bharatparmar.work@gmail.com](mailto:bharatparmar.work@gmail.com)
- LinkedIn: [bharatparmar05](https://www.linkedin.com/in/bharatparmar05)
- GitHub: [Parmarbharatp](https://github.com/Parmarbharatp)

## Credits

Geist is used under the SIL Open Font License (`app/fonts/GEIST-LICENSE.txt`). Logo shapes come from [Simple Icons](https://simpleicons.org). Product names and logos belong to their owners.
