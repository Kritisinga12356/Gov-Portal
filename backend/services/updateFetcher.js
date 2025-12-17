// backend/services/updateFetcher.js

import axios from "axios";
import * as cheerio from "cheerio";
import Resource from "../models/Resource.js";
import ResourceUpdate from "../models/ResourceUpdate.js";

/**
 * सारे active resources जिनका sourceType manual नहीं है,
 * उनके लिए updates fetch करेगा.
 */
export const fetchUpdatesForAllResources = async () => {
  const resources = await Resource.find({
    isActive: true,
    sourceType: { $ne: "manual" }
  });

  for (const r of resources) {
    try {
      if (r.sourceType === "rss") {
        await fetchFromRss(r);
      } else if (r.sourceType === "api") {
        await fetchFromApi(r);
      } else if (r.sourceType === "html-scrape") {
        await fetchFromHtml(r);
      }
    } catch (err) {
      console.error("Failed to fetch for resource:", r.title, err.message);
    }
  }
};

/**
 * RSS feed से updates (basic version)
 */
const fetchFromRss = async (resource) => {
  if (!resource.sourceUrl) return;

  const res = await axios.get(resource.sourceUrl);
  const xml = res.data;

  const items = xml.split("<item>").slice(1);

  for (const item of items.slice(0, 10)) {
    const titleMatch =
      item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/) ||
      item.match(/<title>(.*?)<\/title>/);
    const linkMatch = item.match(/<link>(.*?)<\/link>/);
    const pubDateMatch = item.match(/<pubDate>(.*?)<\/pubDate>/);

    const title = titleMatch ? titleMatch[1].trim() : "";
    const link = linkMatch ? linkMatch[1].trim() : resource.url;
    const publishedAt = pubDateMatch ? new Date(pubDateMatch[1]) : new Date();

    if (!title) continue;

    const exists = await ResourceUpdate.findOne({
      resource: resource._id,
      title
    });
    if (exists) continue;

    const nextNumber = (resource.latestUpdateId || 0) + 1;

    await ResourceUpdate.create({
      resource: resource._id,
      title,
      summary: "",
      link,
      publishedAt,
      updateNumber: nextNumber
    });

    resource.latestUpdateId = nextNumber;
    resource.lastUpdatedFromPortal = new Date();
    await resource.save();
  }
};

/**
 * JSON API से fetch (मान लो API से array आता है)
 */
const fetchFromApi = async (resource) => {
  if (!resource.sourceUrl) return;

  const res = await axios.get(resource.sourceUrl);
  const items = Array.isArray(res.data) ? res.data : res.data.items || [];

  for (const item of items.slice(0, 10)) {
    const title = item.title || item.name;
    if (!title) continue;

    const link = item.link || item.url || resource.url;
    const publishedAt = item.publishedAt ? new Date(item.publishedAt) : new Date();

    const exists = await ResourceUpdate.findOne({
      resource: resource._id,
      title
    });
    if (exists) continue;

    const nextNumber = (resource.latestUpdateId || 0) + 1;

    await ResourceUpdate.create({
      resource: resource._id,
      title,
      summary: item.summary || "",
      link,
      publishedAt,
      updateNumber: nextNumber
    });

    resource.latestUpdateId = nextNumber;
    resource.lastUpdatedFromPortal = new Date();
    await resource.save();
  }
};

/**
 * HTML scraping – अभी generic version
 * बाद में per‑site selector को tweak कर सकते हैं.
 */
const fetchFromHtml = async (resource) => {
  if (!resource.sourceUrl) return;

  const res = await axios.get(resource.sourceUrl);
  const html = res.data;
  const $ = cheerio.load(html);

  let items = [];

  // 1) अगर page में "whats-new" जैसा section हो
  if ($(".whats-new a").length) {
    items = $(".whats-new a").slice(0, 10);
  } else if ($("section#whats-new a").length) {
    items = $("section#whats-new a").slice(0, 10);
  } else {
    // 2) fallback: बड़े text वाले links (menu/footer को छोड़कर)
    items = $("a")
      .filter((_, el) => {
        const text = $(el).text().trim();
        return text && text.length > 20;
      })
      .slice(0, 10);
  }

  for (let i = 0; i < items.length; i++) {
    const el = items[i];
    const title = $(el).text().trim();
    if (!title) continue;

    const href = $(el).attr("href");
    const link = href?.startsWith("http")
      ? href
      : new URL(href || "", resource.sourceUrl).toString();

    const exists = await ResourceUpdate.findOne({
      resource: resource._id,
      title
    });
    if (exists) continue;

    const nextNumber = (resource.latestUpdateId || 0) + 1;

    await ResourceUpdate.create({
      resource: resource._id,
      title,
      summary: "",
      link,
      publishedAt: new Date(),
      updateNumber: nextNumber
    });

    resource.latestUpdateId = nextNumber;
    resource.lastUpdatedFromPortal = new Date();
    await resource.save();
  }
};
