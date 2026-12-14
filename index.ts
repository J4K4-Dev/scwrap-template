import { Collection, Folder } from "@scwrap/deploy";
import hnTop from "./scrapers/hn-top.ts";
import quotes from "./scrapers/quotes.ts";

const news = Folder.make("news", [hnTop]);
export const examples = Collection.make("examples", [quotes, news]);
