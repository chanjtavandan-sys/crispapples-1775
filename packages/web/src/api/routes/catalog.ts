import { z } from "zod";
import { ORPCError } from "@orpc/server";
import { base } from "../__core/app";
import { CATALOG, findProduct, withAvailability } from "../data/catalog";

export const catalog = {
  list: base.handler(() => CATALOG.map((p) => withAvailability(p))),
  get: base
    .input(z.object({ slug: z.string() }))
    .handler(({ input }) => {
      const product = findProduct(input.slug);
      if (!product) throw new ORPCError("NOT_FOUND", { message: "Product not found" });
      return withAvailability(product);
    }),
};
