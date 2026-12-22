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
  { id: "smart-thermostat", title: "Smart thermostat installation", icon: "thermostat", blurb: "Want to control your heating from your phone? Ask about fitting a smart thermostat and setting up the controls. If you already have a model in mind, mention it and your current heating system so Wired can check whether they work together." },
  { id: "ceiling-lighting", title: "Ceiling and feature lighting", icon: "lamp", blurb: "Replace kitchen downlights, fit a pendant over the dining table or change how you light a room. Tell Wired which fittings you want to replace and whether you are changing the room layout or keeping the existing lighting positions." },
  { id: "led-lighting", title: "LED, bookshelf and cabinet lighting", icon: "strip", blurb: "Add a warm glow to a bookcase, light an alcove or make a dark stretch of worktop easier to use. If the joinery is still being built, ask about lighting before it is fitted so there is room to plan where it goes." },
  { id: "outdoor-lighting", title: "Outside lighting for gardens, driveways and entrances", icon: "sun", blurb: "Light the steps to your front door, make a path easier to follow or add lighting around a patio or garage. Tell Wired where you need light after dark and whether you want a switch, a motion sensor or a timed setup." },
  { id: "sockets-switches", title: "Sockets, switches and electrical upgrades", icon: "plug", blurb: "Ask about adding a socket where you need power, replacing worn fittings or moving a switch as part of a room update. Include the room and the appliances you expect to use so Wired can discuss what the job involves." },
  { id: "fault-finding", title: "Electrical fault finding and repairs", icon: "search", blurb: "If a circuit keeps tripping, a light flickers or a socket has stopped working, describe what happens and when it started. Wired can discuss investigating the fault and what may be needed to put it right." },
  { id: "renovation-electrics", title: "Electrical work for kitchens, bathrooms and renovations", icon: "home", blurb: "Planning a kitchen refit or bathroom upgrade? Ask about the electrical work needed for the new layout, including lighting and power. Share a brief outline before work begins so the electrical work can be considered alongside the rest of the project." },
  { id: "safety-maintenance", title: "Electrical safety checks and maintenance enquiries", icon: "shield", blurb: "Tell Wired what needs checking or maintaining and whether you need it for a sale, a tenancy or routine upkeep. Confirm the exact inspection, any written report you need and whether Wired can provide it before booking." },
  { id: "loft-lighting", title: "Loft lighting", icon: "loft", blurb: "Make it easier to see around the hatch and find what you need in the loft. Ask about lighting the access point or the wider loft space. Tell Wired how you use the loft and whether there is already a light or switch there." },
  { id: "ev-charger", title: "Home electric car charger installation", icon: "ev", blurb: "Looking for a home EV charge point in Douglas or elsewhere on the Isle of Man? Tell Wired where you park, where you would like the charger and whether you already have one in mind. Ask what needs checking at the property before choosing a charger or booking installation." },
  { id: "piv", title: "Positive input ventilation (PIV) installation enquiries", icon: "piv", blurb: "A PIV unit introduces a controlled supply of fresh air into a home. If you are exploring ways to deal with condensation or improve ventilation, tell Wired what you have noticed and where. Check whether PIV is suitable for the property rather than assuming it will fix every cause of damp." },
  { id: "ring-doorbell", title: "Ring video doorbell fitting and setup enquiries", icon: "doorbell", blurb: "Want a video doorbell at the front door? Tell Wired which Ring model you have or are considering, whether there is an existing doorbell and how far the entrance is from your Wi-Fi router. Ask whether a battery-powered or wired model is likely to suit the position." },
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
