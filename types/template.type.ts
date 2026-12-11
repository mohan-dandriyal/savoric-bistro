export interface TopBarData {
  phone?: string;
  phoneIcon?: string;
  email?: string;
  emailIcon?: string;
  workingHours?: string;
  workingHoursIcon?: string;
  socialTitle?: string;
  socialLinks?: {
    id: string;
    icon: string;
    url: string;
  }[];
}

export interface LinkItem {
  id: string;
  label: string;
  url?: string;
  subLinks?: {
    id: string;
    label: string;
    url: string;
  }[];
}

export interface HeaderData {
  image: string;
  imageAlt: string;
  navLinks: LinkItem[];
  contactBox?: {
    title: string;
    phone: string;
    icon: string;
  };
  contactButton?: {
    text: string;
    url: string;
    icon?: string;
  };
}

export interface BreadcrumbPath {
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  paths: BreadcrumbPath[];
  bgImage: string;
}

export interface HeroSlide {
  id: string;
  bgImage: string;
  subtitleText: string;
  subtitleSuffix: string;
  titleLine1: string;
  titleLine2Highlight: string;
  titleLine2Text: string;
  description: string;
}

export interface HeroSliderData {
  slides: HeroSlide[];
}

export interface AboutFeature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface AboutListItem {
  id: string;
  text: string;
}

export interface AboutUsData {
  image1: string;
  image2: string;
  experienceYears: string;
  experienceText1: string;
  experienceText2: string;
  subtitle: string;
  title: string;
  description: string;
  features: AboutFeature[];
  listItems: AboutListItem[];
  button: {
    text: string;
    url: string;
  };
}

export interface ServiceCard {
  id: string;
  title: string;
  image: string;
  icon: string;
  linkText: string;
  linkUrl: string;
  fullDescription?: string;
  features?: string[];
  benefitImage?: string;
  detailContent?: ServiceDetailContentData;
}

export interface ServiceSliderData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  titlePart2: string;
  description: string;
  services: ServiceCard[];
}

export interface ServicesGridSectionData {
  subtitle?: string;
  titlePart1?: string;
  titleHighlight?: string;
  titlePart2?: string;
  description?: string;
  services: ServiceCard[];
}

export interface ServiceDetailSidebarData {
  servicesTitle: string;
  servicesList: {
    id: string;
    title: string;
    url: string;
  }[];
  contactBox: {
    title: string;
    subtitle: string;
    phone: string;
    email: string;
    address: string;
    buttonText: string;
    buttonUrl: string;
    licensedText: string;
    licensedSubtext: string;
  };
}

export interface ServiceDetailContentData {
  image: string;
  title: string;
  titleHighlight?: string;
  description1: string;
  description2: string;
  features: string[];
  bottomCards: {
    id: string;
    icon: string;
    title: string;
    description: string;
  }[];
}


export interface WhyChooseUsFeature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface WhyChooseUsData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  titlePart2: string;
  description: string;
  features: WhyChooseUsFeature[];
  buttonText: string;
  buttonLink: string;
  images: {
    main: string;
    gridTop: string;
    gridBottomLeft: string;
    gridBottomRight: string;
  };
}

export interface PartnerBrand {
  id: string;
  name: string;
  image: string;
}

export interface PartnerSliderData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  description: string;
  bgImage: string;
  brands: PartnerBrand[];
}

export interface CallToActionData {
  titlePart1: string;
  titleHighlight: string;
  titlePart2: string;
  description: string;
  bgImage: string;
  phone: string;
  phoneIcon: string;
  buttonText: string;
  buttonLink: string;
}

export interface CounterItem {
  id: string;
  icon: string;
  number: number;
  label: string;
}

export interface CounterData {
  counters: CounterItem[];
}

export interface SocialLink {
  id: string;
  icon: string;
  url: string;
}

export interface TeamSkill {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  roleBadge?: string;
  image: string;
  experience?: string;
  about?: string;
  email?: string;
  phone?: string;
  location?: string;
  socialLinks?: SocialLink[];
  skills?: TeamSkill[];
}

