import { defineArrayMember, defineField, defineType } from "sanity";

export const settingsType = defineType({
  name: "settings",
  title: "Website Settings",
  type: "document",

  groups: [
    {
      name: "general",
      title: "General",
      default: true,
    },
    {
      name: "homepage",
      title: "Homepage",
    },
    {
      name: "contact",
      title: "Contact",
    },
    {
      name: "social",
      title: "Social Media",
    },
    {
      name: "business",
      title: "Business",
    },
    {
      name: "pricing",
      title: "Price List",
    },
    {
      name: "footer",
      title: "Footer",
    },
    {
      name: "cookies",
      title: "Cookie Consent",
    },
    {
      name: "seo",
      title: "SEO",
    },
  ],


  fields: [


    defineField({
      name: "companyName",
      title: "Company Name",
      type: "string",
      group: "general",
      description:
        "Official company name.",
      validation: (Rule) =>
        Rule.required()
          .min(2)
          .max(100),
    }),


    defineField({
      name: "tagline",
      title: "Company Tagline",
      type: "string",
      group: "general",
      description:
        "Short slogan displayed on website.",
    }),


    defineField({
      name: "companyDescription",
      title: "Company Description",
      type: "text",
      rows: 5,
      group: "general",
      description:
        "Main company introduction.",
    }),

    defineField({
      name: "heroBadge",
      title: "Homepage Hero Badge",
      type: "string",
      group: "homepage",
      description: "Small badge text above the hero heading.",
    }),
    defineField({
      name: "heroBadgeNe",
      title: "Homepage Hero Badge (Nepali)",
      type: "string",
      group: "homepage",
    }),
    defineField({
      name: "heroTitlePrefix",
      title: "Homepage Hero Title Prefix",
      type: "string",
      group: "homepage",
      description: "First part of the hero heading.",
    }),
    defineField({
      name: "heroTitlePrefixNe",
      title: "Homepage Hero Title Prefix (Nepali)",
      type: "string",
      group: "homepage",
    }),
    defineField({
      name: "heroTitleSuffix",
      title: "Homepage Hero Title Suffix",
      type: "string",
      group: "homepage",
      description: "Second part of the hero heading.",
    }),
    defineField({
      name: "heroTitleSuffixNe",
      title: "Homepage Hero Title Suffix (Nepali)",
      type: "string",
      group: "homepage",
    }),
    defineField({
      name: "heroDescription",
      title: "Homepage Hero Description",
      type: "text",
      rows: 3,
      group: "homepage",
      description: "Paragraph below the hero heading.",
    }),
    defineField({
      name: "heroDescriptionNe",
      title: "Homepage Hero Description (Nepali)",
      type: "text",
      rows: 3,
      group: "homepage",
    }),
    defineField({
      name: "heroImage",
      title: "Homepage Hero Image",
      type: "image",
      group: "homepage",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
        },
      ],
    }),

    defineField({
      name: "heroProductImage",
      title: "Homepage Hero Product Image",
      type: "image",
      group: "homepage",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
        },
      ],
    }),

    defineField({
      name: "websiteUrl",
      title: "Website URL",
      type: "url",
      group: "general",
      description:
        "Official website address.",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
        }),
    }),



    defineField({
      name: "logo",
      title: "Company Logo",
      type: "image",
      group: "general",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
        },
      ],
    }),



    defineField({
      name: "favicon",
      title: "Website Favicon",
      type: "image",
      group: "general",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
        },
      ],
    }),

    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
      group: "contact",
      validation: (Rule) =>
        Rule.required(),
    }),

    defineField({
      name: "secondaryPhone",
      title: "Secondary Phone Number",
      type: "string",
      group: "contact",
    }),


    defineField({
      name: "whatsapp",
      title: "WhatsApp Number",
      type: "string",
      group: "contact",
    }),


    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      group: "contact",
      validation: (Rule) =>
        Rule.required().email(),
    }),


    defineField({
      name: "address",
      title: "Office Address",
      type: "text",
      rows: 3,
      group: "contact",
    }),
    defineField({
      name: "addressNe",
      title: "Office Address (Nepali)",
      type: "text",
      rows: 3,
      group: "contact",
    }),

    defineField({
      name: "contactInfoBadge",
      title: "Contact Section Badge",
      type: "string",
      group: "contact",
      description: "Badge above contact information heading (e.g. Reach Out Direct).",
    }),
    defineField({
      name: "contactInfoBadgeNe",
      title: "Contact Section Badge (Nepali)",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "contactInfoTitle",
      title: "Contact Section Title",
      type: "string",
      group: "contact",
      description: "Heading for contact details (e.g. Contact Information).",
    }),
    defineField({
      name: "contactInfoTitleNe",
      title: "Contact Section Title (Nepali)",
      type: "string",
      group: "contact",
    }),

    defineField({
      name: "emailLabel",
      title: "Email Card Label",
      type: "string",
      group: "contact",
      description: "Label for email card (e.g. EMAIL US).",
    }),
    defineField({
      name: "emailLabelNe",
      title: "Email Card Label (Nepali)",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "emailSubtext",
      title: "Email Card Subtext",
      type: "string",
      group: "contact",
      description: "Note below email (e.g. We respond within 24 hours).",
    }),
    defineField({
      name: "emailSubtextNe",
      title: "Email Card Subtext (Nepali)",
      type: "string",
      group: "contact",
    }),

    defineField({
      name: "phoneLabel",
      title: "Phone Support Label",
      type: "string",
      group: "contact",
      description: "Label for phone card (e.g. PHONE SUPPORT).",
    }),
    defineField({
      name: "phoneLabelNe",
      title: "Phone Support Label (Nepali)",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "phoneSubtext",
      title: "Phone Support Hours / Note",
      type: "string",
      group: "contact",
      description: "Hours note below phone numbers (e.g. Sun - Fri, 9:00 AM - 6:00 PM NPT).",
    }),
    defineField({
      name: "phoneSubtextNe",
      title: "Phone Support Hours / Note (Nepali)",
      type: "string",
      group: "contact",
    }),

    defineField({
      name: "locationLabel",
      title: "Location Card Label",
      type: "string",
      group: "contact",
      description: "Label for address/location card (e.g. LOCATION).",
    }),
    defineField({
      name: "locationLabelNe",
      title: "Location Card Label (Nepali)",
      type: "string",
      group: "contact",
    }),

    defineField({
      name: "storeOpenLabel",
      title: "Store Open Card Label",
      type: "string",
      group: "contact",
      description: "Label for business hours card (e.g. STORE OPEN).",
    }),
    defineField({
      name: "storeOpenLabelNe",
      title: "Store Open Card Label (Nepali)",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "businessHours",
      title: "Store Hours / Business Hours",
      type: "text",
      rows: 2,
      group: ["contact", "business"],
      description:
        "The store open schedule displayed on the contact card (e.g. every day, or Sun - Fri: 9:00 AM - 6:00 PM).",
    }),
    defineField({
      name: "businessHoursNe",
      title: "Store Hours / Business Hours (Nepali)",
      type: "text",
      rows: 2,
      group: ["contact", "business"],
      description:
        "Store open schedule in Nepali (e.g. हरेक दिन or आइत - शुक्र: बिहान ९:०० - साँझ ६:००).",
    }),

    defineField({
      name: "googleMapsUrl",
      title: "Google Maps URL",
      type: "url",
      group: "contact",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
        }),
    }),

    defineField({
      name: "facebook",
      title: "Facebook URL",
      type: "url",
      group: "social",
    }),


    defineField({
      name: "instagram",
      title: "Instagram URL",
      type: "url",
      group: "social",
    }),


    defineField({
      name: "tiktok",
      title: "TikTok URL",
      type: "url",
      group: "social",
    }),








    defineField({
      name: "commercialTermsTitle",
      title: "Commercial Terms Heading",
      type: "string",
      group: "pricing",
      initialValue: "Commercial Terms & Warranty Guarantees",
    }),

    defineField({
      name: "commercialTermsTitleNe",
      title: "Commercial Terms Heading (Nepali)",
      type: "string",
      group: "pricing",
      initialValue: "व्यावसायिक सर्तहरू र वारेन्टी ग्यारेन्टी",
    }),

    defineField({
      name: "commercialTerms",
      title: "Commercial Terms",
      type: "array",
      group: "pricing",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Term Title (English)",
              type: "string",
            }),
            defineField({
              name: "titleNe",
              title: "Term Title (Nepali)",
              type: "string",
            }),
            defineField({
              name: "description",
              title: "Description (English)",
              type: "text",
              rows: 3,
            }),
            defineField({
              name: "descriptionNe",
              title: "Description (Nepali)",
              type: "text",
              rows: 3,
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "description",
            },
          },
        }),
      ],
      initialValue: [
        {
          title: "Immediate Replacement Warranty",
          titleNe: "तत्काल सट्टा वारेन्टी",
          description:
            "Any product failing within the 2-year warranty period qualifies for instant over-the-counter replacement at authorized Guru Bulbs dealers nationwide.",
          descriptionNe:
            "२ वर्षको वारेन्टी अवधिभित्र बिग्रिएको कुनै पनि उत्पादन देशभरका अधिकृत गुरु बल्ब डिलरहरूमा तत्काल साट्न सकिन्छ।",
        },
        {
          title: "VAT-Inclusive & Transparent",
          titleNe: "भ्याट समावेश र पारदर्शी",
          description:
            "All prices listed in our official rate schedule include VAT with official Government tax invoices supplied to all trade partners.",
          descriptionNe:
            "हाम्रो आधिकारिक मूल्य दर सूचीमा उल्लेखित सबै मूल्यहरूमा भ्याट समावेश छ।",
        },
        {
          title: "Nationwide Express Logistics",
          titleNe: "देशभरि द्रुत ढुवानी",
          description:
            "Orders over रु 25,000 qualify for subsidized freight to Pokhara, Biratnagar, Narayangarh, and Butwal.",
          descriptionNe:
            "रु २५,००० भन्दा बढीका अर्डरहरूमा पोखरा, विराटनगर, नारायणगढ र बुटवलका लागि विशेष ढुवानी छुट उपलब्ध छ।",
        },
      ],
    }),

    defineField({
      name: "companyProfile",
      title: "Company Profile PDF",
      type: "file",
      group: "business",
      options: {
        accept: ".pdf",
      },
    }),


    defineField({
      name: "productCatalogue",
      title: "Product Catalogue PDF",
      type: "file",
      group: "business",
      options: {
        accept: ".pdf",
      },
    }),


    defineField({
      name: "footerDescription",
      title: "Footer Description",
      type: "text",
      rows: 3,
      group: "footer",
    }),

    defineField({
      name: "footerDescriptionNe",
      title: "Footer Description (Nepali)",
      type: "text",
      rows: 3,
      group: "footer",
    }),

    defineField({
      name: "aboutDescription",
      title: "About Us Description",
      type: "array",
      of: [{ type: "block" }],
   }),


    defineField({
      name: "copyright",
      title: "Copyright Text",
      type: "string",
      group: "footer",
      description:
        "Example: © 2026 Company Name. All rights reserved.",
    }),


    defineField({
      name: "cookieConsentTitle",
      title: "Cookie Banner Title",
      type: "string",
      group: "cookies",
      description: "Example: We Value Your Privacy & Lighting Experience",
    }),

    defineField({
      name: "cookieConsentDescription",
      title: "Cookie Banner Description",
      type: "text",
      rows: 3,
      group: "cookies",
      description: "Example: We use essential cookies to keep our catalog running smoothly and optional analytics cookies to improve your lighting browsing experience.",
    }),

    defineField({
      name: "essentialCookiesLabel",
      title: "Essential Cookies Button Label",
      type: "string",
      group: "cookies",
      description: "Default: Essential Only",
    }),

    defineField({
      name: "acceptAllCookiesLabel",
      title: "Accept All Cookies Button Label",
      type: "string",
      group: "cookies",
      description: "Default: Accept All",
    }),

    defineField({
      name: "privacyPolicyUrl",
      title: "Privacy Policy URL",
      type: "string",
      group: "cookies",
      description: "Link to privacy policy page (e.g. /privacy-policy)",
    }),

    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "seo",
      group: "seo",
    }),
  ],


  preview: {
    prepare() {
      return {
        title: "Website Settings",
      };
    },
  },

});