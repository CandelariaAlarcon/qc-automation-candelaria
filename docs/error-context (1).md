# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemo/SauceDemoCheckoutTest.spec.ts >> SauceDemo - Carrito y checkout >> completa el checkout (checkout exitoso con dos productos)
- Location: tests/saucedemo/SauceDemoCheckoutTest.spec.ts:122:11

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 4
+ Received  + 1

- Array [
-   "Sauce Labs Backpack",
-   "Sauce Labs Bike Light",
- ]
+ Array []
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic:
          - generic:
            - generic [ref=e7]:
              - button "Open Menu" [ref=e8] [cursor=pointer]
              - img "Open Menu" [ref=e9]
            - generic [aria-hidden] [ref=e10]:
              - navigation [ref=e12]:
                - button [ref=e13] [cursor=pointer]: All Items
                - button [ref=e14] [cursor=pointer]: Dynamic Catalog
                - link [ref=e16] [cursor=pointer]:
                  - /url: https://saucelabs.com/
                  - text: About
                - button [ref=e17] [cursor=pointer]: Logout
                - button [ref=e18] [cursor=pointer]: Reset App State
              - button [ref=e20] [cursor=pointer]: Close Menu
        - generic [ref=e22]: Swag Labs
        - button "Cart, 2 items" [ref=e25]:
          - generic [ref=e26]: "2"
      - generic [ref=e27]:
        - generic [ref=e28]: Products
        - generic [ref=e30] [cursor=pointer]:
          - generic [ref=e31]: Name (A to Z)
          - combobox "Sort products" [ref=e32]:
            - option "Name (A to Z)" [selected]
            - option "Name (Z to A)"
            - option "Price (low to high)"
            - option "Price (high to low)"
    - main [ref=e33]:
      - generic [ref=e36]:
        - generic [ref=e37]:
          - button "View details for Sauce Labs Backpack" [ref=e39] [cursor=pointer]:
            - img "Sauce Labs Backpack" [ref=e40]
          - generic [ref=e41]:
            - generic [ref=e42]:
              - button "View details for Sauce Labs Backpack" [ref=e43] [cursor=pointer]:
                - generic [ref=e44]: Sauce Labs Backpack
              - generic [ref=e45]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e46]:
              - generic [ref=e47]: $29.99
              - button "Remove" [ref=e48] [cursor=pointer]
        - generic [ref=e49]:
          - button "View details for Sauce Labs Bike Light" [ref=e51] [cursor=pointer]:
            - img "Sauce Labs Bike Light" [ref=e52]
          - generic [ref=e53]:
            - generic [ref=e54]:
              - button "View details for Sauce Labs Bike Light" [ref=e55] [cursor=pointer]:
                - generic [ref=e56]: Sauce Labs Bike Light
              - generic [ref=e57]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
            - generic [ref=e58]:
              - generic [ref=e59]: $9.99
              - button "Remove" [ref=e60] [cursor=pointer]
        - generic [ref=e61]:
          - button "View details for Sauce Labs Bolt T-Shirt" [ref=e63] [cursor=pointer]:
            - img "Sauce Labs Bolt T-Shirt" [ref=e64]
          - generic [ref=e65]:
            - generic [ref=e66]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=e67] [cursor=pointer]:
                - generic [ref=e68]: Sauce Labs Bolt T-Shirt
              - generic [ref=e69]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
            - generic [ref=e70]:
              - generic [ref=e71]: $15.99
              - button "Add to cart" [ref=e72] [cursor=pointer]
        - generic [ref=e73]:
          - button "View details for Sauce Labs Fleece Jacket" [ref=e75] [cursor=pointer]:
            - img "Sauce Labs Fleece Jacket" [ref=e76]
          - generic [ref=e77]:
            - generic [ref=e78]:
              - button "View details for Sauce Labs Fleece Jacket" [ref=e79] [cursor=pointer]:
                - generic [ref=e80]: Sauce Labs Fleece Jacket
              - generic [ref=e81]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
            - generic [ref=e82]:
              - generic [ref=e83]: $49.99
              - button "Add to cart" [ref=e84] [cursor=pointer]
        - generic [ref=e85]:
          - button "View details for Sauce Labs Onesie" [ref=e87] [cursor=pointer]:
            - img "Sauce Labs Onesie" [ref=e88]
          - generic [ref=e89]:
            - generic [ref=e90]:
              - button "View details for Sauce Labs Onesie" [ref=e91] [cursor=pointer]:
                - generic [ref=e92]: Sauce Labs Onesie
              - generic [ref=e93]: Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.
            - generic [ref=e94]:
              - generic [ref=e95]: $7.99
              - button "Add to cart" [ref=e96] [cursor=pointer]
        - generic [ref=e97]:
          - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e99] [cursor=pointer]:
            - img "Test.allTheThings() T-Shirt (Red)" [ref=e100]
          - generic [ref=e101]:
            - generic [ref=e102]:
              - button "View details for Test.allTheThings() T-Shirt (Red)" [ref=e103] [cursor=pointer]:
                - generic [ref=e104]: Test.allTheThings() T-Shirt (Red)
              - generic [ref=e105]: This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.
            - generic [ref=e106]:
              - generic [ref=e107]: $15.99
              - button "Add to cart" [ref=e108] [cursor=pointer]
  - contentinfo [ref=e109]:
    - list [ref=e110]:
      - listitem [ref=e111]:
        - link "X" [ref=e112] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e113]:
        - link "Facebook" [ref=e114] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e115]:
        - link "LinkedIn" [ref=e116] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e117]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  42  |             expect(await inventoryPage.getCartBadgeText()).toBe(
  43  |               String(scenario.products.length),
  44  |             );
  45  |           });
  46  | 
  47  |           await test.step("Verifica los productos en el carrito", async () => {
  48  |             await inventoryPage.openCart();
  49  |             const cartPage = new SauceCartPage(page);
  50  |             await cartPage.waitUntilLoaded();
  51  |             expect(await cartPage.getItemCount()).toBe(scenario.products.length);
  52  |             expect(await cartPage.getItemNames()).toEqual(scenario.products);
  53  |           });
  54  |         },
  55  |       );
  56  | 
  57  |       test(
  58  |         `elimina un producto del carrito (${scenario.scenario})`,
  59  |         { tag: "@cart" },
  60  |         async ({ page, sauceLoginPage }) => {
  61  |           const inventoryPage = new SauceInventoryPage(page);
  62  |           const cartPage = new SauceCartPage(page);
  63  | 
  64  |           await test.step("Inicia sesión y prepara el carrito", async () => {
  65  |             await sauceLoginPage.login(
  66  |               validLoginScenario.username,
  67  |               validLoginScenario.password,
  68  |             );
  69  |             await sauceLoginPage.waitForInventoryPage();
  70  |             for (const product of scenario.products) {
  71  |               await inventoryPage.addProductToCart(product);
  72  |             }
  73  |             await inventoryPage.openCart();
  74  |             await cartPage.waitUntilLoaded();
  75  |           });
  76  | 
  77  |           await test.step("Elimina el primer producto del carrito", async () => {
  78  |             await cartPage.removeProduct(scenario.products[0]);
  79  |           });
  80  | 
  81  |           await test.step("Verifica que solo queden los productos esperados", async () => {
  82  |             expect(await cartPage.getItemCount()).toBe(
  83  |               scenario.products.length - 1,
  84  |             );
  85  |             expect(await cartPage.getItemNames()).toEqual(
  86  |               scenario.products.slice(1),
  87  |             );
  88  |           });
  89  |         },
  90  |       );
  91  | 
  92  |       test(
  93  |         `alterna agregar y quitar un producto (${scenario.scenario})`,
  94  |         async ({ page, sauceLoginPage }) => {
  95  |           const inventoryPage = new SauceInventoryPage(page);
  96  |           const productDetailPage = new SauceProductDetailPage(page);
  97  | 
  98  |           await test.step("Inicia sesión y abre el detalle del producto", async () => {
  99  |             await sauceLoginPage.login(
  100 |               validLoginScenario.username,
  101 |               validLoginScenario.password,
  102 |             );
  103 |             await sauceLoginPage.waitForInventoryPage();
  104 |             await inventoryPage.openProductDetail(scenario.products[0]);
  105 |             await productDetailPage.waitUntilLoaded();
  106 |           });
  107 | 
  108 |           await test.step("Agrega el producto y verifica el botón de quitar", async () => {
  109 |             expect(await productDetailPage.isAddToCartButtonVisible()).toBe(true);
  110 |             await productDetailPage.toggleAddToCart();
  111 |             expect(await productDetailPage.isRemoveButtonVisible()).toBe(true);
  112 |           });
  113 | 
  114 |           await test.step("Quita el producto y verifica que el carrito quede vacío", async () => {
  115 |             await productDetailPage.toggleAddToCart();
  116 |             expect(await productDetailPage.isAddToCartButtonVisible()).toBe(true);
  117 |             expect(await inventoryPage.isCartBadgeVisible()).toBe(false);
  118 |           });
  119 |         },
  120 |       );
  121 | 
  122 |       test(
  123 |         `completa el checkout (${scenario.scenario})`,
  124 |         { tag: "@smoke" },
  125 |         async ({ page, sauceLoginPage }) => {
  126 |           const inventoryPage = new SauceInventoryPage(page);
  127 |           const cartPage = new SauceCartPage(page);
  128 |           const informationPage = new SauceCheckoutInformationPage(page);
  129 |           const overviewPage = new SauceCheckoutOverviewPage(page);
  130 |           const completePage = new SauceCheckoutCompletePage(page);
  131 | 
  132 |           await test.step("Inicia sesión y agrega los productos", async () => {
  133 |             await sauceLoginPage.login(
  134 |               validLoginScenario.username,
  135 |               validLoginScenario.password,
  136 |             );
  137 |             await sauceLoginPage.waitForInventoryPage();
  138 |             for (const product of scenario.products) {
  139 |               await inventoryPage.addProductToCart(product);
  140 |             }
  141 |             await inventoryPage.openCart();
> 142 |             expect(await cartPage.getItemNames()).toEqual(scenario.products);
      |                                                   ^ Error: expect(received).toEqual(expected) // deep equality
  143 |           });
  144 | 
  145 |           await test.step("Completa los datos de envío", async () => {
  146 |             await cartPage.checkout();
  147 |             await informationPage.fillDataAndContinue(
  148 |               scenario.customer.firstName,
  149 |               scenario.customer.lastName,
  150 |               scenario.customer.postalCode,
  151 |             );
  152 |           });
  153 | 
  154 |           await test.step("Verifica el resumen y los importes del pedido", async () => {
  155 |             await overviewPage.waitUntilLoaded();
  156 |             expect(await overviewPage.getItemCount()).toBe(
  157 |               scenario.products.length,
  158 |             );
  159 |             expect(await overviewPage.getItemNames()).toEqual(scenario.products);
  160 |             expect(await overviewPage.getSubtotal()).toBe(
  161 |               scenario.expected.subtotal,
  162 |             );
  163 |             expect(await overviewPage.getTax()).toBe(scenario.expected.tax);
  164 |             expect(await overviewPage.getTotal()).toBe(scenario.expected.total);
  165 |           });
  166 | 
  167 |           await test.step("Finaliza el pedido y verifica la confirmación", async () => {
  168 |             await overviewPage.finish();
  169 |             await expect
  170 |               .poll(() => completePage.getCompleteHeaderText())
  171 |               .toBe(scenario.expected.confirmation);
  172 |           });
  173 |         },
  174 |       );
  175 |     }
  176 |   },
  177 | );
  178 | 
```