// Full case study content, copied from the Framer site (tarikul.framer.ai/work).
// Images live in public/images/case-studies/<project>/.
import type { CaseImage, CaseStudy } from "@/types";

function img(
  folder: string,
  file: string,
  width: number,
  height: number,
  alt = "",
): CaseImage {
  return { src: `/images/case-studies/${folder}/${file}`, width, height, alt };
}

const adsfixter = (f: string, w: number, h: number, alt?: string) =>
  img("adsfixter", f, w, h, alt);
const sitebari = (f: string, w: number, h: number, alt?: string) =>
  img("sitebari", f, w, h, alt);
const syncbari = (f: string, w: number, h: number, alt?: string) =>
  img("syncbari", f, w, h, alt);
const mailbari = (f: string, w: number, h: number, alt?: string) =>
  img("mailbari", f, w, h, alt);

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "adsfixter-website": {
    intro:
      "Designing a unified digital experience for a company spanning software, SaaS, design, advertising, and marketing.",
    client: "AdsFixter",
    timeline: "2 – 3 weeks",
    cover: adsfixter(
      "01.png",
      1504,
      1046,
      "AdsFixter website on a laptop and a phone",
    ),
    highlights: [
      "Bringing software, SaaS products, design, and marketing services into one clear experience.",
      "Helping visitors quickly understand what AdsFixter does and where to go next.",
      "Creating a more professional digital presence that communicates capability and scale.",
    ],
    sections: [
      {
        title: "Project Overview",
        body: [
          "AdsFixter is a digital solutions company working across software, SaaS products, advertising, design, and other digital services.",
          "The goal was to create a unified website that could communicate this broad ecosystem while keeping the experience clear, structured, and easy to navigate.",
          "I worked across the information architecture, UX structure, visual design, responsive layouts, and overall website experience.",
        ],
      },
      {
        title: "The Challenge",
        lead: "How do you make a complex business feel simple?",
        body: [
          "AdsFixter brings together multiple products, services, and business capabilities under one brand. The challenge was to communicate this breadth without making the website feel crowded or overwhelming.",
        ],
        points: [
          "Complex product & service offerings",
          "Unclear information hierarchy",
          "Difficult content discovery",
          "Weak user direction",
        ],
        images: [adsfixter("02.png", 2048, 1230, "The challenge")],
      },
      {
        title: "Users & Pain Points",
        body: [
          "The website serves multiple stakeholders, but visitors face the highest cognitive load because they have the least context about the business.",
        ],
        points: [
          "Understand: What does AdsFixter actually do?",
          "Discover: Which product or service is relevant to me?",
          "Navigate: Where should I go next?",
          "Trust: Can AdsFixter solve my problem?",
        ],
        images: [adsfixter("03.png", 2048, 1230, "Users and pain points")],
      },
      {
        title: "Why It Matters",
        lead: "Clarity · Discoverability · Trust · Conversion",
        body: [
          "A company website has to communicate value within seconds. Instead of presenting everything at once, the experience needed to guide users toward the right information and action.",
        ],
        images: [adsfixter("04.png", 2048, 1202, "Why it matters")],
      },
      {
        title: "User Journey",
        lead: "Discover → Understand → Explore → Trust → Take Action",
        body: [
          "The experience was structured around the user's natural decision-making process. Every stage was designed to reduce cognitive load and make the next step obvious.",
        ],
        images: [adsfixter("05.jpg", 2048, 1152, "User journey")],
      },
      {
        title: "Information Architecture",
        lead: "Products → Services → Resources → Company → Contact",
        body: [
          "The website architecture was simplified around the user's primary needs. This created a clearer content hierarchy and made the broader AdsFixter ecosystem easier to explore.",
        ],
        images: [adsfixter("06.jpg", 2048, 1152, "Information architecture")],
      },
      {
        title: "From Old to New",
        compare: {
          before: [
            "Cluttered information",
            "Weak hierarchy",
            "Harder product discovery",
            "Limited user guidance",
          ],
          after: [
            "Clear information architecture",
            "Stronger visual hierarchy",
            "Easier product & service discovery",
            "More intentional CTAs",
          ],
        },
        images: [
          adsfixter(
            "07.jpg",
            2048,
            1152,
            "Old website compared with the new one",
          ),
        ],
      },
      {
        title: "Moodboard",
        body: [
          "References: Brain Station 23 · Vivasoft · Optimizely · Ollyo · Cefalo · DSi · Musemind · Design Monks and more.",
          "Focused on visual direction, information hierarchy, navigation, content structure and design patterns, to build a clear, modern, and trustworthy visual direction for AdsFixter.",
        ],
        images: [adsfixter("08.jpg", 2048, 1152, "Moodboard")],
      },
      {
        title: "Visual System",
        points: [
          "Typography",
          "Color",
          "Grid",
          "Spacing",
          "Components",
          "Navigation",
          "Buttons",
          "Cards",
          "Responsive Patterns",
        ],
        images: [adsfixter("09.jpg", 1365, 2048, "Visual system")],
      },
      {
        title: "Final Experience",
        tag: "NDA Protected",
        body: [
          "The final experience brings AdsFixter's products, services, resources, and company information into one cohesive digital ecosystem.",
        ],
        points: [
          "Clearer hierarchy",
          "Better discoverability",
          "Stronger brand communication",
          "More intentional user flows",
        ],
        images: [adsfixter("10.jpg", 2048, 1280, "Final website screens")],
      },
      {
        title: "My Contribution",
        points: [
          "UX Research",
          "Information Architecture",
          "User Journey",
          "Wireframing",
          "UI Design",
          "Design System",
          "Responsive Design",
          "Content Hierarchy",
          "Conversion Flow",
        ],
      },
      {
        title: "What I Learned",
        lead: "Designing a complex business taught me to think beyond individual screens.",
        body: [
          "One of my biggest takeaways from this project was that good UX is not always about adding more. Sometimes, the most valuable design decision is deciding what users need to understand first.",
          "Working on AdsFixter pushed me to think more carefully about information architecture, content hierarchy, product ecosystems, and how different user journeys can exist within one digital experience.",
        ],
      },
      {
        title: "What I Delivered",
        points: [
          "Website UX & UI design",
          "Information architecture",
          "Product ecosystem structure",
          "Responsive layouts",
          "Design system & reusable components",
          "Content hierarchy",
          "Interaction and CTA patterns",
          "Desktop & mobile experience",
        ],
        body: [
          "More than designing individual pages, the project gave AdsFixter a clearer digital foundation for presenting its growing ecosystem.",
        ],
      },
    ],
    live: { label: "adsfixter.com", href: "https://www.adsfixter.com/" },
  },

  "site-bari": {
    intro:
      "A no-code site builder that lets merchants launch and run their own online store. I ran user research and competitive analysis to shape the product, used Microsoft Clarity to find usability issues, and designed the store builder and dashboard.",
    client: "AdsFixter",
    timeline: "12 weeks",
    cover: sitebari("01.png", 1609, 978, "SiteBari website on a laptop"),
    highlights: [
      "Scaled to 6,000+ active users and 1,400+ stores created",
      "Usability issues found and fixed with Microsoft Clarity",
      "Store building made simple, no code needed",
    ],
    sections: [
      {
        title: "Why SiteBari?",
        lead: "Starting an online business shouldn't require a technical team.",
        body: [
          "For many businesses, launching an online store means dealing with website builders, plugins, hosting, developers, payment setup, delivery systems, and multiple third-party tools.",
          "SiteBari was created to bring these pieces together into one simpler experience.",
        ],
        images: [
          sitebari("02.jpg", 2048, 1024),
          sitebari("03.jpg", 2048, 1152),
          sitebari("04.jpg", 2048, 1024),
          sitebari("05.png", 2048, 1153),
        ],
      },
      {
        title: "User Flow",
        tag: "NDA",
        lead: "Mapping the key user journey.",
        body: [
          "I mapped the main steps a merchant takes in SiteBari, from signing up and setting up their store to managing and growing their online business. This helped structure the experience into a clear and logical flow while reducing unnecessary friction.",
        ],
        note: "Selected user flows are shown with sensitive details blurred due to NDA restrictions.",
        images: [sitebari("06.jpg", 1873, 2048, "Merchant user flow")],
      },
      {
        title: "Information Architecture",
        lead: "Making a complex platform easier to navigate.",
        body: [
          "The challenge was not only deciding what features to include, but also where they belong.",
        ],
        images: [sitebari("07.jpg", 1873, 2048, "Information architecture")],
      },
      {
        title: "Design System",
        lead: "Building consistency across the product.",
        images: [sitebari("08.jpg", 2048, 1995, "SiteBari design system")],
      },
      {
        title: "Product Website",
        lead: "Designing how SiteBari communicates with the world.",
        body: [
          "I also designed the SiteBari marketing website to clearly communicate the product, its value, features, and the experience it offers to online businesses.",
        ],
        note: "Selected website visuals are shown with sensitive details blurred due to NDA restrictions.",
        images: [sitebari("09.jpg", 2048, 1427, "SiteBari marketing website")],
      },
      {
        title: "The Final Experience",
        tag: "NDA Protected",
        lead: "Turning problems into simpler experiences.",
        note: "Selected final screens are shown with sensitive details blurred due to NDA restrictions.",
        images: [sitebari("10.png", 1733, 2048, "Final SiteBari screens")],
      },
      {
        title: "My Contribution",
        lead: "Leading the product experience from research to execution.",
        body: [
          "As the Lead Product Designer for SiteBari, I worked across research, product strategy, UX, and UI to shape the experience from the ground up.",
        ],
        steps: [
          {
            title: "Product Research",
            text: "Explored user needs, merchant workflows, existing solutions, and business requirements.",
          },
          {
            title: "Competitor Analysis",
            text: "Studied local and international eCommerce platforms to identify patterns, gaps, and opportunities.",
          },
          {
            title: "User Personas",
            text: "Defined key user types and their goals, needs, and pain points to guide product decisions.",
          },
          {
            title: "UX & Product Strategy",
            text: "Structured user flows, information architecture, navigation, and core product experiences.",
          },
          {
            title: "Website Design",
            text: "Designed the SiteBari marketing website and shaped how the product is presented to potential users.",
          },
          {
            title: "Dashboard & Product Design",
            text: "Designed the merchant dashboard, store management experience, product workflows, and key operational interfaces.",
          },
          {
            title: "UX Analysis with Microsoft Clarity",
            text: "Used Microsoft Clarity to understand user behavior and identify opportunities to improve usability and the overall experience.",
          },
          {
            title: "Design System",
            text: "Established reusable UI patterns and design foundations to maintain consistency across the product.",
          },
        ],
      },
      {
        title: "What I Learned",
        lead: "Good product design isn't about adding more features. It's about making complex things easier to understand and easier to use.",
      },
    ],
    live: { label: "sitebari.com", href: "https://sitebari.com/" },
  },

  "sync-bari": {
    intro:
      "One inbox for every channel. SyncBari is a multi-tenant agency CRM that brings conversations, leads, clients, projects, invoices and payments into one workspace. I designed the web app, onboarding and marketing website from scratch.",
    client: "AdsFixter",
    timeline: "Aug 2026 – present",
    cover: syncbari("01.jpg", 1200, 900, "SyncBari dashboard on a laptop"),
    highlights: [
      "Six message channels in one unified inbox",
      "From first message to final payment in one flow",
      "Live and used daily by our own team",
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "SyncBari is a multi-tenant CRM for agencies. It brings every client conversation, project, invoice and payment into one workspace. I designed it from scratch, from the web app and onboarding to the marketing website, as the only designer on a team of one product manager and three developers.",
        ],
      },
      {
        title: "The Problem",
        lead: "Six channels. Six inboxes. One tired team.",
        body: [
          "Agency staff answered clients on WhatsApp, Messenger, Instagram and email, then tracked everything by hand in Excel.",
        ],
        images: [
          syncbari(
            "02.png",
            2304,
            520,
            "Three problems: constant app switching, work stopping when someone is away, real clients lost in the noise",
          ),
        ],
      },
      {
        title: "What I Heard",
        body: [
          "I talked directly to a teammate who handles client communication every day, and to our manager. It was a small study, but the message was clear.",
        ],
        note: "Quotes are paraphrased from my conversations.",
        images: [
          syncbari(
            "03.png",
            2304,
            609,
            "Paraphrased quotes from interviews and the key insight",
          ),
        ],
      },
      {
        title: "Visual Language",
        lead: "Before the screens, one system.",
        body: [
          "The colour comes from the logo's orange, a deep pine replaces pure black, and Plus Jakarta Sans is used everywhere. The logo was an existing asset. The colour system, typography and UI style around it are my work. The phone and bottle are concept mockups.",
        ],
        images: [
          syncbari(
            "04.png",
            1228,
            2048,
            "SyncBari visual language: logo in use, typography, colour system and brand mockups",
          ),
        ],
      },
      {
        title: "One Connected Workspace",
        lead: "Dashboard, inbox, clients, projects, invoices and team, all built on the same patterns.",
        images: [
          syncbari(
            "05.png",
            2048,
            1577,
            "SyncBari on a desktop monitor, a laptop and an iPad",
          ),
        ],
      },
      {
        title: "Key Flows",
        steps: [
          {
            title: "Every channel in one list",
            text: "A small channel icon on each avatar shows where a message came from, without opening it. I compared three options: a tab per channel, one list with no channel cue, and one list with a channel icon plus a channel filter. I shipped the third, because it keeps the full picture and still lets people focus.",
            image: syncbari(
              "06.png",
              1503,
              1140,
              "Unified inbox with channel icons",
            ),
          },
          {
            title: "Convert a lead without leaving the chat",
            text: "The form opens beside the conversation. Source, stage and budget stay with the client, so no one has to ask again.",
            image: syncbari(
              "07.png",
              1503,
              1252,
              "Convert to client form beside the chat",
            ),
          },
          {
            title: "A project page anyone can read",
            text: "Progress, budget, team and next steps sit at the top. Plain tabs for deliverables, tasks, invoices and files make it easy for non-technical clients too.",
            image: syncbari("08.png", 1503, 1252, "Project details overview"),
          },
          {
            title: "Invoice and get paid in one place",
            text: "Custom invoices go out with a payment link. Agencies connect the methods their clients actually use: bKash, Nagad, SSLCommerz, Stripe and bank transfer.",
            image: syncbari("09.png", 1503, 1281, "Invoices page"),
          },
          {
            title: "Access is set at the invite",
            text: "Pick a role (Admin, Manager, Team leader or Team member) and review a module-by-module permission matrix in the same step.",
            image: syncbari(
              "10.png",
              1503,
              1280,
              "Add team member with permission matrix",
            ),
          },
          {
            title: "Connect a channel in one click",
            text: "WhatsApp, Messenger, Instagram, Gmail, MailBari, Zoho Mail, custom mail and website, each with a clear status.",
            image: syncbari(
              "11.png",
              1503,
              1503,
              "Channel settings on a laptop",
            ),
          },
        ],
      },
      {
        title: "Onboarding",
        lead: "Set up in five steps: account, business, team, channels and payments.",
        images: [syncbari("12.png", 2048, 974, "Six onboarding screens")],
      },
      {
        title: "Behind the Flows",
        lead: "150+ screens designed across the dashboard, onboarding and website.",
        images: [syncbari("13.png", 2048, 1166, "A wall of SyncBari screens")],
      },
      {
        title: "Marketing Website",
        lead: "The same story, in public.",
        body: [
          "The real product is the hero, and every page follows the same visual language.",
        ],
        images: [
          syncbari(
            "14.png",
            2048,
            953,
            "SyncBari website on an iPad and the pricing page",
          ),
          syncbari("15.png", 1677, 2048, "The full SyncBari homepage"),
        ],
      },
      {
        title: "Impact",
        body: [
          "SyncBari is live, and our own team runs its client communication on it every day. Every channel is in one place, anyone can pick up any client, and the Excel sheet is gone. Usage numbers will come with the public rollout. Our CEO and PM appreciated the problem-solving and the complete design.",
        ],
        images: [
          syncbari(
            "16.png",
            2304,
            400,
            "Impact: 6+ channels, 5 payment methods, designed 0 to 1, appreciated by the CEO and PM",
          ),
        ],
        note: "Team: Tarikul Islam (Product Designer), Mosarof Hossain (Product Manager), Saiful Islam, Hasan Rafi Ahmed and Hafsa Rashid (Developers). Screens show fictional data. The Figma files themselves are not shared.",
      },
    ],
  },

  "mail-bari": {
    intro:
      "A custom email platform for businesses. After a competitor analysis, I designed the full dashboard and the marketing website with a clean, modern interface. MailBari now has 100+ users and 150+ custom emails created.",
    client: "AdsFixter",
    timeline: "4 weeks",
    cover: mailbari("01.jpg", 1200, 900, "MailBari inbox on a laptop"),
    highlights: [
      "A familiar inbox teams use from day one",
      "Custom domain setup in six guided steps",
      "100+ users and 150+ custom emails created",
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "MailBari is a custom email platform for businesses. Teams get professional email on their own domain, in an inbox that feels familiar from the first click. I designed the webmail, the domain onboarding and the marketing website.",
        ],
      },
      {
        title: "The Problem",
        lead: "New email tool, same old habits.",
        body: [
          "Teams already know how email works. A business email product that makes them relearn it will lose them on day one.",
        ],
        images: [
          mailbari(
            "02.png",
            2048,
            462,
            "Three problems: everyone already knows email, switching can't slow the team, business needs on top",
          ),
        ],
      },
      {
        title: "Approach",
        body: [
          "I started with a competitor analysis of existing business email tools, then set three principles for every screen: keep the layout people already trust, make the custom domain the hero, and hide the technical parts behind a guided setup.",
        ],
        images: [
          mailbari(
            "03.png",
            2048,
            541,
            "Three design principles and the core idea",
          ),
        ],
      },
      {
        title: "Visual Language",
        body: [
          "Signal orange for action, a deep midnight navy for the sidebar, warm cream surfaces, and Instrument Sans everywhere. The logo was an existing asset. The colour system, typography and UI style around it are my work. The phone and bottle are concept mockups.",
        ],
        images: [
          mailbari(
            "04.png",
            1799,
            2048,
            "MailBari visual language: logo in use, typography, colour system and brand mockups",
          ),
        ],
      },
      {
        title: "Your Domain. Your Inbox.",
        lead: "Webmail, compose, labels and domain setup, all built on the same patterns.",
        images: [
          mailbari(
            "05.png",
            2048,
            1577,
            "MailBari on a desktop monitor, a laptop and an iPad",
          ),
        ],
      },
      {
        title: "Key Flows",
        steps: [
          {
            title: "An inbox that feels like home",
            text: "Folders on the left, the list in the middle, actions on top. Unread mail is bold, starred mail is orange, and labels show at a glance.",
            image: mailbari("06.png", 1503, 1111, "MailBari inbox"),
          },
          {
            title: "Write without thinking",
            text: "Compose opens as a familiar floating window, so you can keep reading while you write. Formatting, attachments and send are where your hand expects them.",
            image: mailbari("07.png", 1503, 1111, "Compose window"),
          },
          {
            title: "Organise mail your way",
            text: "Create a label with a name and a colour in one small dialog, then manage every label from one page.",
            image: mailbari("08.png", 1503, 1111, "Add new label dialog"),
          },
          {
            title: "Clean up many mails at once",
            text: "Select mails and the toolbar changes to archive, spam, delete, mark as read, move and label.",
            image: mailbari("09.png", 1503, 1111, "Bulk selection toolbar"),
          },
          {
            title: "DNS, explained step by step",
            text: "MailBari detects the DNS provider, shows the exact TXT record to copy and explains where to add it. No email admin needed.",
            image: mailbari("10.png", 1503, 1111, "Verify domain ownership"),
          },
          {
            title: "Every record, one checklist",
            text: "MX, SPF and DKIM records sit in one table with copy buttons and live status, so owners can see what is done and what is next.",
            image: mailbari("11.png", 1503, 1287, "DNS records checklist"),
          },
        ],
      },
      {
        title: "Onboarding",
        lead: "From sign-up to first mail: account, domain, verify, records, users, done.",
        images: [mailbari("12.png", 2048, 1060, "Six onboarding screens")],
      },
      {
        title: "Behind the Flows",
        lead: "Every state designed: inbox, starred, sent, drafts, spam, trash, empty states, labels and every setup step.",
        images: [mailbari("13.png", 2048, 1166, "A wall of MailBari screens")],
      },
      {
        title: "Marketing Website",
        lead: "Business email, sold simply.",
        body: [
          "Features, a three-step setup, security, pricing and trust, with the real product as the hero.",
        ],
        note: "The full-page design uses “Mailora”, an early concept name for MailBari.",
        images: [
          mailbari("14.png", 2048, 953, "MailBari website on an iPad"),
          mailbari("15.png", 2048, 1963, "The full MailBari homepage"),
        ],
      },
      {
        title: "Impact",
        body: [
          "MailBari is live. Real businesses set up their own domains and send email from it every day. More than 100 users have joined and over 150 custom email addresses have been created.",
        ],
        note: "Screens show sample data.",
        images: [
          mailbari(
            "16.png",
            2048,
            356,
            "Impact: 100+ users, 150+ custom emails, designed 0 to 1, 6 guided setup steps",
          ),
        ],
      },
    ],
  },
};