export interface TeamSliderData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  titlePart2: string;
  description: string;
  members: TeamMember[];
}

export interface BlogItem {
  id: string;
  date: string;
  image: string;
  category: string;
  categoryIcon: string;
  title: string;
  excerpt: string;
  linkText: string;
  linkUrl: string;
}

export interface BlogsData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  titlePart2: string;
  description: string;
  blogs: BlogItem[];
  viewAllText?: string;
  viewAllLink?: string;
}

export interface BlogDetailData {
  blog: {
    id: string;
    image: string;
    author: string;
    date: string;
    title: string;
    paragraphs: string[];
    blockquote: {
      text: string;
      author: string;
    };
    bottomParagraphs: string[];
  };
  sidebar: {
    recentPostsTitle: string;
    recentPosts: {
      id: string;
      title: string;
      date: string;
      image: string;
      url: string;
    }[];
    ctaBox: {
      titlePart1: string;
      titlePart2: string;
      description: string;
      buttonText: string;
      buttonUrl: string;
    };
  };
}

export interface FooterData {
  topSection: {
    callTitle: string;
    phone: string;
    callSubtext: string;
    subscribeTitle: string;
    subscribeSubtext: string;
    emailPlaceholder: string;
  };
  middleSection: {
    logo: string;
    description: string;
    socialLinks: { id: string; icon: string; url: string }[];
    exploreTitle: string;
    exploreLinks: { id: string; label: string; url: string }[];
    contactTitle: string;
    address: string;
    phoneLines: string[];
    email: string;
    workingHours: string[];
    recentPostsTitle: string;
    recentPosts: { id: string; title: string; date: string; image: string; url: string }[];
  };
  bottomSection: {
    copyright: string;
    bottomLinks: { id: string; label: string; url: string }[];
    paymentImage: string;
  };
}
export interface RepairProcessItem {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
}

export interface RepairProcessData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  description: string;
  steps: RepairProcessItem[];
  bannerIcon: string;
  bannerTitle: string;
  bannerText: string;
}

export interface OurExpertiseItem {
  id: string;
  image: string;
  title: string;
}

export interface OurExpertiseData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  items: OurExpertiseItem[];
}


export interface BookRepairBenefit {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface BookRepairData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  description: string;
  formTitle1: string;
  formTitle2: string;
  brandPlaceholder: string;
  modelPlaceholder: string;
  issuePlaceholder: string;
  conditionPlaceholder: string;
  brands: string[];
  models: string[];
  issues: string[];
  conditions: string[];
  agreeText: string;
  buttonText: string;
  whyBookTitle: string;
  whyBookBenefits: BookRepairBenefit[];
  helpTitle: string;
  helpPhone: string;
  helpEmail: string;
  helpAddress: string;
}


export interface PricingItem {
  id: string;
  icon: string;
  serviceName: string;
  estimatedCost: string;
}

export interface PricingData {
  title: string;
  infoTextPart1: string;
  infoTextPart2: string;
  tableHeaders: {
    service: string;
    cost: string;
  };
  services: PricingItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  image: string;
  text: string;
  rating: number;
  repairedDevice: string;
}

export interface TestimonialsData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  description: string;
  testimonials: TestimonialItem[];
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface GalleryVideo {
  id: string;
  thumbnail: string;
  videoUrl: string;
  title: string;
  duration: string;
}

export interface PhotoGalleryData {
  subtitle?: string;
  titlePart1?: string;
  titleHighlight?: string;
  description?: string;
  photos: GalleryImage[];
}

