import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Tech Note',
  tagline: 'Dinosaurs are cool',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  //// GitHub pages deployment config.
  //// If you aren't using GitHub pages, you don't need these.
  //organizationName: 'facebook', // Usually your GitHub org/user name.
  //projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'certification',
        path: 'certification',
        routeBasePath: 'certification',
        sidebarPath: './sidebarsCertification.ts',
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
        async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
          const items = await defaultSidebarItemsGenerator(args);
          const sortItems = (items: any[]): any[] =>
            items
              .sort((a: any, b: any) => {
                if (a.id === 'index') return -1;
                if (b.id === 'index') return 1;
                const aIsCategory = a.type === 'category';
                const bIsCategory = b.type === 'category';
                if (aIsCategory && !bIsCategory) return -1;
                if (!aIsCategory && bIsCategory) return 1;
                return (a.label ?? a.id ?? '').localeCompare(b.label ?? b.id ?? '');
              })
              .map((item: any) =>
                item.type === 'category'
                  ? { ...item, items: sortItems(item.items) }
                  : item
              );
          return sortItems(items);
        },
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'draft',
        path: 'draft',
        routeBasePath: 'draft',
        sidebarPath: './sidebarsDraft.ts',
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
        async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
          const items = await defaultSidebarItemsGenerator(args);
          const sortItems = (items: any[]): any[] =>
            items
              .sort((a: any, b: any) => {
                if (a.id === 'index') return -1;
                if (b.id === 'index') return 1;
                const aIsCategory = a.type === 'category';
                const bIsCategory = b.type === 'category';
                if (aIsCategory && !bIsCategory) return -1;
                if (!aIsCategory && bIsCategory) return 1;
                return (a.label ?? a.id ?? '').localeCompare(b.label ?? b.id ?? '');
              })
              .map((item: any) =>
                item.type === 'category'
                  ? { ...item, items: sortItems(item.items) }
                  : item
              );
          return sortItems(items);
        },
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: './sidebars.ts',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
            let items = await defaultSidebarItemsGenerator(args);
            if (args.sidebarName === 'tutorialSidebar') {
              items = items.filter(item => !(item.type === 'category' && (item.dirName === 'example' || item.dirName === './example')));
            }
            const docsMap = new Map(args.docs.map(doc => [doc.id, doc.source]));
            const sortItems = (items: any[]): any[] =>
              items
                .sort((a: any, b: any) => {
                  if (a.id === 'index') return -1;
                  if (b.id === 'index') return 1;
                  // カテゴリ（子階層あり）を先に、ファイル（ページ）を後に
                  const aIsCategory = a.type === 'category';
                  const bIsCategory = b.type === 'category';
                  if (aIsCategory && !bIsCategory) return -1;
                  if (!aIsCategory && bIsCategory) return 1;

                  const isNetworkA = a.id?.startsWith('example/network/');
                  const isNetworkB = b.id?.startsWith('example/network/');
                  if (isNetworkA && isNetworkB) {
                    const aSource = docsMap.get(a.id) ?? a.id ?? '';
                    const bSource = docsMap.get(b.id) ?? b.id ?? '';
                    return aSource.localeCompare(bSource);
                  }

                  // 同種はアルファベット順
                  return (a.label ?? a.id ?? '').localeCompare(b.label ?? b.id ?? '');
                })
                .map((item: any) =>
                  item.type === 'category'
                    ? { ...item, items: sortItems(item.items) }
                    : item
                );
            return sortItems(items);
          },
          //// Please change this to your repo.
          //// Remove this to remove the "edit this page" links.
          //editUrl:
          //  'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        //blog: {
        //  showReadingTime: true,
        //  feedOptions: {
        //    type: ['rss', 'atom'],
        //    xslt: true,
        //  },
        //  // Please change this to your repo.
        //  // Remove this to remove the "edit this page" links.
        //  editUrl:
        //    'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        //  // Useful options to enforce blogging best practices
        //  onInlineTags: 'warn',
        //  onInlineAuthors: 'warn',
        //  onUntruncatedBlogPosts: 'warn',
        //},
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Tech Note',
      logo: {
        alt: 'My Site Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'exampleSidebar',
          position: 'left',
          label: 'Example',
        },
        {
          type: 'docSidebar',
          sidebarId: 'certificationSidebar',
          docsPluginId: 'certification',
          position: 'left',
          label: '資格試験対策',
        },
        {
          type: 'docSidebar',
          sidebarId: 'draftSidebar',
          docsPluginId: 'draft',
          position: 'left',
          label: '下書き',
        },
        //{
        //  type: 'docSidebar',
        //  sidebarId: 'tutorialSidebar',
        //  position: 'left',
        //  label: 'Tutorial',
        //},
        //{to: '/blog', label: 'Blog', position: 'left'},
        //{
        //  href: 'https://github.com/facebook/docusaurus',
        //  label: 'GitHub',
        //  position: 'right',
        //},
      ],
    },
    //footer: {
    //  style: 'dark',
    //  links: [
    //    {
    //      title: 'Docs',
    //      items: [
    //        {
    //          label: 'Tutorial',
    //          to: '/docs/intro',
    //        },
    //      ],
    //    },
    //    {
    //      title: 'Community',
    //      items: [
    //        {
    //          label: 'Stack Overflow',
    //          href: 'https://stackoverflow.com/questions/tagged/docusaurus',
    //        },
    //        {
    //          label: 'Discord',
    //          href: 'https://discordapp.com/invite/docusaurus',
    //        },
    //        {
    //          label: 'X',
    //          href: 'https://x.com/docusaurus',
    //        },
    //      ],
    //    },
    //    {
    //      title: 'More',
    //      items: [
    //        {
    //          label: 'Blog',
    //          to: '/blog',
    //        },
    //        {
    //          label: 'GitHub',
    //          href: 'https://github.com/facebook/docusaurus',
    //        },
    //      ],
    //    },
    //  ],
    //  copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
    //},
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
