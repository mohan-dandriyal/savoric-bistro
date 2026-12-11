import { Suspense } from "react";
import { DetailPage, detailMetadata, detailParams } from "@/components/common/DetailPage";


export function generateStaticParams() {
  return detailParams("chef");
}

export async function generateMetadata({ params }: PageProps<"/chef/[slug]">) {
  return detailMetadata("chef", (await params).slug);
}

export default function Page({ params }: PageProps<"/chef/[slug]">) {
  return <Suspense fallback={null}><ChefDetail params={params} /></Suspense>;
}

async function ChefDetail({ params }: Pick<PageProps<"/chef/[slug]">, "params">) {
  return <DetailPage kind="chef" slug={(await params).slug} />;
}