export interface VideoGalleryData {
  videos: GalleryVideo[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  categoryName: string;
  questions: FaqItem[];
}

export interface FaqSidebar {
  contactBox: {
    title: string;
    subtitle: string;
    buttonText: string;
    buttonUrl: string;
  };
  businessHours: {
    title: string;
    weekdays: string;
    weekdaysTime: string;
    weekend: string;
    weekendTime: string;
    emergencyText: string;
    emergencyPhone: string;
  };
}

export interface FaqData {
  subtitle?: string;
  titlePart1?: string;
  titleHighlight?: string;
  description?: string;
  categories: FaqCategory[];
  sidebar: FaqSidebar;
}

export interface LegalSection {
  id: string;
  title: string;
  content: string[];
}

export interface LegalData {
  title: string;
  lastUpdated: string;
  introBox?: {
    title: string;
    text: string;
    image: string;
  };
  sections: LegalSection[];
}

export interface NotFoundFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NotFoundData {
  errorCode: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  primaryButtonText: string;
  primaryButtonUrl: string;
  secondaryButtonText: string;
  secondaryButtonUrl: string;
  image: string;
  features: NotFoundFeature[];
}

export interface SitemapLink {
  id: string;
  label: string;
  url: string;
}

export interface SitemapCategory {
  id: string;
  title: string;
  icon: string;
  links: SitemapLink[];
}

export interface SitemapData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  description: string;
  heading: string;
  links: SitemapLink[];
  categories: SitemapCategory[];
}

export interface CareerBenefit {

  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface CareerJob {
  id: string;
  title: string;
  type: string;
  location: string;
  experience: string;
  postedOn: string;
  excerpt: string;
  applyButtonText: string;
  payRange?: string;
  aboutRole: string;
  responsibilities: string[];
  requirements: string[];
  whyJoinUs: string[];
  image: string;
}

export interface CareersData {
  subtitle: string;
  titlePart1: string;
  titleHighlight: string;
  titlePart2: string;
  description: string;
  benefits: CareerBenefit[];
  openPositionsTitle: string;
  openPositionsDescription: string;
  jobs: CareerJob[];
  footerText: string;
  footerEmail: string;
  sidebar: {
    title: string;
    perks: {
      id: string;
      icon: string;
      text: string;
    }[];
    image: string;
    quote: string;
  };
}

export interface CareerDetailData {
  job: CareerJob;
  applyForm: {
    title: string;
    fields: {
      fullName: string;
      email: string;
      phone: string;
      coverLetter: string;
      resumeLabel: string;
      submitButton: string;
    };
  };
  aboutBox: {
    title: string;
    stats: {
      id: string;
      icon: string;
      value: string;
      label: string;
    }[];
  };
}

export interface ContactInfoItem {
  id: string;
  icon: string;
  title: string;
  detail1: string;
  detail2: string;
}

export interface ContactData {
  subtitle: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  contactInfoTitle: string;
  contactInfoItems: ContactInfoItem[];
  formTitle: string;
  formDescription: string;
  formPlaceholders: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  };
  formButtonText: string;
  mapBox: {
    mapEmbedUrl?: string;
    directionsUrl?: string;
    bgImage: string;
    title: string;
    address: string;
    buttonText: string;
    buttonUrl: string;
  };
}

