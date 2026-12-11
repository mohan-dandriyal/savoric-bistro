import template from "@/data/template.json";
import type { ArticleBody, Block, HeaderData, LinkItem, PageContent } from "@/types/template.type";

const { common, categories } = template;
const { sections } = categories.Fixaro;
const pageContent = sections.PageContent.variants.FixaroPageContent1;
const sharedBlocks = sections.SharedBlocks.variants.FixaroSharedBlocks1;

export const photos = common.media;
export const home = common.home;
export const ui = common.copy;
export const detail = sections.Detail.variants.FixaroDetail1;
export const articles: Record<string, ArticleBody> = sections.ArticleBodies.variants.FixaroArticleBodies1;
export const pages = pageContent as Record<string, PageContent>;
const shared = sharedBlocks as Record<string, Block>;

export function resolveBlock(block: PageContent["blocks"][number]): Block {
  return block.kind === "shared" ? shared[block.key] : block;
}

export const whyChooseUs = shared.whyChooseUs;
export const houseStats = shared.houseStats;

export const restaurant = {
  header: common.Header.variants.FixaroHeader1 as HeaderData,
  footer: common.Footer.variants.Footer,
  hero: sections.HeroSlider.variants.FixaroHeroSlider1,
  about: sections.AboutUs.variants.FixaroAboutUs1,
  dishes: sections.ServicesGridSection.variants.FixaroServicesGridSection1.services.map(({ detailContent, ...dish }) => ({
    ...dish,
    fullDescription: detailContent.description1,
  })),
  signature: sections.ServiceSlider.variants.FixaroServiceSlider1,
  booking: sections.CallToAction.variants.FixaroCallToAction1,
  reviews: sections.TestimonialsGrid.variants.FixaroTestimonialsGrid1,
  chefs: sections.TeamSlider.variants.FixaroTeamSlider1,
  journal: sections.Blogs.variants.FixaroBlogs1,
  gallery: sections.PhotoGallery.variants.FixaroPhotoGallery1,
  faq: sections.FaqSection.variants.FixaroFaqSection1,
  reservation: sections.BookRepair.variants.FixaroBookRepair1,
  contact: sections.ContactSection.variants.FixaroContact1,
  policies: {
    "privacy-policy": sections.LegalContent.variants.FixaroPrivacyPolicy,
    terms: sections.LegalContent.variants.FixaroTermsConditions,
    "cookie-policy": sections.LegalContent.variants.FixaroWarrantyPolicy,
  },
  setMenus: sections.RepairProcess.variants.FixaroRepairProcess1,
  offers: sections.OurExpertise.variants.FixaroOurExpertise1,
  missing: common.NotFound,
  banner: common.breadcrumbs.AboutBreadcrumb.bgImage,
};

const { address, phoneLines, email, workingHours } = restaurant.footer.middleSection;
const phone = phoneLines[0] ?? "";
export const contactInfo = { address, phone, email, hours: workingHours };
export const phoneLink = `tel:${phone.replace(/[^+\d]/g, "")}`;

export const routeLabels: Record<string, string> = Object.fromEntries([
  ...restaurant.header.navLinks.flatMap<LinkItem>((item) => item.subLinks ?? [item]),
  ...restaurant.footer.bottomSection.bottomLinks,
  { url: "/reservation", label: common.breadcrumbs.BookRepairBreadcrumb.title },
].map(({ url, label }) => [url?.slice(1) ?? "", label]));
