export const BUSINESS = {
  name: "Wired Electrical Services",
  phoneDisplay: "07624 489966",
  phoneHref: "tel:+447624489966",
  whatsapp: "https://wa.me/447624489966",
  email: "wired@manx.net",
  emailHref: "mailto:wired@manx.net",
  address: "Millenium Court, Douglas, Isle of Man, IM2 4NN",
  addressShort: "Millenium Court, Douglas, IM2 4NN",
  facebook: "https://www.facebook.com/electricianisleofman/",
} as const;

export const SERVICES = [
  { id: "smart-thermostat", title: "Smart Thermostat Installation", icon: "thermostat", tag: "Mentioned in reviews", blurb: "Hive, Nest, Tado and other smart heating controls fitted and set up properly, so your heating is easy to control from your phone." },
  { id: "ceiling-lighting", title: "Ceiling & Feature Lighting", icon: "lamp", tag: "On Facebook", blurb: "Pendants, spotlights, downlights and dimmer upgrades that change how a room feels, installed neatly with clean lines." },
  { id: "led-lighting", title: "LED & Bookshelf Feature Lighting", icon: "strip", tag: "On Facebook", blurb: "Bespoke LED strips, alcove, cabinet and architectural accent lighting that adds depth and warmth to your home." },
  { id: "outdoor-lighting", title: "Outdoor & Garden Lighting", icon: "sun", tag: "On Facebook", blurb: "Security lighting, pathways, patios and soffits, so your property is safer and looks great after dark." },
  { id: "sockets-switches", title: "Sockets, Switches & Upgrades", icon: "plug", tag: "", blurb: "Extra sockets, USB outlets, modern faceplates and circuit additions to make your home work the way you live." },
  { id: "fault-finding", title: "Fault Finding & Electrical Repairs", icon: "search", tag: "", blurb: "Tripping circuits, lighting issues and things that have simply stopped working: prompt diagnosis and repair." },
  { id: "domestic-works", title: "Domestic Electrical Works", icon: "home", tag: "", blurb: "Kitchen and bathroom electrics, extractor fans, electric showers and the wider electrical side of home improvements." },
  { id: "safety-maintenance", title: "Safety Checks & General Maintenance", icon: "shield", tag: "", blurb: "Consumer unit enquiries, homebuyer and landlord enquiries, and ongoing electrical works. Ask Dan what suits your property." },
] as const;

export type ServiceIcon = (typeof SERVICES)[number]["icon"];

export const SERVICE_OPTIONS: string[] = [...SERVICES.map((s) => s.title), "Other Electrical Work"];

export const TOWN_OPTIONS = ["Douglas", "Onchan", "Peel", "Ramsey", "Castletown", "Port Erin", "Port St Mary", "Laxey", "Ballasalla", "Crosby", "Other Isle of Man"];

export const AREAS = ["Douglas", "Onchan", "Peel", "Ramsey", "Castletown", "Port Erin", "Port St Mary", "Laxey", "Ballasalla", "Crosby", "Kirk Michael", "Foxdale", "Union Mills", "Baldrine", "Santon", "Colby"];

export const PILLARS = [
  { title: "Prompt & Reliable Turnaround", text: "Customers consistently mention how quickly Dan comes out and how work is finished in a timely manner.", quote: "Super quick to come out" },
  { title: "No Fuss, No Mess", text: "Work is carried out with care for your home. Straightforward, professional and left tidy.", quote: "No fuss, no mess" },
  { title: "Fair & Transparent Pricing", text: "Clear, reasonable quotes agreed before work begins, with no surprises when it comes to the bill.", quote: "Fantastic work and fair prices" },
  { title: "Patient & Respectful Service", text: "Time and kindness for everyone in the house, including elderly and vulnerable family members.", quote: "Lovely with my disabled brother and elderly mum" },
] as const;

export const STEPS = [
  { n: "01", title: "Get in touch", text: "Use the quote form, call or send a WhatsApp. Calls, WhatsApp messages and emails go straight to Dan." },
  { n: "02", title: "Clear quote, prompt booking", text: "A straightforward, fair quote and a date that works for you." },
  { n: "03", title: "Clean, quality installation", text: "The job done properly, the area left tidy, and you left happy." },
] as const;

// Verbatim from the Wired Electrical Services Facebook page. Do not edit wording.
export const REVIEWS = [
  { name: "Nicola Padden", text: "Professional, friendly, and reliable. Thanks Dan!" },
  { name: "Alina Phillips", text: "Excellent service, would highly recommend. Lovely guy, you can trust." },
  { name: "Jocelyn Zhao Zhang", text: "Dan installed the smart thermostat for me. Fantastic and prompt services. Highly recommend!" },
  { name: "Natasha Whittaker", text: "Outstanding service from Dan, super quick to come out and was lovely with my disabled brother and elderly mum. Highly recommend!" },
  { name: "Jason Frankland", text: "Fantastic work and fair prices. Recommended" },
  { name: "Gill Courage", text: "No fuss, no mess and reasonable prices. A professional." },
  { name: "Francesca Jackson", text: "Professional friendly service with a smile Quality work carried out in a timely manner at a reasonable price! Highly recommend" },
] as const;

export const FAQS = [
  { q: "How do quotes work?", a: "Send your details through the quote form, call, or message Dan on WhatsApp. Dan will talk through the job with you and give a clear quote before any work starts. Larger or less obvious jobs may need a quick look first." },
  { q: "Which areas of the Isle of Man do you cover?", a: "Wired Electrical Services is based in Douglas and covers the whole Island, including Onchan, Peel, Ramsey, Castletown, Port Erin, Port St Mary, Laxey, Ballasalla, Crosby, Kirk Michael, Foxdale, Union Mills, Baldrine, Santon and Colby." },
  { q: "Can you install a smart thermostat such as Hive, Nest or Tado?", a: "Yes. Smart thermostat installation is one of the jobs customers have mentioned in their reviews. Tell Dan which system you have or are considering and he will confirm what is involved." },
  { q: "Can you upgrade or add lighting in my home?", a: "Yes. That includes pendants, spotlights and downlights, dimmer upgrades, LED strip and bookshelf feature lighting, and outdoor, security and garden lighting." },
  { q: "Will you keep my home tidy?", a: "Keeping the job clean and tidy is a priority. Customers regularly describe the service as “no fuss, no mess”." },
  { q: "What should I do about an urgent electrical fault?", a: "Call or WhatsApp Dan on 07624 489966 and explain the problem. If there is a burning smell, smoke, sparking or anyone at risk, switch off at the consumer unit if it is safe to do so and call 999." },
  { q: "How can I get in touch with Dan?", a: "Call 07624 489966, message on WhatsApp, or email wired@manx.net to reach Dan directly. You can also use the quote form on this page: form enquiries are received by the wired.co.im enquiry desk (site operator David Shelley) and passed on so Dan can reply." },
] as const;