export interface FixaroTemplateData {
  common: {
    globalUI: {
      loading: string;
      notFound: string;
    };
    breadcrumbs?: {
      AboutBreadcrumb: BreadcrumbData;
      [key: string]: BreadcrumbData;
    };
    Footer?: FooterData;
  };
  categories: {
    Fixaro: {
      templateComponents: {
        Fixaro: {
          shared: Record<string, string>;
          pages: {
            [key: string]: {
              components: {
                key: string;
                component: string;
              }[];
            };
          };
        };
      };
      sections: {
        TopBar?: {
          variants: {
            FixaroTopBar1: TopBarData;
          };
        };
        Header?: {
          variants: {
            FixaroHeader1: HeaderData;
          };
        };
        AboutBreadcrumb?: {
          variants: {
            FixaroAboutBreadcrumb1: BreadcrumbData;
          };
        };
        HeroSlider?: {
          variants: {
            FixaroHeroSlider1: HeroSliderData;
          };
        };
        AboutUs?: {
          variants: {
            FixaroAboutUs1: AboutUsData;
          };
        };
        ServiceSlider?: {
          variants: {
            FixaroServiceSlider1: ServiceSliderData;
          };
        };
        ServicesGridSection?: {
          variants: {
            FixaroServicesGridSection1: ServicesGridSectionData;
          };
        };
        ServiceDetailSidebar?: {
          variants: {
            FixaroServiceDetailSidebar1: ServiceDetailSidebarData;
          };
        };
        ServiceDetailContent?: {
          variants: {
            FixaroServiceDetailContent1: ServiceDetailContentData;
          };
        };
        WhyChooseUs?: {
          variants: {
            FixaroWhyChooseUs1: WhyChooseUsData;
          };
        };
        PartnerSlider?: {
          variants: {
            FixaroPartnerSlider1: PartnerSliderData;
          };
        };
        CallToAction?: {
          variants: {
            FixaroCallToAction1: CallToActionData;
          };
        };
        Counter?: {
          variants: {
            FixaroCounter1: CounterData;
          };
        };
        TeamSlider?: {
          variants: {
            FixaroTeamSlider1: TeamSliderData;
          };
        };
        Blogs?: {
          variants: {
            FixaroBlogs1: BlogsData;
          };
        };
        BlogDetailContent?: {
          variants: {
            [key: string]: BlogDetailData;
          };
        };
        RepairProcess?: {
          variants: {
            FixaroRepairProcess1: RepairProcessData;
          };
        };
        OurExpertise?: {
          variants: {
            FixaroOurExpertise1: OurExpertiseData;
          };
        };
        BookRepair?: {
          variants: {
            FixaroBookRepair1: BookRepairData;
          };
        };
        Pricing?: {
          variants: {
            FixaroPricing1: PricingData;
          };
        };
        TestimonialsGrid?: {
          variants: {
            FixaroTestimonialsGrid1: TestimonialsData;
          };
        };
        PhotoGallery?: {
          variants: {
            FixaroPhotoGallery1: PhotoGalleryData;
          };
        };
        VideoGallery?: {
          variants: {
            FixaroVideoGallery1: VideoGalleryData;
          };
        };
        FaqSection?: {
          variants: {
            FixaroFaqSection1: FaqData;
          };
        };
        LegalContent?: {
          variants: {
            FixaroWarrantyPolicy: LegalData;
            FixaroCancellationPolicy: LegalData;
            FixaroPrivacyPolicy: LegalData;
            FixaroTermsConditions: LegalData;
          };
        };
        NotFoundSection?: {
          variants: {
            FixaroNotFound1: NotFoundData;
          };
        };
        ContactSection?: {
          variants: {
            FixaroContact1: ContactData;
          };
        };
        CareersSection?: {
          variants: {
            FixaroCareers1: CareersData;
          };
        };
        CareerDetailContent?: {
          variants: {
            [key: string]: CareerDetailData;
          };
        };
        SitemapSection?: {
          variants: {
            FixaroSitemap1: SitemapData;
          };
        };
      };
    };
  };
}

type Heading = { label: string; title: string; em?: string; text?: string };
export type PanelItem = { title: string; text: string; photo: string; href?: string };
export type Block =
  | (Heading & { kind: "story"; body: string[]; photo: string; photo2: string; points?: string[]; action?: { text: string; href: string }; flip?: boolean })
  | (Heading & { kind: "features"; items: { icon: string; title: string; text: string }[]; dark?: boolean; photo?: string })
  | (Heading & { kind: "timeline"; items: { mark: string; title: string; text: string; photo: string }[] })
  | (Heading & { kind: "panels"; items: PanelItem[] })
  | (Heading & { kind: "steps"; items: { title: string; text: string }[]; photo: string })
  | (Heading & { kind: "faq"; items: { question: string; answer: string }[]; photo: string })
  | (Heading & { kind: "mosaic"; photos: string[] })
  | { kind: "quote"; quote: string; by: string; photo: string }
  | { kind: "stats"; items: { value: number; suffix?: string; label: string }[] }
  | (Heading & { kind: "awards"; items: { year: string; title: string; by: string }[] })
  | { kind: "slot" }
  | { kind: "cta"; title: string; em: string; text: string; photo: string; href: string; button: string };

export type PageContent = { hero: string; intro: string; blocks: (Block | { kind: "shared"; key: string })[] };

export type ArticleBody = { paragraphs: string[]; quote: string; tips: string[] };
export type Dish = { id: string; icon: string; title: string; image: string; linkText: string; linkUrl: string; fullDescription: string };
