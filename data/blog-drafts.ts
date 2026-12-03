import type { Article } from "@/types/blog";

export const articleDrafts: readonly Article[] = [
  {
    "id": "how-telemedicine-can-improve-healthcare-accessibility-in-nepal",
    "slug": "how-telemedicine-can-improve-healthcare-accessibility-in-nepal",
    "title": "How Telemedicine Can Improve Healthcare Accessibility in Nepal",
    "categorySlug": "telemedicine",
    "tags": [
      "Consultation design"
    ],
    "excerpt": "Design a remote visit around connectivity, privacy and the route to in-person care.",
    "content": [
      {
        "id": "section-1",
        "heading": "Start before the call",
        "paragraphs": [
          "Imagine a patient who can reach a local clinic but would need another journey for a follow-up. A coordinator could confirm whether a remote appointment is appropriate, explain the visit and ask whether the patient has a private place to speak. That decision belongs with the care team."
        ]
      },
      {
        "id": "section-2",
        "heading": "Plan for an interrupted connection",
        "paragraphs": [
          "Agree on a fallback before the consultation starts. If video fails, the clinician needs a way to decide whether another channel is appropriate or an in-person assessment is needed. The booking interface should explain the next step in language the patient understands."
        ]
      },
      {
        "id": "section-3",
        "heading": "Evaluate the whole journey",
        "paragraphs": [
          "For a proposed pilot in Nepal, ask patients and clinic staff where the process breaks down. Record whether appointments could be scheduled, completed or redirected, and why. A successful video connection alone says little about access to follow-up care."
        ]
      }
    ],
    "references": [
      {
        "title": "WHO telemedicine implementation guide",
        "url": "https://www.who.int/publications/i/item/9789240059184"
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "choosing-between-next-js-and-react-for-business-applications",
    "slug": "choosing-between-next-js-and-react-for-business-applications",
    "title": "Choosing Between Next.js and React for Business Applications",
    "categorySlug": "web-development",
    "tags": [
      "React"
    ],
    "excerpt": "Choose the rendering and deployment model around the journeys your users need.",
    "content": [
      {
        "id": "section-1",
        "heading": "Frame the choice",
        "paragraphs": [
          "Next.js uses React. A useful comparison is between a React application assembled with a client-side toolchain and a framework that supplies routing and rendering conventions. Start by separating public pages from authenticated workspaces."
        ]
      },
      {
        "id": "section-2",
        "heading": "Follow two requests",
        "paragraphs": [
          "A public catalog needs a stable address and descriptive HTML for each item. A staff dashboard also needs authenticated, current records. Write down when each view gets its data, who can cache it and what happens after a user changes a record."
        ]
      },
      {
        "id": "section-3",
        "heading": "Prove the deployment",
        "paragraphs": [
          "Build a representative page and a protected workflow on the intended host. Check direct navigation, refresh, loading and error states. A static export still needs a separate service for authenticated writes."
        ]
      }
    ],
    "references": [
      {
        "title": "React documentation on starting an app",
        "url": "https://react.dev/learn/creating-a-react-app"
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "building-maintainable-enterprise-applications-with-laravel",
    "slug": "building-maintainable-enterprise-applications-with-laravel",
    "title": "Building Maintainable Enterprise Applications with Laravel",
    "categorySlug": "software-development",
    "tags": [
      "Laravel"
    ],
    "excerpt": "Keep business decisions understandable as a Laravel application grows.",
    "content": [
      {
        "id": "section-1",
        "heading": "Name the business operation",
        "paragraphs": [
          "A purchase approval is more than a status update. It has an authorized reviewer, an eligible prior state and a decision that needs a record. Express that operation once so an HTTP controller and an import job follow the same rules."
        ]
      },
      {
        "id": "section-2",
        "heading": "Protect the transaction",
        "paragraphs": [
          "Keep related writes within a transaction. Plan when external effects, such as sending a message, become eligible to run. A notification should never tell a supplier an order is approved if the underlying change was rolled back."
        ]
      },
      {
        "id": "section-3",
        "heading": "Leave evidence for the next developer",
        "paragraphs": [
          "Test approval, rejection, repeated requests and unauthorized users. Document the reason for each boundary near the module that owns it. A small set of meaningful scenarios can make a later refactor easier to review."
        ]
      }
    ],
    "references": [
      {
        "title": "Laravel documentation",
        "url": "https://laravel.com/docs"
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "understanding-multi-tenant-saas-architecture",
    "slug": "understanding-multi-tenant-saas-architecture",
    "title": "Understanding Multi-Tenant SaaS Architecture",
    "categorySlug": "saas-development",
    "tags": [
      "Tenancy"
    ],
    "excerpt": "Trace organization boundaries through requests, background work and recovery.",
    "content": [
      {
        "id": "section-1",
        "heading": "Identify the tenant first",
        "paragraphs": [
          "A person can belong to more than one organization. Resolve the active membership before loading business records. Include the selected organization in authorization decisions rather than trusting a company identifier sent by a browser."
        ]
      },
      {
        "id": "section-2",
        "heading": "Follow the data beyond the request",
        "paragraphs": [
          "A report moves through queues, caches and download storage. Carry tenant context into the job, its cache key and the eventual download permission. Test with two organizations that use identical local record numbers."
        ]
      },
      {
        "id": "section-3",
        "heading": "Compare recovery needs",
        "paragraphs": [
          "Shared tables, separate schemas and separate databases have different operational costs. Ask how one organization could export, restore or delete its records. Rehearse that operation before choosing an isolation strategy."
        ]
      }
    ],
    "references": [
      {
        "title": "Microsoft multitenant architecture guidance",
        "url": "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview"
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "how-fleet-management-erp-supports-rider-and-driver-operations",
    "slug": "how-fleet-management-erp-supports-rider-and-driver-operations",
    "title": "How Fleet Management ERP Supports Rider and Driver Operations",
    "categorySlug": "enterprise-erp",
    "tags": [
      "Fleet operations"
    ],
    "excerpt": "Connect assignment, earnings and settlement without losing the record of a working day.",
    "content": [
      {
        "id": "section-1",
        "heading": "Start with the assignment",
        "paragraphs": [
          "A proposed fleet register could link a driver, vehicle, branch and effective period. Keeping that history matters when a vehicle changes hands during a shift. A current assignment alone cannot explain who was responsible earlier."
        ]
      },
      {
        "id": "section-2",
        "heading": "Separate cash from earnings",
        "paragraphs": [
          "An amount earned, an amount collected and an amount deposited describe different events. Store them separately with their references. Reconcile differences before generating a settlement statement that the rider and accountant can review."
        ]
      },
      {
        "id": "section-3",
        "heading": "Make adjustments traceable",
        "paragraphs": [
          "Use effective dates for compensation rules and record reasons for corrections. A late expense should create a reviewable adjustment. Test a partial working month and a reversed deposit alongside an ordinary settlement."
        ]
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "essential-features-of-modern-school-management-software",
    "slug": "essential-features-of-modern-school-management-software",
    "title": "Essential Features of Modern School Management Software",
    "categorySlug": "software-development",
    "tags": [
      "Education"
    ],
    "excerpt": "Design school administration around the academic year and the people allowed to see each record.",
    "content": [
      {
        "id": "section-1",
        "heading": "Model the school year",
        "paragraphs": [
          "Admission, placement and promotion are different events. Keep the student identifier stable while class and section memberships change over time. Otherwise an old attendance report can accidentally adopt the student’s current class."
        ]
      },
      {
        "id": "section-2",
        "heading": "Separate recording from release",
        "paragraphs": [
          "A teacher may enter a mark before a reviewer approves publication. Give draft and released results distinct states. A guardian account should see only the released information that its relationship to the student permits."
        ]
      },
      {
        "id": "section-3",
        "heading": "Choose a pilot with clear boundaries",
        "paragraphs": [
          "Try attendance for one class before connecting fees or examinations. Ask the office how it corrects a late arrival, transfers a student and closes a term. Those exceptions reveal requirements that a feature checklist can miss."
        ]
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "docker-fundamentals-for-software-development-teams",
    "slug": "docker-fundamentals-for-software-development-teams",
    "title": "Docker Fundamentals for Software Development Teams",
    "categorySlug": "cloud-and-devops",
    "tags": [
      "Containers"
    ],
    "excerpt": "Distinguish the build artifact, running process and data that must survive replacement.",
    "content": [
      {
        "id": "section-1",
        "heading": "Build once, inspect the result",
        "paragraphs": [
          "A Dockerfile describes how to produce an image. The image should include the application and the runtime files it needs. Keep credentials and local development output outside the build context."
        ]
      },
      {
        "id": "section-2",
        "heading": "Run a replaceable process",
        "paragraphs": [
          "A container is a running instance of an image. Decide which files belong to the image and which need persistent storage. Test a replacement with a clean container before relying on a local directory created during development."
        ]
      },
      {
        "id": "section-3",
        "heading": "Rehearse release and recovery",
        "paragraphs": [
          "Identify the image revision, configuration owner and health check. Reverting an image does not automatically revert a database change. A rollback rehearsal should check both application compatibility and the integrity of persistent data."
        ]
      }
    ],
    "references": [
      {
        "title": "Docker container fundamentals",
        "url": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/"
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "designing-secure-and-maintainable-rest-apis",
    "slug": "designing-secure-and-maintainable-rest-apis",
    "title": "Designing Secure and Maintainable REST APIs",
    "categorySlug": "cybersecurity",
    "tags": [
      "API design"
    ],
    "excerpt": "Design resource access, errors and repeated requests as part of the public contract.",
    "content": [
      {
        "id": "section-1",
        "heading": "Specify who may act",
        "paragraphs": [
          "For an order endpoint, document which callers can view, approve or cancel each order. Apply that check to the individual resource. Possession of a valid session alone does not establish permission to change every order."
        ]
      },
      {
        "id": "section-2",
        "heading": "Define failure behavior",
        "paragraphs": [
          "Separate invalid input, missing permission and conflicts with the current state. Document stable error identifiers and avoid placing private records or infrastructure details in responses. Clients need a predictable way to recover."
        ]
      },
      {
        "id": "section-3",
        "heading": "Plan for retries and change",
        "paragraphs": [
          "A client may repeat a request after losing its connection. Define how the service recognizes an already accepted operation. Maintain examples of allowed and denied requests as contract tests when changing a version."
        ]
      }
    ],
    "references": [
      {
        "title": "OWASP API Security Project",
        "url": "https://owasp.org/API-Security/"
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "digital-transformation-for-small-and-medium-businesses-in-nepal",
    "slug": "digital-transformation-for-small-and-medium-businesses-in-nepal",
    "title": "Digital Transformation for Small and Medium Businesses in Nepal",
    "categorySlug": "digital-transformation",
    "tags": [
      "Process design"
    ],
    "excerpt": "Start a digitization project with a single handoff that a business owner can observe.",
    "content": [
      {
        "id": "section-1",
        "heading": "Map one ordinary order",
        "paragraphs": [
          "For a business in Nepal considering a first system, choose a workflow such as taking a phone order and reserving stock. Ask who writes it down, who confirms availability and who notices when the customer changes the order."
        ]
      },
      {
        "id": "section-2",
        "heading": "Design for actual working conditions",
        "paragraphs": [
          "Check language, device sharing, connectivity and payment reconciliation with the people doing the work. If a branch can be offline, agree which tasks can wait and how duplicate entries will be detected when it reconnects."
        ]
      },
      {
        "id": "section-3",
        "heading": "Measure a useful outcome",
        "paragraphs": [
          "Before a pilot, agree on a measure such as the time spent reconciling unmatched orders. Review exceptions with the owner afterward. Add another branch or process only once staff can maintain accurate records in the first one."
        ]
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "building-better-user-experiences-through-ui-ux-design",
    "slug": "building-better-user-experiences-through-ui-ux-design",
    "title": "Building Better User Experiences Through UI/UX Design",
    "categorySlug": "ui-ux-design",
    "tags": [
      "Accessibility"
    ],
    "excerpt": "Test a complete user task, including mistakes, recovery and confirmation.",
    "content": [
      {
        "id": "section-1",
        "heading": "Describe success from the user’s side",
        "paragraphs": [
          "For an appointment form, success means knowing what was requested and what happens next. Start with that outcome and identify the smallest set of information the service actually needs."
        ]
      },
      {
        "id": "section-2",
        "heading": "Design the difficult states",
        "paragraphs": [
          "Show what happens when a time slot disappears or the network fails. Keep valid entries and put an understandable error beside the affected field. Associate labels and messages with controls so keyboard and assistive technology users can follow them."
        ]
      },
      {
        "id": "section-3",
        "heading": "Observe before polishing",
        "paragraphs": [
          "Give a participant a realistic task and observe where they hesitate. Try the same flow at a narrow width and with a keyboard. Revise the confusing step first, then retest the full journey."
        ]
      }
    ],
    "references": [
      {
        "title": "W3C accessible forms tutorial",
        "url": "https://www.w3.org/WAI/tutorials/forms/"
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "important-security-considerations-for-healthcare-applications",
    "slug": "important-security-considerations-for-healthcare-applications",
    "title": "Important Security Considerations for Healthcare Applications",
    "categorySlug": "healthcare-technology",
    "tags": [
      "Data protection"
    ],
    "excerpt": "Follow a sensitive record from collection through release, retention and deletion.",
    "content": [
      {
        "id": "section-1",
        "heading": "Define access at the workflow level",
        "paragraphs": [
          "A receptionist, clinician and laboratory reviewer have different reasons to use a system. Map which fields each role needs and who can release a result. Use synthetic records to review these boundaries with the responsible organization."
        ]
      },
      {
        "id": "section-2",
        "heading": "Check indirect disclosure",
        "paragraphs": [
          "A notification preview, exported spreadsheet or diagnostic log may expose a detail that is hidden on the main screen. Review these outputs alongside the interface. Agree how incident reviewers can inspect access history without widening routine access."
        ]
      },
      {
        "id": "section-3",
        "heading": "Test recovery and ownership",
        "paragraphs": [
          "Identify who approves access changes, how old accounts are disabled and who verifies a restored backup. Applicable privacy and regulatory requirements need assessment for the actual organization and deployment. A technology choice alone cannot establish compliance."
        ]
      }
    ],
    "references": [
      {
        "title": "OWASP Application Security Verification Standard",
        "url": "https://owasp.org/www-project-application-security-verification-standard/"
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  },
  {
    "id": "how-inventory-management-software-supports-business-operations",
    "slug": "how-inventory-management-software-supports-business-operations",
    "title": "How Inventory Management Software Supports Business Operations",
    "categorySlug": "enterprise-erp",
    "tags": [
      "Stock control"
    ],
    "excerpt": "Use a movement history to explain what can be sold, transferred or replenished.",
    "content": [
      {
        "id": "section-1",
        "heading": "Keep quantities in context",
        "paragraphs": [
          "A warehouse can physically hold items already reserved for a customer. Record on-hand, reserved and available quantities separately. Make the unit of measure explicit so a carton and an individual item cannot accidentally be counted as equivalent."
        ]
      },
      {
        "id": "section-2",
        "heading": "Track both ends of a transfer",
        "paragraphs": [
          "Dispatch reduces availability at the sending location. Receipt confirms the quantity accepted at the destination. A transfer in transit should have its own state so an undelivered shipment cannot be sold twice."
        ]
      },
      {
        "id": "section-3",
        "heading": "Reconcile exceptions",
        "paragraphs": [
          "Ask a supervisor to review damaged stock, short receipts and returns with a reason and reference. A useful stock report lets the team trace an unexpected balance back to the movements that produced it."
        ]
      }
    ],
    "publicationStatus": "Draft",
    "isPublished": false
  }
];
