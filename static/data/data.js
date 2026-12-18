export const data = {
  // [label, href, short label for phones]
  navBarLinks: [
    ["About me", "/about", "About"],
    ["How I work with AI", "/how-i-work-with-ai", "AI"],
  ],
  footerLinks: [
    ["About me", "/about"],
    ["How I work with AI", "/how-i-work-with-ai"],
    ["Linkedin ↗", "https://www.linkedin.com/in/mateobuitrago/"],
    ["dmateobuitrago [at] gmail.com", "mailto:dmateobuitrago@gmail.com"],
  ],
  projects: [
    {
      title: "Rebranding",
      id: "8",
      slug: "travelperk-rebrand",
      tagline:
        "Implemented TravelPerk's new brand through the entire web product — improved components, screens redesigns for a single day launch.",
      image: "rebrand/hero.png",
      isExternal: false,
      tldr: "We translated TravelPerk’s new brand into product, overhauling our design system and key screens like the homepage. I led early explorations and helped drive scalable decisions across typography, components, and interaction models on the web platform.",
      summary: {
        year: "2024-2025",
        role: "senior product designer",
        team: "collaborated designers and frontend engineers",
      },
      content: [
        {
          type: "TitleAndText",
          title: "The challenge",
          content: [
            {
              type: "body",
              text: "TravelPerk partnered with an external agency to develop a refreshed brand. Our challenge was translating this new identity—typography, color, tone—into our product in a way that felt alive, cohesive, and scalable.",
            },
            {
              type: "body",
              text: "It was not just a visual facelift. It was an opportunity to improve our design system.",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Lime week - Initial explorations",
          content: [
            {
              type: "body",
              text: "We planned a week to start a exploration phase, working closely with a focused team of designers. Our approach was to diverge widely—playing with the new visual language in product contexts—and then converge to start defining UI foundations.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "We got together in Barcelona HQ to explore the new color palette, typography and get quick feedack between us (and some external stakeholders).",
          image: "rebrand/limeweek.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Design system updates",
          content: [
            {
              type: "body",
              text: "Together with other designers, I worked on an update of our design system. We redefined key foundations and component patterns, aligning them with the new brand while fixing some long-standing issues.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Beyond using the new type and palette, we aligned text sizes between web and mobile, removed redundant sizes, made sure color contrast was accessible.",
          image: "rebrand/type and color.png",
        },
        {
          type: "ImageWithCaption",
          caption:
            "We defined an model for user interactions (e.g. hover) that applied across all of the interactive components, and built the token system for it.",
          image: "rebrand/interaction.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Component improvements",
          content: [
            {
              type: "body",
              text: "We took the opportunity to update several components. I was directly involved in improving structure, behavior, and clarity several of them. Here some examples:",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Improved the interaction for the date picker on small screens, favoring clarity of selection.",
          image: "rebrand/datepicker.png",
        },
        {
          type: "ImageWithCaption",
          caption:
            "Created three different Card variants based on current (inconsistent) usages. Static card to wrap content. Clickable card to navigate somewhere and selectable card, to select from a list of options.",
          image: "rebrand/cards.png",
        },
        {
          type: "ImageWithCaption",
          caption:
            "Reduced the Badge colors, and improved the documentation to clarify usages.",
          image: "rebrand/badges.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Setting up the team for success",
          content: [
            {
              type: "body",
              text: "The plan was to in a single day, switch to the new brand, no soft launch, just a big bang moment. For that, we needed to prepare the products to support the two themes (great work from engineers), but also make sure the new components, typeface, colors worked well:",
            },
            {
              type: "list",
              list: [
                "Across the design team, we redesigned hundreds of screens so the engineers knew exactly how it should look.",
                "We run a couple of QA sessions, with different members of the company to gather feedback quickly",
                "I personally closelly collaborated with any engineer rebranding web screens, making sure the end result was up to our standards.",
              ],
            },
          ],
        },
        {
          type: "ImageGallery",
          images: [
            "rebrand/screens01.png",
            "rebrand/screens02.png",
            "rebrand/screens03.png",
            "rebrand/screens04.png",
          ],
          columns: 4,
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Redesigning the homepage",
          content: [
            {
              type: "body",
              text: "The homepage was a key surface to bring the brand to life. I designed a refreshed version that combined aesthetic choices with practical UX improvements.",
            },
            {
              type: "list",
              list: [
                "Brought in brand color and new iconography through the top selector and greeting",
                "Optimized layout for common flows, for example the majority of bookings are for one traveller",
                "Improved interaction and discoverability (e.g. train discount selector)",
              ],
            },
          ],
        },
        {
          type: "ImageGallery",
          images: [
            "rebrand/homeFlightsDesktop.png",
            "rebrand/homeStaysDesktop.png",
            "rebrand/homeTrainsDesktop.png",
            "rebrand/homeCarsDesktop.png",
          ],
          columns: 4,
        },
        {
          type: "ImageGallery",
          images: [
            "rebrand/homeFlightsMobile.png",
            "rebrand/homeStaysMobile.png",
            "rebrand/homeTrainsMobile.png",
            "rebrand/homeCarsMobile.png",
          ],
          columns: 2,
        },
        {
          type: "VideoWithCaption",
          caption:
            "A refreshed homepage balancing visual brand, motion and usability. Improved clarity, hierarchy and accessibility.",
          video: "rebrand/desktop_home.mov",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Impact and next steps",
          content: [
            {
              type: "body",
              text: "This rebranding was the start of a broader evolution in how TravelPerk’s product feels and functions. We shipped updated components, refined the design system, and set up a solid foundation for future product work.",
            },
            {
              type: "body",
              text: "By treating brand as an opportunity to revisit UX and system-level decisions, we made sure the rebrand wasn’t just cosmetic—but meaningful.",
            },
          ],
        },
      ],
    },
    {
      title: "Checkout redesign",
      id: "7",
      slug: "travelperk-checkout",
      tagline:
        "Improved conversion from 80% to 95% and cut time on task by 94% — while building a checkout foundation for scale.",
      image: "checkout/hero.png",
      isExternal: false,
      tldr: "We revamped the checkout experience on TravelPerk, in order to reduce friction by improving UX and clarity for people booking business trips, while building scalable design patterns.",
      summary: {
        year: "2024-25",
        role: "product designer",
        team: "collaborated with PM, engineers, researchers and designers across the org",
      },
      content: [
        {
          type: "TitleAndText",
          title: "What is TravelPerk?",
          content: [
            {
              type: "body",
              text: "TravelPerk is an all-in-one business travel platform that empowers employees to easily book every aspect of their trips—from flights and hotels to trains and car rentals—while giving companies full control, visibility, and compliance over travel management.",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "The problem",
          content: [
            {
              type: "body",
              text: "We used continuous feedback tools like NPS and CES surveys to understand where our experience was falling short. Some of the biggest issues in our area were:",
            },
            {
              type: "list",
              list: [
                "Users thinking they’d finished booking when they hadn’t",
                "The flow feeling too long",
                "Navigation being confusing",
              ],
            },
            {
              type: "body",
              text: "We were getting comments like:",
            },
            {
              type: "quote",
              text: "I thought I was done but it was still under drafts. I had to edit the draft to get to the confirmation page.",
            },
            {
              type: "quote",
              text: "It's never really clear if the booking is finalised or not!",
            },
            {
              type: "body",
              text: "Looking at the checkout page itself, it was easy to see why. A design that worked well when TravelPerk started hadn't kept up with new product offerings and a growing team — the page was handling too many use cases and user types, with feature overload and no clear structure.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "A checkout page that worked when TravelPerk started, but with time, new product offerings and a growing team, the page needed a review.",
          image: "checkout/01.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "How we picked what to fix",
          content: [
            {
              type: "body",
              text: "We knew checkout wasn’t working well, but we needed a way to prioritize what to fix first and make the case to the rest of the team. So we ran a heuristic review with designers and PMs, then cross-checked it against customer feedback — NPS, CES, past research and Fullstory sessions.",
            },
            {
              type: "body",
              text: "Collaboration with UX researched, I grouped the issues we found and gave each one a name and a severity rating, which helped the message land across the teams.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "We triangulated heuristic findings with customer feedback and grouped the issues, giving each one a clear name and severity rating.",
          image: "checkout/04.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "The idea",
          content: [
            {
              type: "body",
              text: "With that list in hand, we put together a first version of a redesigned checkout page, focused on two things: making it clear this was the last step to complete the booking, and a layout that helped people review and fill in any missing information efficiently.",
            },
            {
              type: "body",
              text: "We tested that concept with customers. They preferred the new checkout for its clearer, step-by-step flow and helpful confirmations. But they also told us some of the information felt repetitive — which became the thing to solve for as we built out the rest of the page.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "We asked customers to complete a couple of tasks, both on the current checkout and the new concept.",
          image: "checkout/05.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Putting it into practice",
          content: [
            {
              type: "body",
              text: "From there, the work was about applying that idea consistently: less repetition, one clear flow. I defined a set of patterns that helped me design, make decisions, and later helped other designers contribute to the page.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "An improved layout that helped users focus on the main content and actions.",
          image: "checkout/06.png",
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "An expand and collapse pattern, to keep primary content visible while keeping secondary content within reach.",
          image: "checkout/07.gif",
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "A sticky price breakdown, always visible to give peace of mind while booking.",
          image: "checkout/08.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Consistency across service cards",
          content: [
            {
              type: "body",
              text: "Flights, trains, hotels and car rentals each have their own quirks, but users wanted a clear, consistent overview of whatever they were booking — without repeating the same details across cards.",
            },
          ],
        },
        {
          type: "ImageGallery",
          images: [
            "checkout/FlightCard.png",
            "checkout/TrainCard.png",
            "checkout/StayCard.png",
            "checkout/CarCard.png",
          ],
          columns: 4,
        },
        {
          type: "ImageGallery",
          images: [
            "checkout/FlightCardExpanded.png",
            "checkout/TrainCardExpanded.png",
            "checkout/StayCardExpanded.png",
            "checkout/CarCardExpanded.png",
          ],
          columns: 4,
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Reviewing and completing traveller info",
          content: [
            {
              type: "body",
              text: "Booking travel often requires extra information — a date of birth, a travel document — depending on the trip. The redesigned checkout made it clear which information was already uploaded, and let people add what was missing when needed.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "Clearly prompting users to add required information helped avoid frustration later, when trying to finish the booking.",
          image: "checkout/travellerDetails01.png",
        },
        {
          type: "ImageWithCaption",
          caption:
            "Once information was added, it was clearly shown and labeled.",
          image: "checkout/travellerDetails02.png",
        },
        {
          type: "ImageWithCaption",
          caption:
            "The component also handled different types of personal information, and limited access for other users.",
          image: "checkout/travellerDetails03.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Responsive and mobile experience",
          content: [
            {
              type: "body",
              text: "Most TravelPerk traffic came from desktop, but our native app was moving more of its flows to webviews, so the mobile experience needed to hold up just as well.",
            },
          ],
        },
        {
          type: "ImageGallery",
          images: [
            "checkout/mobileCheckout01.png",
            "checkout/mobileCheckout02.png",
            "checkout/mobileCheckout03.png",
          ],
          columns: 2,
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Continuous release and learning",
          content: [
            {
              type: "body",
              text: "We released this in stages, starting with single-service bookings and leaving multi-service bookings (like a flight plus a hotel) for later, based on complexity and booking volume. That gradual rollout also let us compare the old checkout with the new one directly.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "VideoWithCaption",
          caption: "Example of a live version of the checkout experience.",
          video: "checkout/demo1.mov",
        },
        {
          type: "Divider",
        },
        {
          type: "ImpactCallOut",
          title: "Impact",
          subtitle:
            "The new checkout was clearer to go through and faster to complete — while we built a surface for scale.",
          content: [
            {
              top_content: "↓ time on task",
              bottom_content: "From 900s to 50s",
            },
            {
              top_content: "↑ conversion rate",
              bottom_content: "From 80% to 95%",
            },
            {
              top_content: "↓ friction",
              bottom_content:
                "Less booking attempts with warnings (for example missing mandatory fields)",
            },
          ],
        },
      ],
    },
    {
      title: "Design Tokens",
      id: "6",
      slug: "travelperk-design-tokens",
      isExternal: false,
      tagline:
        "Built the design token system from scratch — a single source of truth for color, type, and spacing across web, mobile, and Figma.",
      image: "tokens/hero.png",
      tldr: "Design tokens store the foundational design decisions, such as colors or text styles, in a single source of truth; so they can be used consistently across platforms (web, Android, iOS, Figma, etc).",
      summary: {
        year: "2023",
        role: "lead designer",
        team: "closely collaborated with frontend engineers and other product designers",
      },
      content: [
        {
          type: "TitleAndText",
          title: "What is TravelPerk?",
          content: [
            {
              type: "body",
              text: "TravelPerk is an all-in-one business travel platform that empowers employees to easily book every aspect of their trips—from flights and hotels to trains and car rentals—while giving companies full control, visibility, and compliance over travel management.",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "My role",
          content: [
            {
              type: "body",
              text: "During this project, I led the Design System team to build a design token solution to improve the way we build UI, both from the design and engineering side. So let me walk you through the key improvements we achieve by implementing design tokens",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Intentional design decisions",
          content: [
            {
              type: "body",
              text: "Design tokens helped us to have more objective design decisions when building our products. Instead of choosing a color because how it looks, the decision will be based on the intention of the color, so we ensure consistency across features owned by different teams.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Before, we'd choose colors based on personal taste from a wide palette. This was a good system to begin, but proved to be a door for inconsistencies as the team grew.",
          image: "tokens/01.png",
        },
        {
          type: "ImageWithCaption",
          caption:
            "With design tokens, colors are narrowed to the UI element they will modify and its intention.",
          image: "tokens/02.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "A real source of truth",
          content: [
            {
              type: "body",
              text: "Design tokens distribute these decisions across platforms so that we can ensure consistency across touchpoints (e.g. web, mobile, .com) and handle centralised updates.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Along with engineers, we implemented a set of workflows centralised from Figma to create/edit/delete design tokens.",
          image: "tokens/03.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Accessible color pairings",
          content: [
            {
              type: "body",
              text: "Yellow text on white background? Yeah, not the best... So, we used this opportunity to audit our components and their color pairings to ensure they meet at least AA contrast ratio compliance.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "We had several componets failing on AA contrast ratio, so we made sure Background and Text color tokens were compliant at least with AA contrast ratios.",
          image: "tokens/04.png",
        },
      ],
    },
    {
      title: "Verse App",
      id: "5",
      slug: "verse-app",
      isExternal: false,
      tagline: "Worked as Product Designer",
      tags: "ui design",
      image: "verse/hero.png",
      tldr: "Verse allow friends to send money between them, to pay their debts and share expenses easily by just sharing a phone number or an username.I work closely with PMs, developers and our CEO to improve and develop new experiences for our users. Most of my time I work on our mobile app (Android and iOS), some times in web experiences and few times helping our Marketing department.",
      summary: {
        year: "2019-20",
        role: "product design, ux - ui",
      },
      content: [
        {
          type: "TitleAndText",
          title: "User research",
          content: [
            {
              type: "body",
              text: "At Verse our users are one of the most important factors. I've been working closely with Customer Success and CRM teams to understand and know our users better through user interviews. In the other hand, it's also important to constantly test the usability of our app, of current and new features.",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Onboarding and KYC",
          content: [
            {
              type: "body",
              text: "Creating a seamless experience is critical for a payments app and we want to make it as easy as possible for our users.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Tracking intereactions with tools such as Firebase is essential to improve the experience.",
          image: "verse/onboarding.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Groups feature",
          content: [
            {
              type: "body",
              text: "One of Verse differential features is Groups. Friends are able to easily share expenses and keep track of them. It's super useful for flatmates, trips and even to collect money for a present. We are constantly improving this feature, that much that people say that Verse is 'Spiltwise with Bizum(most popular payment app in Spain)'.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Our users have a clear view of the expenses they are sharing and the balance of the group.",
          image: "verse/groups1.png",
        },
        {
          type: "ImageWithCaption",
          caption:
            "Users can choose if they want to settle their debts in the app or outside the app. This helps groups of friends where not all of them are Verse users.",
          image: "verse/groups2.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "VerseCard",
          content: [
            {
              type: "body",
              text: "Having a card for a fintech seems something trivial, but delivering the perfect card is essential. We are in the making of this card and it's experience both in and outside the app.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption: "",
          image: "verse/versecard.png",
        },
      ],
    },
    {
      title: "Juan-on-Juan",
      id: "1",
      slug: "juan-on-juan",
      isExternal: false,
      tagline: "I designed a website for an sports magazine",
      tags: "ui design",
      image: "juan/juan_hero.png",
      tldr: "I designed the website for an online sports publication, featuring latin american athletes all over the world. This small publication releases between 3-4 stories a day and one weekly special story. I was asked to propose design for those type of stories and the homepage.",
      summary: {
        year: "2019",
        timeframe: "3 weeks",
        tools: "keynote, sketch, pen & paper",
        client: "school project at harbour.space",
        role: "ui design, branding",
      },
      content: [
        {
          type: "TitleAndText",
          title: "The brief: Designing media",
          content: [
            {
              type: "body",
              text: "Our fictional client was an online publication exploring life and culture through thematic , visually-oriented international coverage and commentary. They were part of a large publishing organization and they were an small team writing about several topics, focusing on releasing stories daily (about 4 or 6) and one long form weekly story.",
            },
            {
              type: "body",
              text: "Our client was looking to launch a new online publication, so they were asking us to come up with:",
            },
            {
              type: "list",
              list: [
                "Ideas about the name for our publication",
                "Initial art direction and look and feel",
                "Concept for home page",
                "Concept for short story",
                "Concept for long story",
              ],
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "The brand",
          content: [
            {
              type: "body",
              text: "Since this was an international publication featuring latinamerican athletes, I decided to play with the languange: Juan on Juan = two latinos playing basketball. Regarding typography and colors, it was necessary to differentiate the brand from all this black and white, rude male-only sports publications.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          image: "juan/logo.png",
          caption: "Logo, typography and color palette.",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Sketches and initial explorations.",
          content: [
            {
              type: "body",
              text: "For me, the best way to start a project is on paper because is a fast way to getting ideas real and start deciding what would work and what not. One of the *(key learnings)* from this class was that you can define a grid on paper and sketch over it, then when you start working on the computer it would be easier to design and layout your components.",
            },
          ],
        },
        {
          type: "BigImage",
          image: "juan/sketches.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Daily stories - short form",
          content: [
            {
              type: "body",
              text: "Our client needed a short story format, which they could publish from the CMS, with predefined components that can be placed as thed wanted. They should be able to add text, images, quotes, etc.",
            },
            {
              type: "body",
              text: "Most of the components I decided to keep really simple: one column text, big quotes. The standing piece of the short story would be the opening. It would mix a court layout, that would change depending on the sport of the story, and photography, bringing a dynamic and always different design for each story, without needing to redesign it every time.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Daily story design about best latin american basketball players.",
          image: "juan/short_story.gif",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Special story - long form",
          content: [
            {
              type: "body",
              text: "Manu Ginobili, one of the greatest latin american NBA players announced his retirement in 2018, and a journalist wrote an special story about how his career was so similar to Mo Rivera, one MLB latin american legend. I found this piece so interesting that I decided this to be my long story to pitch my design.",
            },
            {
              type: "body",
              text: "Long story form is the dream of any designer, you would be in a team of developers, writers and producers to create an special story. So there were no limits at all. (At least in class).",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Long story intro about the comparison between Manu Ginobilli and Mo Rivera.",
          image: "juan/juan_long_story.png",
        },
        {
          type: "VideoWithCaption",
          caption:
            "Interactive quiz where readers had to guess facts about the players, as if they were playing with trading cards.",
          video: "juan/video.mp4",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Homepage and navigation",
          content: [
            {
              type: "body",
              text: "The homepage is the place where our publisher would be able to highlight stories, videos, and even writers. Also the visitors of Juan-on-Juan would be able to see and follow livescores from the top leagues.",
            },
            {
              type: "body",
              text: "The navigation of the website was very short and simple, we would rely on the leagues: NBA, NFL, MLS, Fútbol ('cause that's they way you say it), NCAA and More. Supporting pages such as About us, Terms of use and so on would live in the footer with a lower visual hierarchy.",
            },
          ],
        },
        {
          type: "BigImage",
          image: "juan/homepage_navigation.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Presenting",
          content: [
            {
              type: "body",
              text: "One of the biggest misconceptions that I had about working in Design, is that the work should speak by itself so you shouldn't have to sell it, because it was so well done that no words or presentations were needed. WRONG!",
            },
            {
              type: "body",
              text: "A big part of working as a Designer is selling your ideas. Yes! Presenting it in front of your clients or colleagues. The idea is as important as the story you tell when you present it. And no presentation would be awesome without preparing it.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Sharing the framework of your design is important to support your decisions on the screen.",
          image: "juan/grid.gif",
        },
        {
          type: "ImageWithCaption",
          caption:
            "Even if it is 'just a ui project', storytelling is important when presenting an idea. ",
          image: "juan/presentation.png",
        },
      ],
    },
    {
      title: "Broken Symmetry",
      id: "3",
      slug: "broken-symmetry",
      isExternal: true,
      externalUrl:
        "https://www.behance.net/gallery/25519569/Broken-Symmetry-(D-AD-New-Blood-2015-Monotype)",
      tagline: "Wes Anderson retrospective screening",
      tags: "branding and graphic design",
      image: "broken/hero.png",
      tldr: "Wes Anderson's films are mostly recognized by his art direction: symmetric shots and a high detailed film craft. In the other hand his characters lack of this super organized attributes. Broken Symmetry is the retrospective screening where the audience see beyond the visual style and realize how his messed up characters break into that symmetry creating an engaging story. ",
      summary: {
        year: "2015",
        timeframe: "4 weeks",
        tools: "scanner, Adobe Illustrator, Adobe Photoshop",
        client: "Monotype - D&AD New Blood Awards",
        role: "concepting and art direction",
      },
    },
    {
      title: "Improved flights filters",
      id: "9",
      slug: "filters",
      tagline:
        "Increased customer satisfaction, through detailed and consistent efforts to help travellers find the flight the need.",
      image: "filters/hero.png",
      isExternal: false,
      tldr: "Through careful analysis of customer feedback and AI-powered insights, we identified and improved key pain points in our flight filtering experience, resulting in measurable decreases in customer detractors and improved satisfaction scores.",
      summary: {
        year: "2025",
        role: "product designer",
        team: "collaborated with PM, engineers, researchers and designers across the org",
      },
      content: [
        {
          type: "TitleAndText",
          title: "Context",
          content: [
            {
              type: "body",
              text: "In the past years, I've been working in a team with the mission to improve the booking experience at Perk: how business travellers book flights, hotels, trains and cars in order to increase their satisfaction and make sure they stay as our customers.",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Making sense of customer feedback",
          content: [
            {
              type: "body",
              text: "From our customer feedback surveys (Customer Effort Score, NPS) we knew our booking experience wasn't meeting their expectations. Our challenge was to understand why and mainly what could we do about it.",
            },
            {
              type: "body",
              text: "Collaborating with Product Designers, Product Managers and AI, we identified several areas of opportunities. One of them was the filtering experience.",
            },
            {
              type: "quote",
              text: "It was a pain to find the flights I wanted.  The defaults didnt stick. My choices didnt stick when I had to come back to it after a period of time.",
            },
            {
              type: "quote",
              text: "Selecting departure & arrival times was confusing, the layover/# of stops kind of confusing as well. I think its the sliders moving at both ends.",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Devil is in details",
          content: [
            {
              type: "body",
              text: "Our flight filtering feature covered most of their customer use cases and is at par of other players in the industry like Google Flights or Kayak. However, customer finds it frustrating or fiddly to use. The trick wasn't to add more ways to filter, but improve the ones we currently have.",
            },
            {
              type: "body",
              text: "By carefully reviewing customer feedback, observing users sessions and mindfully using the platform, we were able to make some meaningful improvements.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "TitleAndText",
          title: "Improvement 1: Persisting filters",
          content: [
            {
              type: "body",
              text: "We realised that customers were finding themselves applying filters again and again, as they updated their search parameters (e.g. changing a date to see more options).",
            },
            {
              type: "body",
              text: "We defined some simple but relevant logic on how to persist filters as customers explore different dates or locations for their upcoming travel.",
            },
          ],
        },
        {
          type: "VideoWithCaption",
          caption:
            "Example of how filters now persist when customers update their search parameters",
          video: "filters/persisting-filters.mov",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Improvement 2: Time filter",
          content: [
            {
              type: "body",
              text: "Filtering flight times just worked, but it was fiddly to use. We didn't need (nor had the capacity) to rebuilt it, so we identified and made some powerful tweaks to the time filter:",
            },
            {
              type: "list",
              list: [
                "Localised the times. Our US customers were suffering since we had a hard coded military time.",
                "Improved the usability, by increasing the tap/drag area of the handler and increased the steps from 30 minutes to 15 minutes, since users didn't need so much control.",
                "Updated the layout to make it easier to understand while the time was changed.",
              ],
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "Before and after comparison of the time filter improvements",
          image: "filters/usability-improvements.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Improvement 3: Time presets",
          content: [
            {
              type: "body",
              text: "Rarely, travellers want to flight in an specific hour, but they have a preference on which time or the day to flight, to adjust to their business trip plans.",
            },
            {
              type: "body",
              text: "We wanted to streamline that decision with a Morning, Afternoon or Night preset.",
            },
          ],
        },
        {
          type: "VideoWithCaption",
          caption: "How can users quickly set time filters using presets",
          video: "filters/time-presets.mov",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Improvement 4: Optimising mobile experience",
          content: [
            {
              type: "body",
              text: "Our filtering experience on mobile was time consuming and inefficient. Users needed to go filter by filter, while in the best in class mobile apps it wasn't like that.",
            },
            {
              type: "body",
              text: "We designed and contributed a brand new <FiltersModal/> to our design system, and implemented it in our Flight Search Funnel.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "This component specs enabled this to be a smooth contribution to our design system",
          image: "filters/mobile-filters.png",
        },
        {
          type: "VideoWithCaption",
          caption: "Mobile filtering experience in action",
          video: "filters/mobile-demo.mp4",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Working with AI",
          content: [
            {
              type: "body",
              text: "I took this opportunity to explore prototyping within our real code base to speed up time to deliver, achieving some merges to production and sparkling conversation with engineers about AI-assisted code.",
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption:
            "With the help of AI-assisted tools, I was able to do some improvements and push to production.",
          image: "filters/ai-code.png",
        },
        {
          type: "ImageWithCaption",
          caption:
            "However, when the code went beyond my knowledge and AI wasn't up to our company standards, it was better for an engineer to finish the implementation.",
          image: "filters/ai-code2.png",
        },
        {
          type: "Divider",
        },
        {
          type: "ImpactCallOut",
          title: "Impact: Reduction of detractors",
          subtitle:
            "After releasing all of this incremental improvements, we were able to see a decrease on our detractors, specifically a within the Search Filters area.",
          content: [
            {
              top_content: "↓ detractors complaining about filters",
              bottom_content: "From 2% to 0.5% per month",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Learning",
          content: [
            {
              type: "body",
              text: "My main learning from this project is that we don't always need a new shiny project or feature to prove impact. Often, initiatives to built a new feature from scratch can feel more exciting, but when reviewing what is there already and making a constant and consistent effort to improve the experience pays back in the long run.",
            },
          ],
        },
      ],
    },
    {
      title: "Booking confirmation",
      id: "10",
      slug: "booking-confirmation",
      tagline:
        "Cut perceived wait time from 40s to 2s in a flow where booking outcomes arrive asynchronously. Clearer error recovery paths lifted booking completion from 40% to 50%.",
      image: "booking-confirmation/hero.png",
      isExternal: false,
      tldr: "TBA",
      summary: {
        year: "2025 - 2026",
        role: "product designer",
        team: "collaborated with PM, engineers",
      },
    },
    {
      title: "Name corrections",
      id: "110",
      slug: "name-corrections",
      tagline:
        "Helped bookers to add their “correct” name, to avoid issues at flight check-in or even boarding. Reduced this type of customer care tickets by 50%",
      image: "name-corrections/hero.png",
      isExternal: false,
      tldr: "Name correction tickets counted +0.24 to contact ratio (900 tickets/week) and take 45+ minutes each to resolve. We tackled this with a series of checkout improvements that encourage bookers to check and edit traveller names, plus a fix for how special characters are handled.",
      summary: {
        year: "2025 - 2026",
        role: "product designer",
        team: "collaborated with PM, engineers",
      },
      content: [
        {
          type: "TitleAndText",
          title: "The problem",
          content: [
            {
              type: "body",
              text: "When a flight booking is made, the traveller name needs to match their legal name on a document. Once a booking is made, fixing the name is expensive for Perk:",
            },
            {
              type: "list",
              list: [
                "Name corrections add +0.24 to customer care contact ratio (~900 tickets per week)",
                "Handling time per ticket is +45min",
              ],
            },
            {
              type: "body",
              text: "Most of these tickets come from flight bookings where no travel document was provided, so the booking falls back to the traveller's profile name - often a preferred name, not their legal one.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "A traveller asking for a name correction after booking a flight booking",
          image: "name-corrections/example.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Our first hypothesis: documents are the answer",
          content: [
            {
              type: "body",
              text: "When we looked at where name corrections were coming from, one pattern stood out - bookings that had a travel document attached almost never ran into this problem.",
            },
            {
              type: "body",
              text: "That made the first solution feel obvious: if having a document on file solves it, why not require one for every booking? It's the kind of fix that looks airtight from the data alone, and it became our starting point.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "Early concept of forcing a travel document at checkout. It was more of a configuration change, rather than a UX one.",
          image: "name-corrections/document-idea.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Testing that hypothesis against reality",
          content: [
            {
              type: "body",
              text: "Before committing to that direction, we looked at how other travel platforms handle this - and even for international flights, most don't require a passport to book. That was the first signal something was off.",
            },
            {
              type: "body",
              text: "So I ran the numbers on our own bookings, and the gap was stark: around 4,000 flight bookings a week would now need an extra step, to address roughly 150 cases where the name was actually wrong. Internally, that comparison was enough to change the direction of the project.",
            },
            {
              type: "list",
              list: [
                "~150 problem cases per week",
                "~4,000 bookings per week affected by a new requirement",
                "Other platforms only require documents for international flights",
              ],
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "An UX driven solution",
          content: [
            {
              type: "body",
              text: "So the question became: how do we get the same outcome - a correct name on the booking - without adding a step for everyone? The way to add it was already there, but it was buried inside a modal that most bookers never opened.",
            },
            {
              type: "body",
              text: "When the user was booking for someone else we added a checkbox prompting bookers to confirm the name matched the traveller's legal name.",
            },
            {
              type: "body",
              text: "We also exposed the name fields inline on checkout, so reviewing and editing happens in place.",
            },
          ],
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption: "Improved traveller name edition visibility",
          image: "name-corrections/idea-1.png",
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "Whenever booking for someone else, bookers are requested to confirm the name matches a travel document.",
          image: "name-corrections/idea-2.png",
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "The HR integration issue",
          content: [
            {
              type: "body",
              text: "There was an extra layer of complexity here: nearly 60% of our customers manage their employees through HR integrations, and those tools often store preferred names rather than legal names (Dave instead of David, for example). So profile names weren't just sometimes wrong - for most of our customer base, they came from a system we didn't control.",
            },
            {
              type: "body",
              text: "For users with an HR sync, any edits made on checkout were previously overwritten the next time the integration ran - so the same correction had to be made on every trip. We worked with engineering to make sure an edited name took precedence over the synced one, so a correction made once would stick.",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "Fixing the edge cases",
          content: [
            {
              type: "body",
              text: 'A smaller piece of this - around 4% of cases - came down to how special characters get handled. Some providers would turn a character like "ä" into "a" instead of "ae", and reject the booking outright. That\'s a backend fix rather than a UI one: correcting the normalisation logic when a travel document is added, and showing a clear message if a character is going to change.',
            },
          ],
        },
        {
          type: "ImageWithCaption",
          caption: "Special character normalisation message on booking attemp",
          image: "name-corrections/special-characters.png",
        },
        {
          type: "Divider",
          size: "small",
        },
        {
          type: "ImageWithCaption",
          caption:
            "We also improved the guidance for bookers to refer to the Machine readable zone of a document, which has the correct A to Z characters.",
          image: "name-corrections/tips-modal.png",
        },
        {
          type: "Divider",
        },
        {
          type: "ImpactCallOut",
          title: "Impact",
          subtitle:
            "By the time we checked the numbers, the contact ratio had already dropped, eliminating a",
          content: [
            {
              top_content: "↓ name corrections contact ratio",
              bottom_content: "From 0.24 (May 25') to 0.10 (May 26')",
            },
          ],
        },
        {
          type: "Divider",
        },
        {
          type: "TitleAndText",
          title: "What this taught me",
          content: [
            {
              type: "body",
              text: 'What stuck with me from this project is that the data pointed towards one approach: "documents reduce mismatches". But it didn\'t account for the cost of applying that fix everywhere. Comparing against what other platforms do, and running the numbers on our own bookings, turned a sweeping requirement into a UX change, more targeted change. And that change is showed results.',
            },
          ],
        },
      ],
    },
    {
      title: "Perk Trips",
      id: "11",
      slug: "perk-trips",
      tagline:
        "A trip that matches how a business traveler thinks about it: a place to host bookings and expenses.",
      image: "perk-trips/hero.png",
      isExternal: false,
      content: [
        {
          type: "TitleAndText",
          title: "tl;dr",
          titleType: "section",
          content: [
            {
              type: "body",
              text: "I redesigned the Trip experience at Perk, to match business travelers mental models and set up the foundations for an integrated Travel & Spend platform.",
            },
          ],
        },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "A long standing problem",
          titleType: "section",
        },
        {
          type: "TitleAndText",
          title: "How the trip started",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "A <em>trip</em> was one of the core entities created when Perk, a business travel tool, started.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "ImageWithCaption", image: "perk-trips/trip01.png", caption: "Perk started selling only flights in their platform, so every booking created a trip." },
        { type: "Divider", size: "small" },
        {
          type: "TitleAndText",
          content: [
            {
              type: "body",
              text: "Perk grew and started selling hotels, trains and car rentals, while the trip stayed fixed under the assumption that travelers book everything they need in a single session.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "ImageWithCaption", image: "perk-trips/trip02.png" },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "How usage proved us wrong...",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "Planning happens in different moments and business travelers need flexibility. We learn that:",
            },
            {
              type: "list",
              list: [
                "People tend to book flights first, to secure prices and availability.",
                "Experienced users book the outbound and return flights separately to have flexibility when cancelling.",
              ],
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "ImageWithCaption", image: "perk-trips/trip03.png", caption: "A flight booked today and a hotel next week would create two trips." },
        { type: "Divider", size: "small" },
        {
          type: "TitleAndText",
          title: "… and it was too expensive to fix",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "The <em>trip </em>is the backbone of the Perk architecture. Any change on it was risky and expensive. A handful of rejected proposals proved that teams wanted to fix it but never got buy-in.",
            },
            {
              type: "body",
              text: "",
            },
          ],
        },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "The right context to fix it",
          titleType: "section",
        },
        {
          type: "TitleAndText",
          title: "Expense management: the great excuse to push for a change",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "In 2024 TravelPerk acquired Yokoy, an expense management tool and later rebranded to Perk, a Travel and Expense solution. This integration was the right context to build a trip that matches users mental models.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        {
          type: "ImageWithCaption",
          image: "perk-trips/trip04.png",
          caption: "The premise was simple, a Perk <em>trip</em> should match the real world journey, grouping bookings and expenses."
        },
        { type: "Divider" },
        /*
        {
          type: "TitleAndText",
          title:
            "Our pitch: A vision for a unified trip across Travel and Spend",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "I worked closely with my PM to pitch a canonical trip object to other squads and the leadership team. Compared to previous attempts, our approach drifted from talking about the problem to showing which opportunities will be unlocked if we built this.",
            },
            {
              type: "body",
              text: "A more flexible trip would allow Perk customers to:",
            },
            {
              type: "list",
              list: [
                "See everything related to a trip in a single place, from bookings, expenses to recommendations and their overall itinerary",
                "Report and analise a real total trip cost",
                "Issue trip bounded cards, for travelers to spend during travel, while staying compliant",
              ],
            },
            {
              type: "body",
              text: "The pitch consisted in a clear product strategy, led by my PM, where I contributed, plus vision prototypes, aiming to inspire stakeholders on how the trip can be the go-to-place for business travelers using Perk.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "Placeholder", label: "[Add vision proto videos + images]" },
        { type: "Divider", size: "small" },
        {
          type: "TitleAndText",
          content: [
            {
              type: "body",
              text: "Once we got leadership buy-in it was time to get our hands down to delivery work.",
            },
          ],
        },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "Making it happen",
          titleType: "section",
        },
        {
          type: "TitleAndText",
          title: "Introducing a new entity that groups existing ones",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "As mentioned above, the current trip is one of the key entities of the existing architecture and updating it to make it more flexible was too risky. We needed a solution that is backwards compatible, to be able to roll back if something wrong goes during beta testing. And finally, we couldn’t afford to build the trip from scratch, it would require an enourmous effort to support all the existing features and workflows.",
            },
            {
              type: "body",
              text: "Because of this main reasons, we decided to introduce a trip wrapper entity, one that groups bookings and expenses as flexible as we need, while building on top of existing entities which will carry the heavy business logic already implemented.",
            },
          ],
        },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "Phasing it by persona: My trips vs. Team trips",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "We started where we knew more: the traveller experience. Feedback came through the years from different sources and in different shapes, but all converged into one clear problem: travelers want a single place to check their travel plans, for a given trip, no matter if they book all together or in separate sessions.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        {
          type: "Placeholder",
          label: "[diagram of different feedback coming to perk]",
        },
        { type: "Divider", size: "small" },
        {
          type: "TitleAndText",
          content: [
            {
              type: "body",
              text: "We didn’t need to do yet another user research study, we have enough information to go with an informed opinion and build a first version for travellers.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "Placeholder", label: "[v1 of My trips]" },
        { type: "Divider", size: "small" },
        {
          type: "TitleAndText",
          content: [
            {
              type: "body",
              text: "In the other hand, other personas from our client companies also care about <em>the trip: </em>travel managers booking travel for executives or contractors, line managers approving travel for their reports, analysts creating internal business travel reports, etc. This was all unknown for us, we needed more discovery, but it shouldn’t stop the team to start building.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "Placeholder", label: "[image of an unknown Team trips]" },
        { type: "Divider" },
        */
        {
          type: "TitleAndText",
          title: "My trips, the first release.",
          titleType: "section",
          content: [
            {
              type: "body",
              text: "We build My trips to cater for the main jobs-to-be done of a traveler: booking travel, finding the details for their trip and managing their bookings when they need.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        {
          type: "TitleAndText",
          title: "Smart matching at checkout",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "When booking travel, we would create a new trip or match it to an existing one, so travelers have a single place to see all their travel plans.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        {
          type: "ImageWithCaption",
          image: "perk-trips/trip05.png",
          caption:
            "We introduce the trip component when checking out, powered by a simple date matching logic, so travelers only need to fix it in few cases where is hard to guess their trip plan.",
        },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "A simple list of Upcoming and Past trips",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "The legacy trips page was solving for too many personas and jobs-to-be-done. We decided to scope My trips to only trips when the user is traveling, so a simple Upcoming and Past list of trips was enough.",
            },
            {
              type: "body",
              text: "Why to keep Past trips visible? Some people asked. Simply because Past trips still relevant if you need to submit expenses and wait till get reimbursed. We made this decision keeping in mind we are building integrated Travel and Spend platform.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "ImageWithCaption", image: "perk-trips/trip06.png" },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "A way for users to build the trip as they book",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "As mentioned earlier, business travelers don’t necessarily know the exact details of what they need to book. They tend to book a flight first to secure it, while the hotel reservation can wait for later.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "ImageWithCaption", image: "perk-trips/trip07.png" },
        { type: "Divider" },
        { type: "TitleAndText", title: "Impact", titleType: "section" },
        {
          type: "TitleAndText",
          title: "Beta launch",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "Sharing to a subset of customers, helped us tweak details and identify problems that were hard to predict without releasing it.",
            },
            {
              type: "body",
              text: "It also helped us to see early signals if our solution solved the problem, so far:",
            },
            {
              type: "list",
              list: [
                "Trip fragmentation fell from 83% to 22%",
                "Search-to-book, converted 10 points more when starting from the trip",
              ],
            },
          ],
        },
        { type: "Divider", size: "small" },
        {
          type: "ImageWithCaption",
          image: "perk-trips/trip08.png",
          caption:
            "Also, some engaged point-of-contact from our clients have shared this update with the travelers in their company",
        },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "Unlocking value for other teams",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "The nature of this project was strategic: set the foundations for other teams to build value for our customers:",
            },
            {
              type: "list",
              list: [
                "Trip cards: date bounded cards, tied to the trip dates, so travelers don’t spend out of pocket.",
                "Automated the per-diems calculation, by inferring the traveler itinerary from the bookings.",
                "An agentic trip planner to delegate the planning and booking to an agent.",
              ],
            },
          ],
        },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "How I used AI in this project",
          titleType: "section",
        },
        {
          type: "TitleAndText",
          title: "High-fi prototyping that lands into Figma specs",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "The sweet spot that I’ve found as of December 2026: prototype heavily on the code-base, with real data and the code components, to get alignment. Once settled in a direction, delegate the spec creation to an agent to handover.",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "VideoWithCaption", video: "perk-trips/trip proto video.mov", caption: "A code-based prototype that explored interactions, different layouts and UI." },
        { type: "ImageWithCaption", image: "perk-trips/trip09.png", caption: "A refined spec on Figma, to handover to engineers." },
        { type: "Divider" },
        {
          type: "TitleAndText",
          title: "Making changes directly on production",
          titleType: "body",
          content: [
            {
              type: "body",
              text: "Instead of raising tickets for engineers, I'd do the fixes myself",
            },
          ],
        },
        { type: "Divider", size: "small" },
        { type: "ImageWithCaption", image: "perk-trips/trip10.png", caption: "In the 3 months of building mode, I've contributed with 14 PRs, from content changes, UI, interaction and navigation improvements." },
      ],
    },
  ],
};
