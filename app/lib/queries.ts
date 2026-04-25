// app/lib/queries.ts

/* ─── Fragments ────────────────────────────────────────────── */

export const MONEY_FRAGMENT = `#graphql
  fragment MoneyFragment on MoneyV2 {
    amount
    currencyCode
  }
`;

export const PRODUCT_CARD_FRAGMENT = `#graphql
  ${MONEY_FRAGMENT}
  fragment ProductCard on Product {
    id
    title
    handle
    tags
    vendor
    priceRange {
      minVariantPrice { ...MoneyFragment }
    }
    compareAtPriceRange {
      minVariantPrice { ...MoneyFragment }
    }
    featuredImage {
      url
      altText
      width
      height
    }
    variants(first: 1) {
      nodes {
        id
        availableForSale
      }
    }
  }
`;

export const CART_LINE_FRAGMENT = `#graphql
  ${MONEY_FRAGMENT}
  fragment CartLineFragment on CartLine {
    id
    quantity
    merchandise {
      ... on ProductVariant {
        id
        title
        image { url altText width height }
        price { ...MoneyFragment }
        product { id title handle }
        selectedOptions { name value }
      }
    }
    cost {
      totalAmount { ...MoneyFragment }
    }
  }
`;

/* ─── Home ─────────────────────────────────────────────────── */

export const FEATURED_PRODUCTS_QUERY = `#graphql
  ${PRODUCT_CARD_FRAGMENT}
  query FeaturedProducts(
    $first: Int!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    products(first: $first, sortKey: BEST_SELLING) {
      nodes { ...ProductCard }
    }
  }
`;

/* ─── Colecciones ──────────────────────────────────────────── */

export const COLLECTIONS_QUERY = `#graphql
  query Collections(
    $first: Int!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    collections(first: $first) {
      nodes {
        id
        title
        handle
        description
        image { url altText width height }
      }
    }
  }
`;

export const COLLECTION_QUERY = `#graphql
  ${PRODUCT_CARD_FRAGMENT}
  query Collection(
    $handle: String!
    $first: Int!
    $after: String
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      title
      description
      image { url altText width height }
      products(first: $first, after: $after) {
        nodes { ...ProductCard }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
`;

/* ─── Producto ─────────────────────────────────────────────── */

export const PRODUCT_QUERY = `#graphql
  ${MONEY_FRAGMENT}
  query Product(
    $handle: String!
    $selectedOptions: [SelectedOptionInput!]!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      title
      descriptionHtml
      vendor
      tags
      seo { title description }
      priceRange {
        minVariantPrice { ...MoneyFragment }
        maxVariantPrice { ...MoneyFragment }
      }
      images(first: 10) {
        nodes { url altText width height }
      }
      options {
        id
        name
        values
      }
      selectedVariant: variantBySelectedOptions(selectedOptions: $selectedOptions) {
        id
        sku
        availableForSale
        price { ...MoneyFragment }
        compareAtPrice { ...MoneyFragment }
        image { url altText width height }
        selectedOptions { name value }
      }
      variants(first: 30) {
        nodes {
          id
          title
          availableForSale
          selectedOptions { name value }
          price { ...MoneyFragment }
          compareAtPrice { ...MoneyFragment }
        }
      }
    }
  }
`;

/* ─── Blog ─────────────────────────────────────────────────── */

export const BLOG_QUERY = `#graphql
  query Blog(
    $blogHandle: String!
    $first: Int!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    blog(handle: $blogHandle) {
      title
      seo { title description }
      articles(first: $first, sortKey: PUBLISHED_AT, reverse: true) {
        nodes {
          id
          title
          handle
          publishedAt
          excerpt
          image { url altText width height }
          author { name }
        }
      }
    }
  }
`;

export const ARTICLE_QUERY = `#graphql
  query Article(
    $blogHandle: String!
    $articleHandle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    blog(handle: $blogHandle) {
      articleByHandle(handle: $articleHandle) {
        id
        title
        publishedAt
        contentHtml
        excerpt
        image { url altText width height }
        author { name }
        seo { title description }
      }
    }
  }
`;