// The page tree of the handbook: the menu, the Index, breadcrumbs and next/previous all come from here.
// Strict JSON after the '=' (the tools in tools/ read and write it). Check with: node tools/check.mjs
window.HB_SITE = {
 "categories": [
  {
   "id": "start",
   "title": "Start here",
   "summary": "What StoreEase is, where everything is written down, and how we work.",
   "pages": [
    {
     "file": "index.html",
     "title": "Overview",
     "summary": "What StoreEase is, who uses it, the code repositories and where things stand."
    },
    {
     "file": "contents.html",
     "title": "Index",
     "summary": "Every page of this documentation, by category, with what each one covers."
    },
    {
     "file": "how-we-work.html",
     "title": "Plan first",
     "summary": "How an idea becomes a plan, a build and then part of the architecture. Read before adding a page."
    }
   ]
  },
  {
   "id": "business",
   "title": "The business",
   "summary": "What we sell and to whom.",
   "pages": [
    {
     "file": "product.html",
     "title": "The product",
     "summary": "A store's life, order statuses, and the features for owners, shoppers and our team."
    },
    {
     "file": "pricing.html",
     "title": "Plans and prices",
     "summary": "Chai and Full Thali, discounts, Welcome Days, grace days and money rules, on one page."
    }
   ]
  },
  {
   "id": "setup",
   "title": "Set up StoreEase",
   "summary": "From a brand new computer to a running StoreEase, and then to production.",
   "pages": [
    {
     "file": "get-started.html",
     "title": "On a new computer",
     "summary": "The whole path at a glance: tools, code, database, settings, run, check. Pick your operating system.",
     "sub": [
      {
       "file": "setup-windows.html",
       "title": "Windows",
       "summary": "Every step on a new Windows 10 or 11 computer."
      },
      {
       "file": "setup-mac.html",
       "title": "macOS",
       "summary": "Every step on a new Mac."
      },
      {
       "file": "setup-linux.html",
       "title": "Linux",
       "summary": "Every step on a new Ubuntu or Debian computer."
      },
      {
       "file": "local.html",
       "title": "Run it day to day",
       "summary": "The three terminals, the addresses, test data, checks and common problems."
      }
     ]
    },
    {
     "file": "setup.html",
     "title": "Set up production",
     "summary": "Put StoreEase on a new AWS account: every step in order, plus test data.",
     "sub": [
      {
       "file": "deploy.html",
       "title": "Deploy and operate",
       "summary": "The Deploy workflow, the server, everyday commands, costs and lessons learned."
      }
     ]
    }
   ]
  },
  {
   "id": "architecture",
   "title": "Architecture",
   "summary": "How the system that exists today fits together.",
   "pages": [
    {
     "file": "architecture.html",
     "title": "System overview",
     "summary": "The five websites, the AWS diagram and why every app calls /api on its own address.",
     "sub": [
      {
       "file": "tech-stack.html",
       "title": "Tech stack",
       "summary": "Languages, frameworks, services and tools, repository by repository."
      },
      {
       "file": "tenancy.html",
       "title": "Keeping stores apart",
       "summary": "Row-level security, database roles, staff roles and the login hand-over."
      },
      {
       "file": "apps.html",
       "title": "The apps",
       "summary": "Frontend apps and packages, templates, brand and design rules."
      },
      {
       "file": "database.html",
       "title": "Database diagram",
       "summary": "Every table and column, grouped by area, with diagrams of how they connect."
      }
     ]
    },
    {
     "file": "plan-versioned-deploys.html",
     "title": "Versioned deploys and price versions",
     "summary": "Every release of the backend, frontend and homepage gets a version number, so going back is one click.",
     "fromPlan": "2026-12-19",
     "built": "2026-12-23",
     "sub": [
      {
       "file": "plan-deployment-steps.html",
       "title": "Deployment steps",
       "summary": "Build, deploy, go back, back up and restore for every service, step by step.",
       "fromPlan": "2026-12-23",
       "built": "2026-12-23"
      }
     ]
    },
    {
     "file": "plan-homepage-plans.html",
     "title": "Homepage plans from the admin",
     "summary": "The plans, Bun Maska and extra services on storeease.in come from what the admin saved, like the Terms and FAQs do.",
     "fromPlan": "2026-12-19",
     "built": "2026-12-23"
    }
   ]
  },
  {
   "id": "modules",
   "title": "Backend modules",
   "summary": "How each part of the platform works.",
   "pages": [
    {
     "file": "backend.html",
     "title": "Backend overview",
     "summary": "API areas, data groups, background loops, conventions, speed and tests."
    },
    {
     "file": "auth.html",
     "title": "Sign-in and accounts",
     "summary": "How owners, staff, shoppers and our team are authenticated, and how sessions work.",
     "sub": [
      {
       "file": "plan-auth-host.html",
       "title": "Sign-in pages on auth.storeease.in",
       "summary": "The login, sign-up and password pages live at auth.storeease.in.",
       "fromPlan": "2026-12-18",
       "built": "2026-12-23"
      },
      {
       "file": "plan-admin-code.html",
       "title": "The admin's second code",
       "summary": "Our team signs in with a password and six digits from a phone. Shop owners never do.",
       "fromPlan": "2026-12-28",
       "built": "2026-12-29"
      }
     ]
    },
    {
     "file": "orders.html",
     "title": "Catalog, orders and returns",
     "summary": "Products, stock, cart, checkout, payments to the shop, order statuses and returns."
    },
    {
     "file": "notifications.html",
     "title": "Email, jobs and domains",
     "summary": "The email outbox, the background loops, file storage and custom domains.",
     "sub": [
      {
       "file": "plan-shop-domains.html",
       "title": "A shop's own domain",
       "summary": "How an owner adds an address such as shop.priyasweets.com, how StoreEase proves it is theirs, and what the daily check does.",
       "fromPlan": "2026-12-13",
       "built": "2026-12-29"
      }
     ]
    },
    {
     "file": "billing.html",
     "title": "Billing",
     "summary": "How owners pay StoreEase. Overview of the billing pages.",
     "sub": [
      {
       "file": "billing-checkout.html",
       "title": "Plans and checkout",
       "summary": "What each plan includes, a price calculator, Welcome Days and the Billing screen."
      },
      {
       "file": "billing-changes.html",
       "title": "Changing and cancelling",
       "summary": "Upgrade, downgrade, choosing 50 products, cancelling and coming back."
      },
      {
       "file": "billing-payments.html",
       "title": "Renewals and grace",
       "summary": "Renewals, reminders, the grace days and the dates that follow."
      },
      {
       "file": "billing-services.html",
       "title": "Services and quotes",
       "summary": "Store setup and custom design: request, quote, pay, track."
      },
      {
       "file": "billing-credit.html",
       "title": "Coupons and credit",
       "summary": "Who can use a coupon and how the StoreEase credit balance works."
      },
      {
       "file": "billing-admin.html",
       "title": "Super admin",
       "summary": "Prices, coupons, quotes, refunds, extending days and the audit log."
      },
      {
       "file": "billing-next.html",
       "title": "GST and invoices",
       "summary": "GST for StoreEase and for shops, and the PDF invoices."
      },
      {
       "file": "plan-free-months.html",
       "title": "Free months from admin",
       "summary": "An admin gives any shop free time.",
       "fromPlan": "2026-12-13",
       "built": "2026-12-14"
      },
      {
       "file": "plan-online-payments.html",
       "title": "Online payment and auto-pay",
       "summary": "Owners pay StoreEase on the website with Razorpay; renewals charge themselves.",
       "fromPlan": "2026-11-29",
       "built": "2026-12-17"
      },
      {
       "file": "plan-autopay-amounts.html",
       "title": "What auto-pay charges",
       "summary": "The fixed amount, with coupons, credit and upgrades.",
       "fromPlan": "2026-12-13",
       "built": "2026-12-17"
      },
      {
       "file": "plan-razorpay.html",
       "title": "Razorpay integration",
       "summary": "Checkout, webhooks, settings and what was checked in test mode.",
       "fromPlan": "2026-12-13",
       "built": "2026-12-17"
      }
     ]
    },
    {
     "file": "template-platform.html",
     "title": "Template platform",
     "summary": "Frozen versions, plans and visibility, the SDK and how a shop loads a template.",
     "sub": [
      {
       "file": "template-developer.html",
       "title": "Make a template with AI",
       "summary": "The designer's guide in six steps: prompts to paste, testing, release and putting a template on sale."
      },
      {
       "file": "brand-colours.html",
       "title": "Colours and looks",
       "summary": "One brand colour, the designer's looks, Custom and saved looks, and the check that every text can be read.",
       "fromPlan": "2026-11-24",
       "built": "2026-12-29"
      },
      {
       "file": "plan-logo-colour-and-patch.html",
       "title": "The shop's logo",
       "summary": "One main colour taken from the logo, and a small patch behind a logo that would fade into the header.",
       "fromPlan": "2026-12-29",
       "built": "2026-12-29"
      }
     ]
    },
    {
     "file": "plan-legal.html",
     "title": "Legal pages and registrations",
     "summary": "Terms, privacy and FAQs edited from admin; GST and company registration details.",
     "fromPlan": "2026-12-05",
     "built": "2026-12-23"
    },
    {
     "file": "plan-support-program.html",
     "title": "Support",
     "summary": "Tickets as a chat, the paid store setup, and StoreEase staff with their roles.",
     "fromPlan": "2026-12-25",
     "built": "2026-12-29",
     "sub": [
      {
       "file": "plan-admin-access-consent.html",
       "title": "StoreEase staff in a shop",
       "summary": "How our own people get into a shop: an open ticket, the owner's yes, and a role the owner can see.",
       "fromPlan": "2026-12-23",
       "built": "2026-12-29"
      }
     ]
    }
   ]
  },
  {
   "id": "api",
   "title": "API reference",
   "summary": "Every endpoint, generated from the backend, readable even though the live server hides its own docs.",
   "pages": [
    {
     "file": "api.html",
     "title": "Using the API",
     "summary": "Addresses, signing in, errors, lists and money. Search every endpoint.",
     "sub": [
      {
       "file": "api-auth.html",
       "title": "Sign-in",
       "summary": "Login, signup, tokens and password endpoints for every kind of user."
      },
      {
       "file": "api-dashboard.html",
       "title": "Owner dashboard",
       "summary": "Store settings, catalog, orders, returns, customers, stock, staff and analytics."
      },
      {
       "file": "api-storefront.html",
       "title": "Storefront",
       "summary": "What the public shop and its shoppers call."
      },
      {
       "file": "api-billing.html",
       "title": "Billing and services",
       "summary": "The owner's side of plans, payments, invoices and services."
      },
      {
       "file": "api-admin.html",
       "title": "Platform admin",
       "summary": "Endpoints for the StoreEase team."
      },
      {
       "file": "api-templates.html",
       "title": "Templates",
       "summary": "The owner's template gallery and editor, and the release pipeline."
      }
     ]
    }
   ]
  },
  {
   "id": "plans",
   "title": "Plans",
   "summary": "Ideas being planned or built. A plan moves to Architecture only when it is built.",
   "pages": [
    {
     "file": "plans.html",
     "title": "All plans",
     "summary": "The board: every plan with its status, and ideas not yet planned.",
     "sub": [
      {
       "file": "google-login.html",
       "title": "Google login",
       "summary": "Continue with Google for owners and staff.",
       "status": "approved",
       "proposed": "2026-11-22"
      },
      {
       "file": "whatsapp-catalogue.html",
       "title": "WhatsApp catalogue",
       "summary": "Add products by sending photos on WhatsApp.",
       "status": "approved",
       "proposed": "2026-11-28"
      },
      {
       "file": "plan-custom-domains.html",
       "title": "Custom domains with HTTPS",
       "summary": "What is left for shop owners' own domains: the certificate, the AWS set-up and the plan rule.",
       "status": "approved",
       "proposed": "2026-12-13"
      },
      {
       "file": "plan-template-later.html",
       "title": "Template platform: later changes",
       "summary": "SDK 2.0 roll-out, automatic screenshots, hard delete and smaller follow-ups.",
       "status": "idea",
       "proposed": "2026-12-10"
      },
      {
       "file": "plan-phase-1.html",
       "title": "Phase 1: what is left",
       "summary": "Everything not yet built or not yet live, in one list.",
       "status": "approved",
       "proposed": "2026-12-17"
      },
      {
       "file": "plan-cost-profit.html",
       "title": "Monthly cost and profit",
       "summary": "What StoreEase costs to run on AWS each month, what it earns, and how many shops it takes to make a profit.",
       "status": "proposed",
       "proposed": "2026-12-19"
      },
      {
       "file": "plan-data-erasure.html",
       "title": "Data erasure and retention",
       "summary": "Erase a business's data for good when its owner asks, or after long inactivity, and the internal rules for how long we keep each kind of data.",
       "status": "proposed",
       "proposed": "2026-12-23"
      },
      {
       "file": "plan-tester-results-dynamodb.html",
       "title": "Tester results in DynamoDB",
       "summary": "Save each tester's results to a small online table, so the team sees progress and failures without passing files around.",
       "status": "proposed",
       "proposed": "2026-12-23"
      },
      {
       "file": "plan-cookie-consent.html",
       "title": "Cookie choices on the website",
       "summary": "A banner on storeease.in where visitors accept all, reject optional cookies, or choose, ready for when we add analytics.",
       "status": "proposed",
       "proposed": "2026-12-23"
      }
     ]
    }
   ]
  },
  {
   "id": "testing",
   "title": "Testing",
   "summary": "For the people who try StoreEase before customers do.",
   "pages": [
    {
     "file": "testing-guide.html",
     "title": "Tester guide",
     "summary": "Every scenario with steps and expected results, with a save file for progress."
    },
    {
     "file": "device-setup.html",
     "title": "Tester device setup",
     "summary": "Prepare a computer and phone for testing. No technical knowledge needed."
    }
   ]
  },
  {
   "id": "decisions",
   "title": "Open items and decisions",
   "summary": "What is still undecided, and why things are the way they are.",
   "pages": [
    {
     "file": "open-items.html",
     "title": "Open items",
     "summary": "Things someone still has to decide or do, and work put off on purpose."
    },
    {
     "file": "decisions.html",
     "title": "Decisions made",
     "summary": "Product, technical and infrastructure decisions, with their ids."
    }
   ]
  },
  {
   "id": "reference",
   "title": "Reference",
   "summary": "Look things up.",
   "pages": [
    {
     "file": "glossary.html",
     "title": "Glossary",
     "summary": "Business, technical and AWS terms in plain language."
    }
   ]
  }
 ]
};
