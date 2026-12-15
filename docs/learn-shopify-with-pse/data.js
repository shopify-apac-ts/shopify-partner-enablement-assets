window.learnShopifyEvents = [
  {
    number: 13,
    date: "2026-01-08",
    time: "13:44 JST",
    slug: "20260108_winter_26_recap",
    title: "Recent updates and Shopify Editions Winter ’26 recap",
    summary: {
      en: "A review of recent authentication, theme login, inventory and developer tooling updates, followed by the key announcements from Shopify Editions Winter ’26.",
      ja: "認証、テーマログイン、在庫、開発ツールの最新情報と、Shopify Editions Winter ’26の主要アップデートを振り返ります。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/rulygacia94kphc",
      embedUrl: "https://fast.wistia.net/embed/iframe/86h21dgg5e"
    },
    files: ["Japanese Shopify Editions Winter ’26 presentation"],
    references: [
      "https://shopify.dev/docs/apps/build/authentication-authorization",
      "https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/",
      "https://shopify.dev/docs/storefronts/themes/login",
      "https://github.com/shopify-apac-ts/shopify-barebone-app-sample/tree/main/extensions/my-checkout-ui-ext-3",
      "https://www.shopify.com/editions/winter2026",
      "https://www.shopify.com/jp/editions/winter2026",
      "https://help.shopify.com/ja/manual/promoting-marketing/seo/shopify-catalog/requirements",
      "https://apps.shopify.com/launch-check?locale=ja",
      "https://shopify.dev/docs/api/admin-graphql/latest/mutations/inventoryTransferCreate",
      "https://shopify.dev/docs/apps/build/devmcp"
    ]
  },
  {
    number: 14,
    date: "2026-02-12",
    time: "13:50 JST",
    slug: "20260212_ucp_deep_dive",
    title: "Recent updates and UCP deep dive",
    summary: {
      en: "A technical deep dive into Universal Commerce Protocol, agent authentication, catalog and checkout capabilities, MCP clients and Shopify developer tooling.",
      ja: "Universal Commerce Protocol（UCP）、エージェント認証、カタログとチェックアウト、MCPクライアント、Shopify開発ツールを技術的に掘り下げます。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/xkw44gcxhfqm3ab",
      embedUrl: "https://fast.wistia.net/embed/iframe/dokfn4is2z"
    },
    files: ["Agentic Commerce Protocols", "UCP & MCP Architecture Deep Dive [JA]"],
    references: [
      "https://shopify.dev/docs/agents/get-started/authentication",
      "https://dev.shopify.com/dashboard",
      "https://shopify.dev/docs/agents/checkout",
      "https://shopify.dev/docs/agents/catalog",
      "https://developers.google.com/merchant/ucp/guides/ucp-profile#:~:text=On%20this%20page,version%2C%20services%2C%20and%20capabilities.",
      "https://www.shopify.com/editions/winter2026#shopify-simgym-app",
      "https://apps.shopify.com/simgym?locale=ja",
      "https://modelcontextprotocol.io/docs/develop/build-client",
      "https://shopify.dev/docs/apps/build/devmcp",
      "https://shopify.dev/docs/agents/get-started/complete-checkout",
      "https://ucp.dev/latest/specification/reference/"
    ]
  },
  {
    number: 15,
    date: "2026-03-12",
    time: "13:50 JST",
    slug: "20260312_new_login_migration",
    title: "Recent updates, new login and My Page migration",
    summary: {
      en: "Guidance for moving from legacy customer accounts to the new customer account experience, including theme and headless login patterns and an OIDC SSO implementation.",
      ja: "従来のお客様アカウントから新しいお客様アカウントへの移行、テーマ・ヘッドレスでのログイン、OIDC SSO実装を解説します。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/i2u2v27274vtgxn",
      embedUrl: "https://fast.wistia.net/embed/iframe/vobgy1z29s"
    },
    files: [
      "Session presentation",
      "Scratch-built OIDC SSO demo",
      "Custom login page Liquid demo",
      "New login redirect demo"
    ],
    notes: {
      en: ["The completed OIDC SSO sample, source code, wiki and demo are available in the linked GitHub repository."],
      ja: ["セッション中に完成できなかったOIDC SSOは、完成版のソースコード、Wiki、デモをGitHubで公開しています。"]
    },
    references: [
      "https://help.shopify.com/ja/manual/customers/customer-accounts",
      "https://shopify.dev/docs/storefronts/themes/login",
      "https://shopify.dev/docs/storefronts/headless/bring-your-own-stack/hydrogen-with-account-component",
      "https://note.com/shopify_and_/n/ncb8bbc20b9b0",
      "https://service.appunity.jp/id/blog/shopify-legacy-customer-accounts-deprecation",
      "https://loppis-sweden.com/blogs/shopify",
      "https://x.com/bonjour_ken/status/2016423594868539897?s=20",
      "https://github.com/shopify-apac-ts/open_id_connect_sso_sample",
      "https://github.com/shopify-apac-ts/open_id_connect_sso_sample/wiki"
    ]
  },
  {
    number: 16,
    date: "2026-04-09",
    time: "13:50 JST",
    slug: "20260409_new_login_migration_2",
    title: "New login and My Page migration, part 2",
    summary: {
      en: "A follow-up on new customer account migration and rollout, with Sidekick development, Customer Account APIs and UI extensions, session tokens and OIDC architecture.",
      ja: "新しいお客様アカウントへの移行とロールアウトの続編として、Sidekick開発、Customer Account APIとUI拡張、セッショントークン、OIDC構成を扱います。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/zz7c4cubr3pml8h",
      embedUrl: "https://fast.wistia.net/embed/iframe/f73mmq13gj"
    },
    files: ["Session presentation", "Sidekick version-history screenshot"],
    notes: {
      en: [
        "Sidekick development preview required an early-access request from the linked page rather than a development-store feature preview.",
        "Version history appears in the timeline after selecting a file, allowing an earlier version to be restored.",
        "Updating Dawn resolved the custom Liquid display issue. For production themes, prefer custom Liquid or copied sections and blocks to minimize changes to the base theme."
      ],
      ja: [
        "Sidekickの開発プレビューは、開発ストアのフィーチャープレビューではなく、リンク先フォームから申請するEarly Accessです。",
        "ファイルを選択するとTimelineに履歴が表示され、指定したバージョンへ戻せます。",
        "Dawnを最新版へ更新するとカスタムLiquidが表示されました。実案件ではテーマ本体への変更を抑えるため、カスタムLiquidまたはコピーしたセクション・ブロックの利用を推奨します。"
      ]
    },
    references: [
      "https://shopify.dev/docs/apps/build/sidekick",
      "https://shopify.dev/docs/api/customer-authentication/",
      "https://shopify.dev/docs/api/customer-authentication/provider-guides/auth0",
      "https://shopify.dev/docs/api/customer-account-ui-extensions/latest",
      "https://shopify.dev/docs/api/customer/unstable",
      "https://shopify.dev/docs/api/customer-account-ui-extensions/latest/target-apis/platform-apis/session-token-api",
      "https://github.com/shopify-apac-ts/open_id_connect_sso_sample",
      "https://github.com/shopify-apac-ts/open_id_connect_sso_sample/wiki",
      "https://github.com/shopify-apac-ts/open_id_connect_sso_sample/blob/main/ARCHITECTURE.md",
      "https://openid.net/specs/openid-connect-core-1_0.html",
      "https://open-id-connect-sso-sample.onrender.com/"
    ]
  },
  {
    number: 17,
    date: "2026-05-14",
    time: "13:51 JST",
    slug: "20260514_sidekick_oidc",
    title: "Sidekick app extensions and OIDC tips",
    summary: {
      en: "Recent agentic storefront and analytics updates, Shopify’s AI toolkit, Sidekick app actions and practical OIDC SSO guidance.",
      ja: "エージェント型ストアフロントと分析の最新情報、Shopify AI Toolkit、Sidekickアプリアクション、OIDC SSO実装のポイントを紹介します。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/xu0qgsfzf3dzzyz",
      embedUrl: "https://fast.wistia.net/embed/iframe/tdzanjqaq9"
    },
    files: ["Shopify customer account SSO and OIDC webinar guide [JA]"],
    references: [
      "https://help.shopify.com/ja/manual/online-sales-channels/agentic-storefronts/agentic-home",
      "https://help.shopify.com/ja/manual/online-sales-channels/agentic-storefronts/products",
      "https://www.shopify.com/jp/agentic-readiness",
      "https://shopify.dev/docs/apps/build/ai-toolkit",
      "https://github.com/shopify-apac-ts/open_id_connect_sso_sample",
      "https://help.shopify.com/ja/manual/reports-and-analytics/shopify-reports/overview-dashboard/targets",
      "https://help.shopify.com/ja/manual/reports-and-analytics/shopify-reports/report-types/custom-reports/annotations",
      "https://help.shopify.com/ja/manual/shopify-flow/reference/actions/get-analytics-data",
      "https://www.shopify.com/news/entrepreneurs-outselling-mainstream",
      "https://shopify.dev/docs/apps/build/sidekick/build-app-actions"
    ]
  },
  {
    number: 18,
    date: "2026-06-11",
    time: "13:54 JST",
    slug: "20260611_theme_app_use_cases",
    title: "New theme and app use cases",
    summary: {
      en: "Implementation examples for themes and apps, covering generated test data, app proxies, offline tokens, checkout UI, multiple shipping destinations and Polaris components.",
      ja: "生成テストデータ、アプリプロキシ、オフライントークン、Checkout UI、複数配送先、Polarisコンポーネントを使ったテーマ・アプリ実装例を紹介します。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/19qpmygwmk113k1",
      embedUrl: "https://fast.wistia.net/embed/iframe/4zhxqhk23y"
    },
    references: [
      "https://shopify.dev/docs/api/development-stores/generated-test-data?sellingPlanGroupId=1989476630",
      "https://shopify.dev/docs/apps/build/online-store/app-proxies",
      "https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/offline-access-tokens",
      "https://github.com/shopify-apac-ts/shopify-barebone-app-sample/blob/codex/modern-shopify-refactor/app/root.jsx",
      "https://github.com/shopify-apac-ts/shopify-barebone-app-sample/blob/main/frontend/src/pages/CheckoutUi.jsx",
      "https://shopify.dev/docs/api/admin-graphql/latest#authentication",
      "https://github.com/shopify-apac-ts/shopify-barebone-app-sample/wiki/%E8%A4%87%E6%95%B0%E9%85%8D%E9%80%81%E5%85%88%E5%AE%9F%E8%A3%85%E3%83%99%E3%82%B9%E3%83%88%E3%83%97%E3%83%A9%E3%82%AF%E3%83%86%E3%82%A3%E3%82%B9",
      "https://shopify.dev/docs/api/checkout-ui-extensions/latest/web-components/actions/button",
      "https://shopify.dev/docs/api/polaris"
    ]
  },
  {
    number: 19,
    date: "2026-07-09",
    time: "13:51 JST",
    slug: "20260709_editions_recap",
    title: "Shopify Editions Spring ’26 recap",
    summary: {
      en: "A guided recap of Shopify Editions Spring ’26 across commerce, payments, Shop, international selling, fulfillment, analytics, AI tools, retail and agentic commerce.",
      ja: "Shopify Editions Spring ’26の発表を、コマース、決済、Shop、越境販売、フルフィルメント、分析、AI、リテール、エージェントコマースの観点から振り返ります。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/l0laxg7vtvrp6qe",
      embedUrl: "https://fast.wistia.net/embed/iframe/qgz1ky6dw3"
    },
    references: [
      "https://www.shopify.com/jp/editions/spring2026",
      "https://shopify.dev/docs/api/admin-graphql/latest/mutations/collectionConditionsSourceCreate",
      "https://shopify.dev/docs/apps/build/checkout/migrate-to-web-components#migrate-using-ai",
      "https://help.shopify.com/ja/manual/taxes/shopify-tax/shopify-tax-canada",
      "https://www.shopify.com/jp/payments?country=jp&lang=ja&utm_source=s26-editions-website&utm_medium=product-cta&utm_campaign=spring26edition",
      "https://help.shopify.com/ja/manual/payments/shop-pay/shop-pay-on-any-platform#requirements",
      "https://shop.app/minis?locale=ja#gallery",
      "https://help.shopify.com/ja/manual/online-sales-channels/shop/sign-in-features",
      "https://help.shopify.com/ja/manual/international/duties-and-import-taxes/charging-duties#review-duties",
      "https://help.shopify.com/ja/manual/international/pricing/gift-cards#local-currency-gift-cards",
      "https://help.shopify.com/ja/manual/fulfillment/fulfilling-orders/batch-fulfillment",
      "https://help.shopify.com/ja/manual/fulfillment/setup/delivery-methods/pickup-in-store#considerations-for-setting-up-pickup-in-store",
      "https://help.shopify.com/ja/manual/products/inventory/setup/multi-managed-inventory#multi-managed-inventory",
      "https://help.shopify.com/ja/manual/shopify-flow/getting-started/concepts/variables",
      "https://help.shopify.com/ja/manual/shopify-flow/manage/manage#add-note",
      "https://www.shopify.com/blog/analytics-spring-2026?country=jp&lang=ja",
      "https://shopify.dev/docs/apps/build/ai-toolkit",
      "https://www.shopify.com/build-with-ai?country=jp&lang=ja#app-builders",
      "https://claude.com/connectors/shopify",
      "https://hardware.shopify.com/products/verifone-victa-mobile",
      "https://www.shopify.com/blog/retail-roundup-february-2026?country=jp&lang=ja",
      "https://help.shopify.com/ja/manual/online-sales-channels/shopify-collective/retailers/analytics-insights",
      "https://help.shopify.com/ja/manual/online-store/themes/customizing-themes?utm_source=s26-editions-website&utm_medium=product-cta&utm_campaign=spring26edition",
      "https://apps.shopify.com/shopify-smart-pricing?locale=ja",
      "https://help.shopify.com/ja/manual/customers/customer-accounts",
      "https://www.shopify.com/editions/demos/showroom",
      "https://www.shopify.com/editions/demos/starred",
      "https://www.shopify.com/jp/ucp",
      "https://ucp.dev/"
    ]
  },
  {
    number: 20,
    date: "2026-08-13",
    time: "13:50 JST",
    slug: "20260813_new_app_implementation",
    title: "New Shopify app implementation and recent updates",
    summary: {
      en: "Recent ecosystem and AI updates with implementation guidance for WebMCP, Shopify App Home and sample Shopify applications.",
      ja: "エコシステムとAIの最新動向を踏まえ、WebMCP、Shopify App Home、Shopifyアプリのサンプル実装を解説します。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/193uamrlkyq34qd",
      embedUrl: "https://fast.wistia.net/embed/iframe/2whjr7hbfu"
    },
    notes: {
      en: ["Correction: Cloudflare WebMCP and Shopify WebMCP are separate implementations. In Chrome, enable “WebMCP for testing” from chrome://flags/#enable-webmcp-testing to test Shopify Liquid themes."],
      ja: ["訂正：CloudflareとShopifyのWebMCPは別の実装です。ChromeでShopifyのLiquidテーマを検証するには、chrome://flags/#enable-webmcp-testingから「WebMCP for testing」を有効にします。"]
    },
    references: [
      "https://dotdev.shopify.com/",
      "https://www.shopify.com/partners/blog/shopify-build-award-2026",
      "https://www.youtube.com/playlist?list=PLDRyt8fMwbcs",
      "https://shopify.engineering/under-the-river",
      "https://www.shopify.com/news/a-world-with-more-builders",
      "https://www.shopify.com/enterprise/blog/ai-search-category-behavior",
      "https://shopify.dev/changelog/webmcp-liquid-hydrogen",
      "https://blog.cloudflare.com/webmcp/",
      "https://shopify.dev/docs/api/app-home",
      "https://github.com/shopify-apac-ts/shopify-barebone-app-sample",
      "https://github.com/shopify-apac-ts/open_id_connect_sso_sample"
    ]
  },
  {
    number: 21,
    date: "2026-09-10",
    time: "13:50 JST",
    slug: "20260910_checkout_pos_agentic",
    title: "Checkout, POS receipt, Shopify Catalog and agentic updates",
    summary: {
      en: "Updates on checkout implementation, POS receipt customization, Shopify Catalog, agentic commerce and the Universal Commerce Protocol.",
      ja: "チェックアウト実装、POSレシートのカスタマイズ、Shopify Catalog、エージェントコマース、Universal Commerce Protocolの最新情報を扱います。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/ku3t1hsgt1gh2zg",
      embedUrl: "https://fast.wistia.net/embed/iframe/1vliv51f7e"
    },
    files: ["Shopify UCP Deep Dive [JA]"],
    references: [
      "https://www.shopify.com/legal/api-terms?country=jp&lang=ja",
      "https://www.shopify.com/jp/blog/partner-terms-request",
      "https://help.shopify.com/ja/partners/partner-program/shopify-branding",
      "https://shopify.dev/docs/api/admin-graphql/latest/mutations/orderCreate",
      "https://apps.shopify.com/search?q=%E5%B8%B3%E7%A5%A8&locale=ja",
      "https://shopify.dev/docs/api/pos-ui-extensions/latest/target-apis/platform-apis/print-api",
      "https://help.shopify.com/ja/manual/sell-in-person/shopify-pos/customize-pos/printed-receipts/index",
      "https://shopify.dev/docs/agents",
      "https://ucp.dev/latest/specification/shopping/catalog/#key-concepts",
      "https://shopify-apac-ts.github.io/shopify-ucp-demo-mcp/docs/ja/",
      "https://shopify.dev/docs/agents/catalog/global-catalog-extension"
    ]
  },
  {
    number: 22,
    date: "2026-10-15",
    time: "13:51 JST",
    slug: "20261015_scripttag_shop_agentic",
    title: "ScriptTag migration, Shop and agentic commerce",
    summary: {
      en: "Guidance for migrating from ScriptTag to web pixels and checkout extensions, followed by an overview of Shop, Shop Pay, Shop Minis, Shop Pay on external platforms and agentic commerce with Shop MCP and shop.md.",
      ja: "ScriptTag廃止に向けたWeb Pixel・チェックアウト拡張への移行と、Shop、Shop Pay、Shop Minis、Shopify外でのShop Pay、Shop MCPとshop.mdを活用したエージェントコマースを解説します。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/g7rfmwtxdbjy0z2",
      embedUrl: "https://fast.wistia.net/embed/iframe/ujgbyf9yyf"
    },
    references: [
      "https://shopify.dev/changelog/posts/online-store-script-tags-deprecation",
      "https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront",
      "https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status",
      "https://shopify.dev/docs/api/web-pixels-api",
      "https://shopify.dev/docs/apps/build/checkout/thank-you-order-status",
      "https://shopify-apac-ts.github.io/shopify-partner-enablement-assets/",
      "https://shopify-apac-ts.github.io/shopify-technical-docs/",
      "https://shopify-apac-ts.github.io/shopify-technical-docs/products/shop/",
      "https://shopify.dev/docs",
      "https://www.shopify.com/checkout",
      "https://www.shopify.com/shop",
      "https://help.shopify.com/en/manual/online-sales-channels/shop",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/customer-experience",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/manage-shop-store/products-and-collections",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/eligibility/requirements",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/marketing/posts",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews",
      "https://help.shopify.com/en/manual/fulfillment/setup/shop-promise/activate",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/setup",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/marketing/settings",
      "https://help.shop.app/en/shop/shopping/discover/shop-minis",
      "https://shopify.dev/docs/api/shop-minis",
      "https://help.shopify.com/en/manual/payments/shop-pay/shop-pay-on-any-platform",
      "https://shopify.dev/docs/api/commerce-components/pay",
      "https://shop.md/",
      "https://shopify.dev/changelog/posts/add-shopping-and-shop-pay-checkout-to-any-agent-with-shop-mcp",
      "https://shop.dev/",
      "https://shopify-apac-ts.github.io/shopify-ucp-demo-mcp/docs/"
    ]
  },
  {
    number: 23,
    date: "2026-11-12",
    time: "13:51 JST",
    slug: "20261112_agentic_commerce_app_security",
    title: "Agentic commerce and app security updates",
    summary: {
      en: "Updates on agentic commerce, Shop eligibility and Shopify Catalog, followed by required app security work for IP allowlists, expiring offline tokens, network access declarations, identity verification and App Store submissions.",
      ja: "エージェンティックコマース、Shopの掲載資格、Shopify Catalogの最新情報に加え、IP許可リスト、有効期限付きオフライントークン、ネットワークアクセス宣言、本人確認、App Store申請に関するアプリセキュリティ対応を解説します。"
    },
    recording: {
      url: "https://shopify-2.wistia.com/s/bsgnjeq59v7lgsz",
      embedUrl: "https://fast.wistia.net/embed/iframe/r7rvdxbqje"
    },
    notes: {
      en: [
        {
          text: "Stores that meet Shop eligibility requirements can now appear on Shop even when they do not use Shopify Payments. Shopify Payments is still required for Shop Campaigns.",
          links: [
            { label: "Updated Shop eligibility", url: "https://changelog.shopify.com/posts/updated-eligibility-requirements-for-shop" },
            { label: "Shop requirements", url: "https://help.shopify.com/en/manual/online-sales-channels/shop/eligibility/requirements" }
          ]
        },
        {
          text: "Shop, Shopify Catalog and individual agentic storefronts have different visibility controls. Review the linked product-status and channel guidance before opting out or hiding a product.",
          links: [
            { label: "Shop product visibility", url: "https://help.shopify.com/en/manual/online-sales-channels/shop/manage-shop-store/products-and-collections" },
            { label: "Agentic product visibility", url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products" }
          ]
        },
        {
          text: "Shopify Partner identity verification applies when submitting new collaborator requests and accessing Catalog API keys. Existing approved collaborations are not affected.",
          links: [
            { label: "Partner identity verification", url: "https://help.shopify.com/en/partners/manage-account/verifying-your-identity" },
            { label: "Collaborator accounts", url: "https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts" }
          ]
        },
        {
          text: "Review every public and applicable custom app for IP allowlists, expiring offline access tokens and declared network access, and run Shopify AI Toolkit's security check before release.",
          links: [
            { label: "IP allowlists", url: "https://shopify.dev/docs/apps/build/dev-dashboard/ip-allowlist" },
            { label: "Expiring offline access tokens", url: "https://shopify.dev/docs/apps/build/authentication-authorization/migrate-to-expiring-offline-access-tokens" },
            { label: "App security checks", url: "https://shopify.dev/docs/apps/build/security/app-security-checks" }
          ]
        },
        {
          text: "Correction: network_access = true in a checkout UI extension enables external fetch calls for that extension only. It has no host list, and the server must return Access-Control-Allow-Origin: * because the extension runs in a Web Worker.",
          links: [
            { label: "Checkout extension network access", url: "https://shopify.dev/docs/apps/build/checkout/capabilities#network-access" }
          ]
        },
        {
          text: "The [network_access] section in shopify.app.toml declares external destinations used across the app; it isn't an enforcement allowlist. allowed_sources adds a Content-Security-Policy-Report-Only header to storefront responses for browser-console warnings and violation reporting. It doesn't block undeclared requests or display a warning screen to customers.",
          links: [
            { label: "Declare app network access", url: "https://shopify.dev/docs/apps/build/security/storefront/declare-network-access" }
          ]
        },
        {
          text: "allowed_navigation_hosts suppresses the exit interstitial for external links. Shopify, installed apps, the store's domains, popular social and service sites, and domains that the merchant adds under Online Store > Preferences > Trusted domains are considered together: matching any one of them can bypass the interstitial. However, Shopify still blocks any host that it identifies as malicious, even if an app lists it.",
          links: [
            { label: "App configuration: network_access", url: "https://shopify.dev/docs/apps/build/cli-for-apps/app-configuration#network_access" },
            { label: "Link protection and trusted domains", url: "https://help.shopify.com/en/manual/online-store/menus-and-links/leave-store-confirmation" }
          ]
        },
        {
          text: "Confirmed: Shopify AI Toolkit isn't affected by the app IP allowlist requirement described above and can continue to be used as before. The allowlist restricts GraphQL Admin API and REST Admin API requests that use an app's access tokens; the Toolkit and its app security checks remain available in supported AI coding tools and CI/CD workflows.",
          links: [
            { label: "App IP allowlists", url: "https://shopify.dev/docs/apps/build/dev-dashboard/ip-allowlist" },
            { label: "Shopify AI Toolkit", url: "https://shopify.dev/docs/api/ai-toolkit" },
            { label: "Run app security checks in CI/CD", url: "https://shopify.dev/docs/apps/build/security/app-security-checks/run-in-ci-cd" }
          ]
        }
      ],
      ja: [
        {
          text: "Shopの掲載資格を満たすストアは、Shopify Paymentsを利用していなくてもShopに表示されるようになりました。Shop Campaignsには引き続きShopify Paymentsが必要です。",
          links: [
            { label: "Shop掲載資格の更新", url: "https://changelog.shopify.com/posts/updated-eligibility-requirements-for-shop" },
            { label: "Shopの要件", url: "https://help.shopify.com/en/manual/online-sales-channels/shop/eligibility/requirements" }
          ]
        },
        {
          text: "Shop、Shopify Catalog、各エージェンティックストアフロントでは表示制御の仕組みが異なります。オプトアウトや商品の非表示を行う前に、リンク先の商品ステータスと各チャネルのガイドを確認してください。",
          links: [
            { label: "Shopでの商品表示", url: "https://help.shopify.com/en/manual/online-sales-channels/shop/manage-shop-store/products-and-collections" },
            { label: "エージェンティックチャネルでの商品表示", url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products" }
          ]
        },
        {
          text: "Shopifyパートナーの本人確認は、新しいコラボレーター申請の送信とCatalog APIキーへのアクセス時に必要です。すでに承認済みのコラボレーションには適用されません。",
          links: [
            { label: "パートナーの本人確認", url: "https://help.shopify.com/en/partners/manage-account/verifying-your-identity" },
            { label: "コラボレーターアカウント", url: "https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts" }
          ]
        },
        {
          text: "パブリックアプリおよび対象となるカスタムアプリについて、IP許可リスト、有効期限付きオフライントークン、ネットワークアクセス宣言を確認し、リリース前にShopify AI Toolkitのセキュリティチェックを実行してください。",
          links: [
            { label: "IP許可リスト", url: "https://shopify.dev/docs/apps/build/dev-dashboard/ip-allowlist" },
            { label: "有効期限付きオフライントークン", url: "https://shopify.dev/docs/apps/build/authentication-authorization/migrate-to-expiring-offline-access-tokens" },
            { label: "アプリのセキュリティチェック", url: "https://shopify.dev/docs/apps/build/security/app-security-checks" }
          ]
        },
        {
          text: "訂正：Checkout UI extensionのnetwork_access = trueは、その拡張機能による外部fetchを許可する設定です。接続先リストはなく、Web Workerからの通信に対してサーバー側でAccess-Control-Allow-Origin: *が必要です。",
          links: [
            { label: "Checkout extensionのネットワークアクセス", url: "https://shopify.dev/docs/apps/build/checkout/capabilities#network-access" }
          ]
        },
        {
          text: "shopify.app.tomlの[network_access]は、アプリ全体の外部通信先を宣言する設定で、通信を遮断する許可リストではありません。allowed_sourcesは、ストアフロントのレスポンスにContent-Security-Policy-Report-Onlyヘッダーを追加し、ブラウザのコンソール警告と違反レポートによって監視する設定です。未宣言の通信をブロックしたり、利用者に警告画面を表示したりはしません。",
          links: [
            { label: "アプリのネットワークアクセス宣言", url: "https://shopify.dev/docs/apps/build/security/storefront/declare-network-access" }
          ]
        },
        {
          text: "allowed_navigation_hostsは、外部リンクの確認画面を省略する設定です。Shopify、インストール済みアプリ、ストアのドメイン、主要なソーシャル／サービスサイト、およびマーチャントが「オンラインストア > 各種設定 > 信頼できるドメイン」に追加したホストが複合的に扱われ、いずれかに該当すれば（OR条件）確認画面が省略されます。ただし、アプリ側で宣言していても、Shopifyが悪意のあるホストと判定した場合はブロックされます。",
          links: [
            { label: "アプリ設定：network_access", url: "https://shopify.dev/docs/apps/build/cli-for-apps/app-configuration#network_access" },
            { label: "リンクプロテクションと信頼できるドメイン", url: "https://help.shopify.com/ja/manual/online-store/menus-and-links/leave-store-confirmation" }
          ]
        },
        {
          text: "確認結果：Shopify AI Toolkitは、今回説明したアプリのIP許可リスト要件の影響を受けず、従来どおり利用できます。IP許可リストが制限するのは、アプリのアクセストークンを使用するGraphQL Admin API／REST Admin APIリクエストです。Toolkitおよびアプリセキュリティチェックは、対応するAIコーディングツールやCI/CDワークフローでも引き続き利用できます。",
          links: [
            { label: "アプリのIP許可リスト", url: "https://shopify.dev/docs/apps/build/dev-dashboard/ip-allowlist" },
            { label: "Shopify AI Toolkit", url: "https://shopify.dev/docs/api/ai-toolkit" },
            { label: "CI/CDでアプリセキュリティチェックを実行", url: "https://shopify.dev/docs/apps/build/security/app-security-checks/run-in-ci-cd" }
          ]
        }
      ]
    },
    references: [
      "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts",
      "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-home",
      "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/meta",
      "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt",
      "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products",
      "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/data-privacy",
      "https://shopify.dev/changelog/posts/search-brands-that-don-t-sell-on-shopify-in-the-catalog-api-beta",
      "https://shopify.dev/docs/agents/catalog/global-catalog-extension#catalog-sources",
      "https://shopify.dev/docs/agents/catalog/global-catalog",
      "https://changelog.shopify.com/posts/updated-eligibility-requirements-for-shop",
      "https://help.shopify.com/en/manual/online-sales-channels/shop",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/eligibility",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/eligibility/requirements",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/setup",
      "https://help.shopify.com/en/manual/products/product-status",
      "https://help.shopify.com/en/manual/online-sales-channels/shop/manage-shop-store/products-and-collections",
      "https://shopify.dev/changelog/posts/ip-allowlists-are-now-required-for-public-apps",
      "https://shopify.dev/changelog/posts/ip-allowlists-are-now-required-for-custom-apps-installed-outside-your-organization",
      "https://shopify.dev/changelog/posts/app-ip-allowlists-now-support-ip-addresses-and-asns-together",
      "https://shopify.dev/docs/apps/build/dev-dashboard/ip-allowlist",
      "https://shopify.dev/docs/apps/build/security/credentials-and-data/restrict-api-access-to-your-ip-addresses",
      "https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-http-request",
      "https://help.shopify.com/en/manual/shopify-flow/reference/actions/send-admin-api-request",
      "https://shopify.dev/changelog/posts/migrate-to-expiring-offline-access-tokens-before-january-2027",
      "https://shopify.dev/docs/apps/build/authentication-authorization/migrate-to-expiring-offline-access-tokens",
      "https://shopify.dev/changelog/posts/secure-your-app-with-network-access-hosts-in-shopify-app-toml",
      "https://shopify.dev/docs/apps/build/checkout/capabilities#network-access",
      "https://shopify.dev/docs/apps/build/security/storefront/declare-network-access",
      "https://shopify.dev/docs/apps/build/cli-for-apps/app-configuration#network_access",
      "https://help.shopify.com/en/manual/online-store/menus-and-links/leave-store-confirmation",
      "https://help.shopify.com/ja/manual/online-store/menus-and-links/leave-store-confirmation",
      "https://shopify.dev/docs/apps/build/security",
      "https://shopify.dev/docs/apps/build/security/app-security-checks",
      "https://shopify.dev/docs/apps/build/security/app-security-checks/run-in-ci-cd",
      "https://shopify.dev/docs/api/ai-toolkit",
      "https://shopify.dev/changelog/blog/build-more-secure-apps-with-shopify-s-ai-toolkit-security-check",
      "https://shopify.dev/changelog/blog/app-security-updates-october-2026",
      "https://shopify.dev/changelog/posts/shopify-app-store-submission-requirements-build-grow-then-expand",
      "https://shopify.dev/changelog/posts/identity-verification-for-partners",
      "https://shopify.dev/changelog/posts/partner-details-on-collaborator-requests",
      "https://help.shopify.com/en/partners/manage-account/verifying-your-identity",
      "https://help.shopify.com/en/partners/manage-clients-stores/working-on-client-stores",
      "https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts",
      "https://shopify.dev/docs/apps/build/stores/collaborations"
    ]
  },
  {
    number: 24,
    date: "2026-12-10",
    time: "13:51 JST",
    slug: "20261210_app_security_editions",
    title: "App security updates and Shopify Editions",
    summary: {
      en: "Review the updated ID token guidance, protected customer data access for new custom apps, and how to handle offline token refresh. The session also walks through Shopify Fall ’26 Edition updates for agentic commerce, Canvas, Markets, and POS.",
      ja: "IDトークンの検証に関する最新ガイダンス、新規カスタムアプリで保護された顧客データへのアクセスを有効にする手順、有効期限付きオフライントークンの更新設計を解説します。Shopify Fall ’26 Editionからは、エージェンティックコマース、Canvas、マーケット、POSの主な更新を紹介します。"
    },
    recording: {
      provider: "YouTube",
      url: "https://www.youtube.com/watch?v=pzPtfONaD48",
      embedUrl: "https://www.youtube.com/embed/pzPtfONaD48?feature=oembed"
    },
    filesIntro: {
      en: "Shopify Fall Editions 2026 reference guides (Japanese translations, PDF, 4 pages each)",
      ja: "Shopify Fall Editions 2026 参考資料（日本語参考訳・PDF・各4ページ）"
    },
    files: [
      {
        path: "Fall26-Apps-Themes-Agent-Experiences-JA-Original-Design.pdf",
        en: "Apps, themes, and agent experiences",
        ja: "アプリ・テーマ・エージェント体験"
      },
      {
        path: "Fall26-Storefront-Discovery-Conversion-JA-Original-Design.pdf",
        en: "Storefront, product discovery, and conversion",
        ja: "ストアフロント・商品発見・コンバージョン"
      },
      {
        path: "Fall26-Scale-Complexity-JA-Original-Design.pdf",
        en: "Managing scale and operational complexity",
        ja: "事業拡大と運営の複雑化への対応"
      },
      {
        path: "Fall26-Retail-Unified-Commerce-JA-Original-Design.pdf",
        en: "Retail and unified commerce",
        ja: "リテールとユニファイドコマース"
      }
    ],
    notes: {
      en: [
        {
          text: "Clarification: Custom apps created on or after December 10, 2026 must enable the protected customer data access they need in the Dev Dashboard. Shopify grants this access immediately for those custom apps. Public apps continue to follow the existing review process.",
          links: [
            { label: "Protected customer data access update", url: "https://shopify.dev/changelog/posts/new-custom-apps-must-enable-access-to-protected-customer-data" }
          ]
        }
      ],
      ja: [
        {
          text: "補足：2026年12月10日以降に作成したカスタムアプリでは、必要な保護された顧客データへのアクセスをDev Dashboardで有効にします。対象のカスタムアプリは申請後すぐにアクセスでき、パブリックアプリには従来どおり審査が必要です。",
          links: [
            { label: "保護された顧客データへのアクセス要件", url: "https://shopify.dev/changelog/posts/new-custom-apps-must-enable-access-to-protected-customer-data" }
          ]
        }
      ]
    },
    references: [
      "https://shopify.dev/changelog/posts/query-your-app-s-logs-in-shopify-cli-with-shopify-app-logs",
      "https://community.shopify.dev/t/updated-guidance-for-id-token-handling/40510",
      "https://shopify.dev/docs/apps/build/authentication-authorization/id-tokens",
      "https://shopify.dev/changelog/posts/new-custom-apps-must-enable-access-to-protected-customer-data",
      "https://shopify.dev/docs/apps/launch/protected-customer-data",
      "https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens",
      "https://shopify.dev/docs/apps/build/authentication-authorization/migrate-to-expiring-offline-access-tokens",
      "https://shopify.dev/changelog/posts/webmcp-support-for-checkout",
      "https://shopify.dev/changelog/posts/discounts-can-now-be-included-in-rollouts",
      "https://www.shopify.com/editions/fall2026",
      "https://help.shopify.com/en/manual/fulfillment/setup/shipping-options/whats-changing-with-shipping"
    ]
  }
];
