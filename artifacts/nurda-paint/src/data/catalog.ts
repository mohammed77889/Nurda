export type Product = {
  slug: string;
  name: string;
  family: string;
  brand: string;
  image?: string;
  sourceUrl: string;
  imageSourceUrl?: string;
};

export type ProductFamily = {
  slug: string;
  name: string;
  sourceUrl: string;
};

const permolitProducts = "https://www.permolitboya.com.tr/en/products";
const permomaxProducts =
  "https://www.permolitboya.com.tr/en/urunler/permomax-group-of-products";
const interiorProducts =
  "https://www.permolitboya.com.tr/en/urunler/water-based-interior-paints";
const exteriorProducts =
  "https://www.permolitboya.com.tr/en/urunler/water-based-exterior-paints";
const sprayProducts =
  "https://www.permolitboya.com.tr/en/urunler/spray-paints";
const akcalıSprayProducts =
  "https://akcalisprey.com.tr/product-category/akcali-sprey-boya/";
const motipTechnicalSprays =
  "https://www.motip.com/en-en/automotive-products/technical-sprays";

export const families: ProductFamily[] = [
  { slug: "permomax-series", name: "Permomax Series", sourceUrl: permomaxProducts },
  {
    slug: "water-based-interior-paints",
    name: "Water Based Interior Paints",
    sourceUrl: interiorProducts,
  },
  {
    slug: "water-based-exterior-paints",
    name: "Water Based Exterior Paints",
    sourceUrl: exteriorProducts,
  },
  {
    slug: "ceiling-paints",
    name: "Ceiling Paints",
    sourceUrl: permolitProducts,
  },
  {
    slug: "permolife-series",
    name: "Permolife Series",
    sourceUrl: permolitProducts,
  },
  {
    slug: "synthetic-paints",
    name: "Synthetic Paints",
    sourceUrl: permolitProducts,
  },
  {
    slug: "auxiliary-products",
    name: "Auxiliary Products",
    sourceUrl: permolitProducts,
  },
  { slug: "wood-protectors", name: "Wood Protectors", sourceUrl: permolitProducts },
  {
    slug: "binders-and-primers",
    name: "Binders and Primers",
    sourceUrl: permolitProducts,
  },
  {
    slug: "insulation-materials-and-colorant",
    name: "Insulation Materials and Colorant",
    sourceUrl: permolitProducts,
  },
  { slug: "special-paints", name: "Special Paints", sourceUrl: permolitProducts },
  { slug: "spray-paints", name: "Spray Paints", sourceUrl: sprayProducts },
  {
    slug: "technical-sprays",
    name: "Technical Sprays",
    sourceUrl: motipTechnicalSprays,
  },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function product(
  family: string,
  name: string,
  sourceUrl: string,
  imageSourceUrl?: string,
  options: { brand?: string; slug?: string } = {},
): Product {
  const slug = options.slug ?? slugify(name);
  return {
    slug,
    name,
    family,
    brand: options.brand ?? "Permolit",
    sourceUrl,
    ...(imageSourceUrl
      ? {
          image: `/images/product-${slug}.webp`,
          imageSourceUrl,
        }
      : {}),
  };
}

export const products: Product[] = [
  product(
    "permomax-series",
    "Permomax Antibacterial Matt Interior Paint",
    "https://www.nurda.com/en/urun/permomax-antibakteriyel-mat-ic-cephe-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permomax-antibakteriyel-mat-ic-cephe-boyasi-permolit-boya.png",
    { slug: "permomax-matt-interior-paint" },
  ),
  product(
    "permomax-series",
    "Permomax Satin Matt Interior Paint",
    "https://www.permolitboya.com.tr/en/urun/permomax-satin-matt-interior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2020/03/Permomax-Ipek-mat-1-1.png",
  ),
  product(
    "permomax-series",
    "Permomax Vual Silk Matt Interior Paint",
    "https://www.nurda.com/en/urun/permomax-vual-ipek-mat-ic-cephe-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permomax-vual-ipek-mat-ic-cephe-boyasi-permolit-boya.png",
  ),
  product(
    "permomax-series",
    "Permomax Vual Silicone Matt Interior Paint",
    "https://www.permolitboya.com.tr/en/urun/permomax-vual-silicone-matt-interior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2025/02/Permomax-Silikonlu-Mat.png",
  ),
  product(
    "permomax-series",
    "Permomax Ceiling Paint",
    "https://www.permolitboya.com.tr/en/urun/permomax-ceiling-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2020/03/Permomax-Tavan-1.png",
  ),
  product(
    "permomax-series",
    "Permomax Elastomeric Exterior Paint",
    "https://www.nurda.com/en/urun/permomax-elastomerik-dis-cephe-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/elastomerik.webp",
  ),
  product(
    "permomax-series",
    "Permomax Silicone Matt Exterior Paint",
    "https://www.permolitboya.com.tr/en/urun/permomax-silicone-matt-exterior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2021/02/Permomax-Silikonlu-Mat-Dis-Cephe.png",
  ),
  product(
    "permomax-series",
    "Permomax Silicone Semi-Matt Exterior Paint",
    "https://www.permolitboya.com.tr/en/urun/permomax-silicone-semi-matt-exterior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/07/Permomax-Silikonlu-Yari-Mat-Dis-Cephe.png",
  ),
  product(
    "permomax-series",
    "Permomax Universal Interior and Exterior Primer",
    "https://www.permolitboya.com.tr/en/urun/permomax-universal-interior-and-exterior-primer/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2022/04/permomax-universal-768x768-1.png",
  ),

  product(
    "water-based-interior-paints",
    "Permosil Matt Silicone Interior Paint",
    "https://www.permolitboya.com.tr/en/urun/permosil-matt-silicone-interior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/06/permosil-silikonlu-ic-cephe.png",
  ),
  product(
    "water-based-interior-paints",
    "PermoVarak Decorative Foil Wall Paint",
    "https://www.permolitboya.com.tr/en/urun/permovarak-decorative-foil-wall-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2023/06/PermoVarak.png",
  ),
  product(
    "water-based-interior-paints",
    "Permosil Silk Matt Silicone Interior Paint",
    "https://www.nurda.com/en/urun/permosil-silikonlu-ipek-mat-ic-cephe-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permosil-silikonlu-ipek-mat-ic-cephe-boyasi-permolit-boya.png",
  ),
  product(
    "water-based-interior-paints",
    "Permoplast Acrylic Interior Paint",
    "https://www.permolitboya.com.tr/en/urun/permoplast-acrylic-interior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/06/plastik-ic-cephe.png",
  ),
  product(
    "water-based-interior-paints",
    "Permoplus Silicone Matt Interior Paint",
    "https://www.permolitboya.com.tr/en/urun/permoplus-silicone-matt-interior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2021/11/permoplus-silikonlu.png",
  ),
  product(
    "water-based-interior-paints",
    "Permoplus Matt Interior Paint",
    "https://www.permolitboya.com.tr/en/urun/permoplus-matt-interior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2020/04/mat-ic-cephe.png",
  ),
  product(
    "water-based-interior-paints",
    "Duvart Marble Effect Interior Paint",
    "https://www.permolitboya.com.tr/en/urun/duvart-marble-effect-interior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/06/duvart-mermer-duvar.png",
  ),
  product(
    "water-based-interior-paints",
    "Duvart Pearlescent Interior Paint",
    "https://www.permolitboya.com.tr/en/urun/duvart-pearlescent-interior-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/06/duvart-sedef-dekoratif.png",
  ),
  product(
    "water-based-interior-paints",
    "Duvart Stropiyer Paint",
    "https://www.nurda.com/urun/duvart-stropiyer-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/duvart-stropiyer-boyasi-permolit-boya.png",
    { slug: "duvart-plasterboard-paint" },
  ),

  product(
    "water-based-exterior-paints",
    "Permosil Silicone Exterior Paint",
    "https://www.nurda.com/en/urun/permosil-silikonlu-dis-cephe-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permosil-silikonlu-dis-cephe-boyasi-permolit-boya.png",
  ),
  product(
    "water-based-exterior-paints",
    "Permo Akril Acrylic Exterior Paint",
    "https://www.nurda.com/en/urun/permo-akril-akrilik-dis-cephe-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permo-akril-akrilik-dis-cephe-boyasi-permolit-boya.png",
  ),
  product(
    "water-based-exterior-paints",
    "Permokot Rubber Textured Exterior Coating",
    "https://www.permolitboya.com.tr/en/urun/permokot-rubber-textured-exterior-coating/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/06/permokit.png",
  ),

  product(
    "ceiling-paints",
    "Permoplus Ceiling Paint",
    "https://www.nurda.com/en/urun/permoplus-tavan-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permoplus-tavan-boyasi-permolit-boya.png",
  ),
  product(
    "ceiling-paints",
    "Permolit Pure White Ceiling Paint",
    "https://www.permolitboya.com.tr/en/urun/permolit-pure-white-ceiling-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/06/permolit-tavan.png",
  ),

  product(
    "permolife-series",
    "Permolife Water Based Covering Wood Primer",
    "https://www.nurda.com/en/urun/permolife-su-bazli-ortucu-ahsap-astari/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permolife-su-bazli-ortucu-ahsap-astari-permolit-boya.png",
  ),
  product(
    "permolife-series",
    "Permolife Water-Based Panel Door Paint",
    "https://www.nurda.com/en/urun/permolife-su-bazli-amerikan-kapi-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permolife-su-bazli-amerikan-kapi-boyasi-permolit-boya.png",
  ),
  product(
    "permolife-series",
    "Permolife Water-Based Wood Varnish",
    "https://www.nurda.com/en/urun/permolife-su-bazli-ahsap-vernigi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permolife-su-bazli-ahsap-vernigi-permolit-boya.png",
  ),

  product(
    "synthetic-paints",
    "Grafite Special Metallic Paint",
    "https://www.permolitboya.com.tr/en/urun/grafite-special-metallic-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/05/grafite-1.png",
  ),
  product(
    "synthetic-paints",
    "Akçalı Sülyen Red Lead Paint",
    "https://www.permolitboya.com.tr/en/urun/akcali-sulyen-red-lead-paint/",
    undefined,
    { brand: "Akçalı" },
  ),
  product(
    "synthetic-paints",
    "Monotip Antirust, Primer And Topcoat Metal Paint (Semi Matt)",
    "https://www.nurda.com/urun/monotip-antipas-yari-mat/",
    "https://www.nurda.com/wp-content/uploads/2023/01/monotip-antipas-yari-mat-permolit-boya.png",
  ),

  product(
    "auxiliary-products",
    "Permolit Wooden Handle Super Cutting-In Brush",
    "https://www.nurda.com/en/urun/permolit-ahsap-sapli-super-kestirme-fircasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permolit-ahsap-sapli-super-kestirme-fircasi-permolit-boya.png",
    { slug: "permolit-wooden-handle-wall-paint-brush" },
  ),
  product(
    "auxiliary-products",
    "Permolit Pratic Awning",
    "https://www.permolitboya.com.tr/en/urun/permolit-pratic-awning/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2018/03/branda.png",
  ),
  product(
    "auxiliary-products",
    "Permolit Microfibre Interior and Exterior Roller",
    "https://www.nurda.com/en/urun/permolit-mikrofiber-ic-ve-dis-cephe-rulo/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permolit-mikrofiber-ic-ve-dis-cephe-rulo-permolit-boya.png",
  ),

  product(
    "wood-protectors",
    "Permocila Parquet Lacquer",
    "https://www.nurda.com/en/urun/permocila-parke-cam-cila/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permocila-parke-cam-cila-permolit-boya.png",
  ),
  product(
    "wood-protectors",
    "Permotik Teak Oil",
    "https://www.nurda.com/en/urun/permotik-koruyucu-tik-yagi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permotik-koruyucu-tik-yagi-permolit-boya.png",
  ),
  product(
    "wood-protectors",
    "Permosel Cellulosic Filler Varnish",
    "https://www.nurda.com/en/urun/permosel-selulozik-dolgu-vernigi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permosel-selulozik-dolgu-vernigi-permolit-boya.png",
  ),

  product(
    "binders-and-primers",
    "Permokapar Interior Covering Primer",
    "https://www.nurda.com/en/urun/permokapar-ic-cephe-ortucu-astar/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permokapar-ic-cephe-ortucu-astar-permolit-boya.png",
  ),
  product(
    "binders-and-primers",
    "Permobinder Acrylic Concentrated Primer",
    "https://www.nurda.com/en/urun/permobinder-akrilik-emulsiyon-esasli-konsantre-astar/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permobinder-akrilik-emulsiyon-esasli-konsantre-astar.png",
  ),
  product(
    "binders-and-primers",
    "Permogren Grained Exterior Primer",
    "https://www.nurda.com/en/urun/permogren-grenli-dis-cephe-astari/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permogren-grenli-dis-cephe-astari-permolit-boya.png",
  ),

  product(
    "insulation-materials-and-colorant",
    "Permodur Waterproof Insulation Coating",
    "https://www.nurda.com/en/urun/permodur-sivi-plastik-izolasyon-kaplamasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permodur-sivi-plastik-izolasyon-kaplamasi-permolit-boya.png",
  ),
  product(
    "insulation-materials-and-colorant",
    "Permodur Fiber-Reinforced Waterproof Insulation Coating",
    "https://www.nurda.com/en/urun/permodur-elyafli-sivi-plastik-izolasyon-kaplamasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permodur-elyafli-sivi-plastik-izolasyon-kaplamasi-permolit-boya.png",
  ),
  product(
    "insulation-materials-and-colorant",
    "Permokolor Universal Colorant",
    "https://www.nurda.com/en/urun/permokolor-universal-renklendirici/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permokolor-universal-renklendirici-permolit-boya.png",
  ),

  product(
    "special-paints",
    "Permoyol Water-Based Road Marking Paint",
    "https://www.nurda.com/en/urun/permoyol-su-bazli-yol-cizgi-boyasi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permoyol-su-bazli-yol-cizgi-boyasi-permolit-boya.png",
  ),
  product(
    "special-paints",
    "Water Based Fire Retardant Paint",
    "https://www.nurda.com/en/urun/su-bazli-yangin-geciktirici-boya/",
    "https://www.nurda.com/wp-content/uploads/2023/01/su-bazli-yangin-geciktirici-boya-permolit-boya.png",
  ),
  product(
    "special-paints",
    "Permolit Multi-Surface Acrylic Paint",
    "https://www.nurda.com/en/urun/permolit-multi-surface-akrilik-boya/",
    "https://www.nurda.com/wp-content/uploads/2023/01/permolit-multi-surface-akrilik-boya-permolit-boya.png",
  ),

  product(
    "spray-paints",
    "Vual Spray Paint",
    "https://www.permolitboya.com.tr/en/urun/vual-spray-paint/",
    "https://www.permolitboya.com.tr/wp-content/uploads/2024/11/Vual-Sprey-Yesil.png",
  ),
  product(
    "spray-paints",
    "Akçalı Spray Paint",
    "https://www.nurda.com/urun/akcali-sprey-boya/",
    "https://www.nurda.com/wp-content/uploads/2023/01/akcali-sprey-boya-permolit-boya.png",
    { brand: "Akçalı" },
  ),
  product(
    "spray-paints",
    "Carat Spray Paint",
    "https://www.nurda.com/en/urun/carat-spray-paint/",
    "https://www.nurda.com/wp-content/uploads/2023/01/carat-sprey-boya-permolit-boya.png",
    { brand: "MOTIP" },
  ),

  product(
    "technical-sprays",
    "MOTIP Stainless Steel Care Spray",
    "https://www.nurda.com/urun/motip-paslanmaz-bakim-spreyi/",
    "https://www.nurda.com/wp-content/uploads/2023/01/motip-paslanmaz-bakim-spreyi-permolit-boya.png",
    { slug: "motip-stainless-steel-cleaner", brand: "MOTIP" },
  ),
  product(
    "technical-sprays",
    "MOTIP Wheel Protect Wax",
    "https://www.nurda.com/urun/motip-jant-koruyucu/",
    "https://www.nurda.com/wp-content/uploads/2023/01/motip-jant-koruyucu-permolit-boya.png",
    { brand: "MOTIP" },
  ),
  product(
    "technical-sprays",
    "MOTIP Textile Cleaner",
    "https://www.nurda.com/urun/motip-tekstil-temizleyici/",
    "https://www.nurda.com/wp-content/uploads/2023/01/motip-tekstil-temizleyici-permolit-boya.png",
    { brand: "MOTIP" },
  ),
];

export const officialSources = {
  permolitProducts,
  permolitPermomax: permomaxProducts,
  permolitInterior: interiorProducts,
  permolitExterior: exteriorProducts,
  permolitSprays: sprayProducts,
  akcalıSpray: akcalıSprayProducts,
  motipTechnicalSprays,
  akcalıColourChart:
    "https://akcalisprey.com.tr/wp-content/uploads/cpg/akcali-sprey-boya-renk-kartelasi-6676322-tr-e740097a47.pdf",
};
