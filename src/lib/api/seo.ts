import { apiClient } from "./client";
import type { BeResponse } from "./base";
import type {
  Article,
  ArticlePage,
  ArticleTagCount,
  ContentPage,
  ListingFacts,
  PublicSeoSettings,
  RedirectTarget,
  SitemapEntries,
  SitemapProduct,
  VehicleCategoryLanding,
  VehicleLanding,
} from "@/types/seo";

export const getPublicSeo = async () => {
  const { data } = await apiClient.get<BeResponse<PublicSeoSettings>>("/seo/public/settings");
  return data;
};

export const listArticles = async (page = 1, tag?: string) => {
  const { data } = await apiClient.get<BeResponse<ArticlePage>>("/seo/public/articles", {
    params: { page, ...(tag && { tag }) },
  });
  return data;
};

export const listArticleTags = async () => {
  const { data } = await apiClient.get<BeResponse<ArticleTagCount[]>>("/seo/public/articles/tags");
  return data;
};

export const getArticle = async (slug: string) => {
  const { data } = await apiClient.get<BeResponse<Article>>(`/seo/public/articles/${encodeURIComponent(slug)}`);
  return data;
};

export const getPage = async (slug: string) => {
  const { data } = await apiClient.get<BeResponse<ContentPage>>(`/seo/public/pages/${encodeURIComponent(slug)}`);
  return data;
};

export const resolveRedirect = async (path: string) => {
  const { data } = await apiClient.get<BeResponse<RedirectTarget | null>>("/seo/public/redirect", { params: { path } });
  return data;
};

export const getSitemapEntries = async () => {
  const { data } = await apiClient.get<BeResponse<SitemapEntries>>("/seo/public/sitemap");
  return data;
};

export const getSitemapProducts = async (page: number) => {
  const { data } = await apiClient.get<BeResponse<SitemapProduct[]>>("/seo/public/sitemap/products", { params: { page } });
  return data;
};

export const getVehicleLandings = async () => {
  const { data } = await apiClient.get<BeResponse<VehicleLanding[]>>("/seo/public/vehicles");
  return data;
};

export const getVehicleCategories = async () => {
  const { data } = await apiClient.get<BeResponse<VehicleCategoryLanding[]>>("/seo/public/vehicle-categories");
  return data;
};

export interface ListingFactsParams {
  make?: string;
  model?: string;
  category?: string;
}

export const getListingFacts = async (params: ListingFactsParams) => {
  const { data } = await apiClient.get<BeResponse<ListingFacts>>("/seo/public/listing-facts", { params });
  return data;
};
