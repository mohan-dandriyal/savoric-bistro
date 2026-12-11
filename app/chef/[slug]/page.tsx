import { DetailPage, detailMetadata, detailParams } from "@/components/common/DetailPage";


export function generateStaticParams() {
  return detailParams("chef");
}

export async function generateMetadata({ params }: PageProps<"/chef/[slug]">) {
  return detailMetadata("chef", (await params).slug);
}

export default async function Page({ params }: PageProps<"/chef/[slug]">) {
  return <DetailPage kind="chef" slug={(await params).slug} />;
}

