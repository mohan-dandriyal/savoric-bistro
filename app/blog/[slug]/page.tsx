import { DetailPage, detailMetadata, detailParams } from "@/components/common/DetailPage";


export function generateStaticParams() {
  return detailParams("blog");
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  return detailMetadata("blog", (await params).slug);
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  return <DetailPage kind="blog" slug={(await params).slug} />;
}

