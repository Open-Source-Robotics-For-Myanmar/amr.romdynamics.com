# ROM Dynamics website — မြန်မာလို အသုံးပြုနည်း

စာသား၊ ပုံ၊ members နဲ့ products တွေကို **`public/data/site.js`** မှာ ပြင်နိုင်ပါတယ်။ HTML/CSS ပြင်စရာမလိုပါ။

## Website ဖွင့်ကြည့်ရန်

`public/index.html` ကို browser နဲ့ တိုက်ရိုက်ဖွင့်ပါ။ Local server မလိုပါ။ Data ပြင်ပြီးတိုင်း Save လုပ်ပြီး browser ကို Refresh လုပ်ပါ။

Local server သုံးချင်ရင် repo folder ထဲမှာ ဒီ command ကို run ပါ။

```sh
python3 -m http.server 8080 --directory public
```

ပြီးရင် `http://localhost:8080` ကို ဖွင့်ပါ။

## ပြင်ရမည့်ဖိုင်များ

| ပြင်ချင်သည့်အရာ | ဖိုင် / နေရာ |
| --- | --- |
| စာသား၊ products၊ members၊ contact | `public/data/site.js` |
| Product ပုံများ | `public/assets/` |
| Engineer / ဆရာ ပုံများ | `public/assets/people/` |
| အရောင်၊ layout | `public/styles.css` |
| မူလ browser / social preview စာသား | `public/index.html` ရဲ့ title နဲ့ meta tags |

`site.js` ထဲက `window.SITE_DATA =` နဲ့ နောက်ဆုံး `};` ကို မဖျက်ပါနဲ့။ Field နာမည်တွေကို မပြောင်းဘဲ quote `"..."` ထဲက စာသားတွေကို ပြောင်းပါ။ မြန်မာလိုလည်း ရေးနိုင်ပါတယ်။

## Engineer member ပုံ၊ အမည် ဖြည့်ရန်

၁။ ပုံကို `public/assets/people/` ထဲ ထည့်ပါ။ ဥပမာ `aung-aung.jpg`။

၂။ `public/data/site.js` မှာ `"team"` အောက်က ပထမ `"members"` ကို ရှာပါ။ Advisor အောက်က `members` နဲ့ မမှားပါစေနဲ့။

၃။ ရှိပြီးသား member block ရဲ့ အချက်အလက်တွေကို အစားထိုးပါ။ အောက်ကနာမည်နဲ့ ရာထူးဟာ ဖြည့်နည်းပြတဲ့ ဥပမာသာ ဖြစ်ပါတယ်။

```js
{
  "name": "အောင်အောင်",
  "role": "Mechanical Engineer",
  "focus": "Mechanical design & prototyping",
  "image": "assets/people/aung-aung.jpg",
  "imageAlt": "အောင်အောင်၏ပုံ",
  "profileUrl": ""
}
```

- `name` — ပြသမယ့်အမည်။
- `role` — ရာထူး / တာဝန်။
- `focus` — အဓိကလုပ်ကိုင်သည့်နယ်ပယ်။ မလိုရင် `""` ထားပါ။
- `image` — ပုံ path။ `assets/people/ဖိုင်အမည်.jpg`။
- `imageAlt` — ပုံကို အတိုချုံးဖော်ပြသည့် စာသား။
- `profileUrl` — LinkedIn စသည့် profile link။ မရှိရင် `""` ထားပါ။

**အစဉ်ပြောင်းရန်:** `members` list ထဲက block တွေကို အပေါ်အောက်ရွှေ့ပါ။ List အစဉ်အတိုင်း ဘယ်မှညာ၊ ပထမတန်းပြီးရင် နောက်တစ်တန်း စီပေးပါတယ်။ Desktop မှာ တစ်တန်း ၃ ယောက်၊ ဖုန်းမှာ တစ်တန်း ၂ ယောက်ပါ။ နံပါတ်နဲ့ CSS order ထပ်ဖြည့်စရာမလိုပါ။

**လူထပ်ထည့်ရန်:** `{ ... }` block တစ်ခုလုံးကို copy လုပ်ပြီး အဲဒီ `members` list ထဲ ထပ်ထည့်ပါ။ Block နှစ်ခုကြား comma `,` ခံပါ။ Row အသစ် အလိုအလျောက်ပေါ်ပါမယ်။

**လူဖယ်ရန်:** အဲဒီလူရဲ့ `{ ... }` block တစ်ခုလုံးကို ဖျက်ပြီး ပတ်ဝန်းကျင် comma တွေ စစ်ပါ။

## ဆရာ / Advisor ထည့်ရန်

`"team"` → `"advisors"` → `"members"` ထဲမှာ ပြင်ပါ။ ပုံထည့်နည်း၊ အစဉ်ပြောင်းနည်းနဲ့ လူထပ်ထည့်နည်းက engineer တွေနဲ့ အတူတူပါပဲ။

