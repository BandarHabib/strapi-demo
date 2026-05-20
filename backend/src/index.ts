import type { Core } from '@strapi/strapi';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * Bootstrap:
   *  1) Open public read permissions for the demo content types so the
   *     Angular frontend can hit them without auth (demo-only).
   *  2) Seed a few records if the tables are empty so the admin panel
   *     and the Angular pages have something to show on first boot.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await openPublicReadPermissions(strapi);
    await seedDemoContent(strapi);
  },
};

async function openPublicReadPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  const actions = [
    'api::page.page.find',
    'api::page.page.findOne',
    'api::service-category.service-category.find',
    'api::service-category.service-category.findOne',
    'api::service-item.service-item.find',
    'api::service-item.service-item.findOne',
    'api::faq.faq.find',
    'api::faq.faq.findOne',
    'api::menu-item.menu-item.find',
    'api::menu-item.menu-item.findOne',
  ];

  for (const action of actions) {
    const existing = await strapi.db
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: publicRole.id } });
    if (!existing) {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: { action, role: publicRole.id },
      });
    }
  }
}

async function seedDemoContent(strapi: Core.Strapi) {
  const pageCount = await strapi.documents('api::page.page').count({});
  if (pageCount === 0) {
    await strapi.documents('api::page.page').create({
      data: {
        title: 'About Etimad',
        slug: 'about-etimad',
        pageType: 'about',
        summary: 'Overview of the Etimad portal and its mission.',
        body: '<p>Etimad is the unified procurement platform for the public sector.</p>',
        publishedAt: new Date(),
      } as any,
    });
    await strapi.documents('api::page.page').create({
      data: {
        title: 'Privacy Policy',
        slug: 'privacy-policy',
        pageType: 'policy',
        summary: 'How we handle your data.',
        body: '<p>This is the privacy policy content.</p>',
        publishedAt: new Date(),
      } as any,
    });
  }

  const catCount = await strapi.documents('api::service-category.service-category').count({});
  if (catCount === 0) {
    const cat = await strapi.documents('api::service-category.service-category').create({
      data: {
        name: 'Procurement Services',
        slug: 'procurement-services',
        description: 'Services related to government procurement.',
        order: 1,
        publishedAt: new Date(),
      } as any,
    });

    await strapi.documents('api::service-item.service-item').create({
      data: {
        name: 'Submit a Tender',
        slug: 'submit-a-tender',
        shortDescription: 'Submit your tender online.',
        description: '<p>Step-by-step submission process.</p>',
        audience: 'businesses',
        isFeatured: true,
        category: cat.documentId,
        publishedAt: new Date(),
      } as any,
    });

    await strapi.documents('api::service-item.service-item').create({
      data: {
        name: 'Track a Bid',
        slug: 'track-a-bid',
        shortDescription: 'Track the status of your submitted bid.',
        description: '<p>Real-time bid tracking.</p>',
        audience: 'businesses',
        isFeatured: false,
        category: cat.documentId,
        publishedAt: new Date(),
      } as any,
    });
  }

  const faqCount = await strapi.documents('api::faq.faq').count({});
  if (faqCount === 0) {
    await strapi.documents('api::faq.faq').create({
      data: {
        question: 'How do I register?',
        answer: '<p>Use the registration form on the homepage.</p>',
        category: 'General',
        order: 1,
        publishedAt: new Date(),
      } as any,
    });
    await strapi.documents('api::faq.faq').create({
      data: {
        question: 'Who can submit tenders?',
        answer: '<p>Any registered business entity.</p>',
        category: 'Tenders',
        order: 2,
        publishedAt: new Date(),
      } as any,
    });
  }

  const menuCount = await strapi.documents('api::menu-item.menu-item').count({});
  if (menuCount === 0) {
    await strapi.documents('api::menu-item.menu-item').create({
      data: { label: 'Home', url: '/', order: 1, publishedAt: new Date() } as any,
    });
    await strapi.documents('api::menu-item.menu-item').create({
      data: { label: 'Services', url: '/services', order: 2, publishedAt: new Date() } as any,
    });
    await strapi.documents('api::menu-item.menu-item').create({
      data: { label: 'FAQ', url: '/faq', order: 3, publishedAt: new Date() } as any,
    });
    await strapi.documents('api::menu-item.menu-item').create({
      data: { label: 'About', url: '/pages/about-etimad', order: 4, publishedAt: new Date() } as any,
    });
  }
}
