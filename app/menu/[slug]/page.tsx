import { DetailPage, detailMetadata, detailParams } from "@/components/common/DetailPage";


export function generateStaticParams() {
  return detailParams("menu");
}

export async function generateMetadata({ params }: PageProps<"/menu/[slug]">) {
  return detailMetadata("menu", (await params).slug);
}

export default async function Page({ params }: PageProps<"/menu/[slug]">) {
  return <DetailPage kind="menu" slug={(await params).slug} />;
}

