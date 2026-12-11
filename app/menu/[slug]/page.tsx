import { Suspense } from "react";
import { DetailPage, detailMetadata, detailParams } from "@/components/common/DetailPage";


export function generateStaticParams() {
  return detailParams("menu");
}

export async function generateMetadata({ params }: PageProps<"/menu/[slug]">) {
  return detailMetadata("menu", (await params).slug);
}

export default function Page({ params }: PageProps<"/menu/[slug]">) {
  return <Suspense fallback={null}><MenuDetail params={params} /></Suspense>;
}

async function MenuDetail({ params }: Pick<PageProps<"/menu/[slug]">, "params">) {
  return <DetailPage kind="menu" slug={(await params).slug} />;
}