```js
{
  "title": "Dr.",
  "name": "ဆရာအမည် ထည့်ပါ",
  "role": "Technical Advisor",
  "affiliation": "သက်ဆိုင်ရာတက္ကသိုလ် / အဖွဲ့အစည်း",
  "focus": "Research & engineering",
  "image": "assets/people/advisor-name.jpg",
  "imageAlt": "ဆရာ၏ပုံ",
  "profileUrl": ""
}
```

`title` မှာ တကယ့်ဘွဲ့ / ခေါင်းစဉ်၊ `affiliation` မှာ သက်ဆိုင်ရာအဖွဲ့အစည်းကို ဖြည့်ပါ။ မလိုတဲ့ field ကို `""` ထားနိုင်ပါတယ်။ Advisor မပြချင်ရင် advisors ရဲ့ `"members": []` လို့ထားပါ။

လက်ရှိ `Sample Engineer` / `Sample Advisor` နဲ့ stock ပုံတွေကို ကိုယ့် team အချက်အလက်အစစ်နဲ့ အစားထိုးပါ။ **အားလုံးအစားထိုးပြီးမှ** `team` အောက်က `"sampleNote"` ကို `""` ပြောင်းပါ။ Sample စာကြောင်း ပျောက်သွားပါမယ်။

## Product အသစ် ထပ်ထည့်ရန်

၁။ Product ပုံကို `public/assets/` ထဲ ထည့်ပါ။ ဥပမာ `my-product.webp`။ PNG၊ JPG၊ WebP နဲ့ SVG သုံးနိုင်ပါတယ်။

၂။ `public/data/site.js` မှာ **`"products"` အောက်က `"items": [`** ကို ရှာပါ။ `technology.items` နဲ့ မမှားပါစေနဲ့။

၃။ ရှိပြီးသား product ရဲ့ `{ ... }` block တစ်ခုလုံး၊ အတွင်းက `details` list အပါအဝင် copy လုပ်ပြီး **အဲဒီ products.items list ထဲမှာပဲ** ထပ်ထည့်ပါ။ Product နှစ်ခုကြား comma `,` ခံပါ။

၄။ အောက်ကပုံစံအတိုင်း product အချက်အလက်တွေ ပြင်ပါ။ ဒါဟာ ရေးနည်းဥပမာဖြစ်ပြီး specs တွေကို ကိုယ့် product အချက်အလက်အစစ်နဲ့ ဖြည့်ပါ။

```js
{
  "label": "ROM / PRODUCT 02",
  "category": "PRODUCT CATEGORY",
  "name": "သင့် Product အမည်",
  "description": "Product က ဘာလုပ်ပေးနိုင်သလဲ၊ ဘယ်သူတွေအတွက် အသုံးဝင်သလဲ ရေးပါ။",
  "image": "assets/my-product.webp",
  "imageAlt": "Product ပုံအကြောင်း အတိုချုံး",
  "imageCaption": "",
  "details": [
    { "label": "Model", "value": "သင့် model အမည်" },
    { "label": "Application", "value": "အသုံးပြုမည့် နယ်ပယ်" }
  ],
  "cta": "ဆက်သွယ်မေးမြန်းရန်",
  "ctaHref": "#contact"
}
```

၅။ Save လုပ်ပြီး Refresh လုပ်ပါ။ **Product အသစ်အတွက် ပုံ၊ စာသားနဲ့ specs ပါတဲ့ showcase အသစ် အလိုအလျောက်ပေါ်ပါမယ်။** HTML/CSS မှာ section ထပ်ရေးစရာမလိုပါ။

| Product field | ဖြည့်ရန် |
| --- | --- |
| `label` | ပုံအပေါ်ဘက် label / model identifier |
| `category` | Product အမျိုးအစား |
| `name` | Product နာမည် |
| `description` | ရှင်းလင်းချက် |
| `image` | Product ပုံ path |
| `imageAlt` | ပုံကိုဖော်ပြသည့် စာသား |
| `imageCaption` | ပုံအောက် caption။ မလိုရင် `""` |
| `details` | Specs စာရင်း။ `label` နဲ့ `value` ပါတဲ့ row တွေ ထပ်ထည့်နိုင်ပါတယ် |
| `cta` | Link စာသား |
| `ctaHref` | သွားမယ့် link။ `#contact` သို့မဟုတ် အခြား URL |

**Specs row ထပ်ထည့်ရန်:** `details` list ထဲမှာ `{ "label": "အချက်အလက်ခေါင်းစဉ်", "value": "တန်ဖိုး" }` ထပ်ထည့်ပါ။ Row နှစ်ခုကြား comma ခံပါ။

**Product အစဉ်ပြောင်းရန်:** `products.items` ထဲက block တွေကို အပေါ်အောက်ရွှေ့ပါ။ List အစဉ်အတိုင်း website မှာ ပြပါတယ်။

**Product ဖယ်ရန်:** သက်ဆိုင်ရာ `{ ... }` block တစ်ခုလုံးကို ဖျက်ပါ။

