import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/carrinho',
    },
    sitemap: 'https://smart-solution-mz.com/sitemap.xml',
  }
}
