import { Suspense } from "react";
import { DetailPage, detailMetadata, detailParams } from "@/components/common/DetailPage";


export function generateStaticParams() {
  return detailParams("blog");
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  return detailMetadata("blog", (await params).slug);
}

export default function Page({ params }: PageProps<"/blog/[slug]">) {
  return <Suspense fallback={null}><BlogDetail params={params} /></Suspense>;
}

async function BlogDetail({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  return <DetailPage kind="blog" slug={(await params).slug} />;
}

