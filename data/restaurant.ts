import template from "@/data/template.json";
import type { HeaderData, LinkItem } from "@/types/template.type";

const { common, categories } = template;
const { sections } = categories.Fixaro;

export const restaurant = {
  header: sections.Header.variants.FixaroHeader1 as HeaderData,
  footer: common.Footer,
  hero: sections.HeroSlider.variants.FixaroHeroSlider1,
  about: sections.AboutUs.variants.FixaroAboutUs1,
  dishes: sections.ServicesGridSection.variants.FixaroServicesGridSection1.services.map((dish) => ({ ...dish, fullDescription: dish.detailContent.description1 })),
  signature: { ...sections.ServiceSlider.variants.FixaroServiceSlider1, services: sections.ServiceSlider.variants.FixaroServiceSlider1.services.map((dish) => ({ ...dish, fullDescription: dish.detailContent.description1 })) },
  experiences: sections.WhyChooseUs.variants.FixaroWhyChooseUs1,
  booking: sections.CallToAction.variants.FixaroCallToAction1,
  reviews: sections.TestimonialsGrid.variants.FixaroTestimonialsGrid1,
  chefs: sections.TeamSlider.variants.FixaroTeamSlider1,
  journal: sections.Blogs.variants.FixaroBlogs1,
  articles: Object.values(sections.BlogDetailContent.variants),
  gallery: sections.PhotoGallery.variants.FixaroPhotoGallery1,
  faq: sections.FaqSection.variants.FixaroFaqSection1,
  reservation: sections.BookRepair.variants.FixaroBookRepair1,
  contact: sections.ContactSection.variants.FixaroContact1,
  policies: {
    "privacy-policy": sections.LegalContent.variants.FixaroPrivacyPolicy,
    terms: sections.LegalContent.variants.FixaroTermsConditions,
    "cookie-policy": sections.LegalContent.variants.FixaroWarrantyPolicy,
  },
  press: sections.PartnerSlider.variants.FixaroPartnerSlider1,
  setMenus: sections.RepairProcess.variants.FixaroRepairProcess1,
  offers: sections.OurExpertise.variants.FixaroOurExpertise1,
  missing: sections.NotFoundSection.variants.FixaroNotFound1,
  banner: common.breadcrumbs.AboutBreadcrumb.bgImage,
};

export const routeLabels: Record<string, string> = Object.fromEntries([
  ...restaurant.header.navLinks.flatMap<LinkItem>((item) => item.subLinks ?? [item]),
  ...restaurant.footer.bottomSection.bottomLinks,
  { url: "/reservation", label: common.breadcrumbs.BookRepairBreadcrumb.title },
].map(({ url, label }) => [url?.slice(1) ?? "", label]));




