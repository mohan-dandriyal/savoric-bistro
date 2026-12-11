import type { Metadata } from "next";
import { Fragment } from "react";

import BlockView from "./Blocks";
import Breadcrumb from "./Breadcrumb";
import { pages, resolveBlock, restaurant as data, routeLabels } from "./restaurant-content";
import RestaurantPageSections from "@/components/sections/pages/RestaurantPageSections";

export function pageMetadata(route: string): Metadata {
  return {
    title: routeLabels[route],
    description: pages[route]?.intro ?? data.header.imageAlt,
  };
}

export function RestaurantPage({ route }: { route: string }) {
  const page = pages[route];

  return (
    <>
      <Breadcrumb title={routeLabels[route]} image={page.hero} text={page.intro} />
      {page.blocks.map((block, index) => (
        <Fragment key={index}>
          {block.kind === "slot" ? 
          <RestaurantPageSections route={route} /> :
           <BlockView block={resolveBlock(block)} />}
        </Fragment>
      ))}
    </>
  );
}

export default RestaurantPage;
