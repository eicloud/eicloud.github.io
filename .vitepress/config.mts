import { defineConfig, HeadConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "极智云",
  description: "极智云是企业数智化转型的敏捷引擎。超级图册。零代码应用搭建平台，帮助各行业人员在不使用代码的情况下快速搭建个性化的CRM、ERP、OA、项目管理、CMS内容管理、进销存等系统，产品包含自定义表单、自定义报表、自定义流程、工作台、组织架构、团队协作等功能，适用于各种业务场景，大幅降低开发与运维成本。让创新更快落地，让数据驱动决策——极智云，您身边的数字化转型伙伴。",
  lang: 'zh-CN',
  appearance: false,

  head: [
    // ['link', {rel:'icon', href:'/favicon.ico'}],
    ['link', {rel:'icon', href:'/favicon-gz-blackbg-48.jpg'}],
    ['meta', {name: 'keywords', content: '极智云，超级图册，零代码，低代码，apaas，在线表单，表单引擎，流程引擎，仪表盘，在线报表，报表引擎，数据管理，工作台，应用搭建，组织架构，可视化设计器，自定义公式，CRM，ERP，CMS，OA'}],
    
    // 百度统计
    ['script', {}, `
      var _hmt = _hmt || [];
      (function() {
        var hm = document.createElement("script");
        hm.src = "https://hm.baidu.com/hm.js?974601e067e0479b8dde80d6b37254a7";
        var s = document.getElementsByTagName("script")[0]; 
        s.parentNode.insertBefore(hm, s);
      })();
    `],
  ],

  transformPageData(pageData, ctx) {
    const { frontmatter } = pageData;
    let head: HeadConfig[] = frontmatter.head;
    if (!head) {
      head = [];
      frontmatter.head = head;
    }

    
    // og
    const ogTitleArray = [];
    if (pageData.title && pageData.title.trim() !== '') {
      ogTitleArray.push(pageData.title.trim());
    }
    if (pageData.titleTemplate !== false) {
      const titlePrefix = pageData.titleTemplate === true || pageData.titleTemplate === undefined ? ctx.siteConfig.site.title : pageData.titleTemplate;
      if (titlePrefix && titlePrefix.trim() !== '') {
        ogTitleArray.push(titlePrefix.trim());
      }
    }
    head.push([
      'meta',
      {
        property: 'og:title',
        content: ogTitleArray.join(' | '),
      }
    ]);
    if (pageData.description) {
      head.push([
        'meta',
        {
          property: 'og:description',
          content: pageData.description,
        }
      ]);
    }
    head.push([
      'meta',
      {
        property: 'og:image',
        // content: frontmatter.image ?? 'https://www.eintelli.cn/platform-logo-h600-whitebg.webp',
        content: frontmatter.image ?? 'https://www.eintelli.cn/logo-gz-blackbg-600.jpg',
      }
    ]);
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    // logo: '/platform-logo-h48.png',
    logo: '/logo-gz-blackbg-48.jpg',
    logoLink: '/cloud.html',
    nav: [
      { text: '官网', link: '/' },
      { text: '极智云', link: '/cloud.html' },
      { text: '超级图册', items: [
        { text: '超级图册-电脑版', link: '/album-plus/' },
        { text: '超级图册-手机版', link: '/album-plus/mobile.html' },
      ]},
      { text: '表单引擎', link: '/form-engine/' },
      { text: '仪表盘引擎', link: '/dash-engine/' },
      { text: '流程', link: '/flow/' },
      { text: '零代码平台', link: '/zerocode/' },
      { text: 'CRM', link: '/crm/' },
      { text: '项目管理', link: '/pm/' },
      // { text: '产品', items: [
      //   { text: '超级图册', link: '/album-plus/' },
      //   { text: '表单引擎', link: '/form-engine/' },
      //   { text: '仪表盘引擎', link: '/dash-engine/' },
      //   { text: '流程', link: '/flow/' },
      //   { text: '零代码平台', link: '/zerocode/' },
      //   { text: 'CRM', link: '/crm/' },
      //   { text: '项目管理', link: '/pm/' },
      // ] },
      { text: '模板中心', link: 'https://cloud.eintelli.cn/template' },
      { text: '联系方式', link: '/contact/' },
      { text: '加入我们', link: '/job/' },
    ],

    sidebar: [
      { text: '官网', link: '/' },
      { text: '极智云', link: '/cloud.html' },
      { text: '超级图册', link: '/album-plus/' },
      { text: '超级图册-手机端', link: '/album-plus/mobile/' },
      { text: '表单引擎', link: '/form-engine/' },
      { text: '仪表盘引擎', link: '/dash-engine/' },
      { text: '零代码平台', link: '/zerocode/' },
      { text: '零代码平台-手机端', link: '/zerocode/mobile/' },
      { text: '流程', link: '/flow/' },
      { text: 'CRM（客户关系管理）', link: '/crm/' },
      { text: '项目管理', link: '/pm/' },
      { text: '模板中心', link: 'https://cloud.eintelli.cn/template' },
      { text: '联系方式', link: '/contact/' },
      { text: '加入我们', link: '/job/' },
    ],

    externalLinkIcon: true,

    // socialLinks: [
    //   { icon: 'github', link: 'https://github.com/eicloud/eicloud.github.io' }
    // ],

    outline: {
      label: '页面导航'
    },
    returnToTopLabel: '回到顶部',

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    // lastUpdated: {
    //   text: '最后更新于'
    // },

    notFound: {
      title: '页面未找到',
      quote: '但如果你不改变方向，并且继续寻找，你可能最终会到达你所前往的地方。',
      linkLabel: '前往首页',
      linkText: '带我回首页'
    },

    langMenuLabel: '多语言',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    skipToContentLabel: '跳转到内容',

    footer: {
      message: '简单 智能 高效',
      copyright: `Copyright © ${new Date().getFullYear()} 极智云 为客户创造价值`
    },

    search: {
      provider: 'algolia',
      options: {
        appId: 'CJA7UEH8KO',
        apiKey: 'd46f949596fc459358339b916d8d68a8',
        indexName: 'jzy',
        locales: {
          root: {
            placeholder: '搜索',
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索'
              },
              modal: {
                searchBox: {
                  resetButtonTitle: '清除查询条件',
                  resetButtonAriaLabel: '清除查询条件',
                  cancelButtonText: '取消',
                  cancelButtonAriaLabel: '取消'
                },
                startScreen: {
                  recentSearchesTitle: '搜索历史',
                  noRecentSearchesText: '没有搜索历史',
                  saveRecentSearchButtonTitle: '保存至搜索历史',
                  removeRecentSearchButtonTitle: '从搜索历史中移除',
                  favoriteSearchesTitle: '收藏',
                  removeFavoriteSearchButtonTitle: '从收藏中移除'
                },
                errorScreen: {
                  titleText: '无法获取结果',
                  helpText: '你可能需要检查你的网络连接'
                },
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                  searchByText: '搜索提供者'
                },
                noResultsScreen: {
                  noResultsText: '无法找到相关结果',
                  suggestedQueryText: '你可以尝试查询',
                  reportMissingResultsText: '你认为该查询应该有结果？',
                  reportMissingResultsLinkText: '点击反馈'
                }
              }
            }
          }
        }
      },
    },
    // search: {
    //   provider: 'local',
    //   options: {
    //     locales: {
    //       root: {
    //         translations: {
    //           button: {
    //             buttonText: '搜索',
    //             buttonAriaLabel: '搜索'
    //           },
    //           modal: {
    //             noResultsText: '无法找到相关结果',
    //             resetButtonTitle: '清除查询条件',
    //             footer: {
    //               selectText: '选择',
    //               navigateText: '切换',
    //               closeText: '关闭',
    //             }
    //           }
    //         }
    //       }
    //     }
    //   }
    // }
  },

  sitemap: {
    hostname: 'https://www.eintelli.cn',
  },

  vite: {
    build: {
      rollupOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            // 资源文件不保留原始文件名前缀，避免对中文图片名编码。
            return 'assets/[hash][extname]';
            // // 检测文件名是否包含中文字符
            // if (/[\u4E00-\u9FA5]/.test(assetInfo.name || '')) {
            //   // 中文名 → 仅使用哈希，彻底避开中文
            //   return 'assets/[hash][extname]'
            // }
            // // 英文名 → 保留原名 + 哈希（也可按需调整）
            // return 'assets/[name]-[hash][extname]'
          },
          chunkFileNames: 'assets/chunks/[hash].js',
        },
      },
    }
  },

  markdown: {
    image: {
      lazyLoading: true
    }
  },
})