**AMR မဟုတ်တဲ့ product ထည့်ရန်:** အထက်ပါ field တွေကို ကိုယ့် product အတွက် ဖြည့်ရုံပါပဲ။ Hero နောက်ခံကိုပါ ပြောင်းချင်ရင် `hero.image` ကို ပြင်ပါ။

**Application / industry cards ထပ်ထည့်ရန်:** `products.applications` ထဲမှာ `label`, `title`, `description` ပါတဲ့ object ထပ်ထည့်ပါ။

## Contact နဲ့ social links

- `contact.email` — ဆက်သွယ်ရန် email။ နှိပ်ရင် visitor ရဲ့ email app ဖွင့်ပေးပါတယ်။
- `contact.phone` — ဖုန်း။ မပြချင်ရင် `""` ထားပါ။
- `contact.location` — တည်နေရာ။
- `footer.socials` — LinkedIn၊ GitHub၊ Facebook ရဲ့ `label` နဲ့ `href`။
- `brand.website` နဲ့ `brand.websiteLabel` — Company website link နဲ့ ပြသမယ့်စာသား။

## ပြင်ပြီး မတက်လာရင်

- ပုံက `public/assets/people/aung-aung.jpg` မှာရှိရင် data ထဲမှာ **`assets/people/aung-aung.jpg`** လို့ပဲရေးပါ။ `public/` မထည့်ပါနဲ့။
- Filename အကြီးအသေးကို အတိအကျတူအောင် ရေးပါ။ `Photo.JPG` နဲ့ `photo.jpg` က hosting ပေါ်မှာ မတူပါ။
- ကိုယ့်စက်ထဲက absolute path ကို မသုံးပါနဲ့။ Repo ထဲက relative path ကို သုံးပါ။
- Object block နှစ်ခုကြား comma `,`၊ စာသား quote `"` နဲ့ ပိတ်ကွင်း `}` / `]` တွေ စစ်ပါ။
- စာသားထဲမှာ double quote ထည့်ချင်ရင် `\"` လို့ရေးပါ။
- Save ပြီး browser ကို `Ctrl + Shift + R` နဲ့ Refresh လုပ်ပါ။

## Cloudflare Pages ပေါ်တင်ရန်

အပြောင်းအလဲတွေကို GitHub repo ဆီ commit/push လုပ်ပြီး Cloudflare Pages မှာ repo ကို ရွေးပါ။

| Setting | ဖြည့်ရန် |
| --- | --- |
| Framework preset | `None` |
| Production branch | ကိုယ်သုံးသည့် branch၊ ဥပမာ `main` |
| Build command | `exit 0` |
| Build output directory | `public` |
| Root directory | Repo root / default အတိုင်းထားပါ |
| Environment variables | မလိုပါ |

Deploy ပြီးရင် `*.pages.dev` link ကို ဖွင့်ကြည့်ပါ။ ကိုယ့် domain ချိတ်ဖို့ Pages project → **Custom domains → Set up a custom domain** မှာ `amr.romdynamics.com` ထည့်ပါ။

GitHub integration ချိတ်ပြီးနောက် commit/push လုပ်တိုင်း Cloudflare က ပြန် deploy လုပ်ပေးပါတယ်။ Local file တွေကို ပြင်လိုက်ရုံနဲ့ live website က ချက်ချင်းမပြောင်းပါ။

## အမှန်တကယ်တင်မယ့် content

`assets/300-kg-payload-amr.webp` က [REPROBOTS မှ YOUIBOT L300](https://www.reprobots.com/product-page/youibot-l300-lifting-series-amr) ရဲ့ reference ပုံဖြစ်ပါတယ်။ KILO MOVERS အစစ်ရဲ့ပုံ မဟုတ်တာကို website ရဲ့ caption မှာ ဖော်ပြထားပါတယ်။ ကိုယ့် product ပုံအစစ်ရရင် ဖိုင်ကို အစားထိုးပြီး သက်ဆိုင်ရာ product ရဲ့ `imageAlt` နဲ့ `imageCaption` ကိုပါ ပြင်ပါ။

Company website/contact နဲ့ AMR စာသားတွေကို ROM Dynamics အတွက် ဖြည့်ထားပါတယ်။ လက်ရှိ AMR SVG က concept illustration ဖြစ်ပြီး product photograph အစစ်နဲ့ အစားထိုးနိုင်ပါတယ်။ Engineer/advisor ပုံနဲ့ profile တွေက သင်ဖြည့်ရန်ထားရှိထားတဲ့ နေရာတွေပါ။

Member အမည်၊ ပုံ၊ ရာထူး၊ advisor affiliation နဲ့ product အမည်/specs အစစ်တွေ ဖြည့်ပြီး နောက်ဆုံး preview ကြည့်ပါ။ Team ဖြည့်ပြီးရင် `team.sampleNote` ကို `""` လုပ်ပါ။ Browser title နဲ့ description ကို `meta` မှာ ပြင်နိုင်ပြီး social preview အတွက် `public/index.html` ရဲ့ မူလ title/meta tags ကိုပါ တူအောင်ထားပါ။
