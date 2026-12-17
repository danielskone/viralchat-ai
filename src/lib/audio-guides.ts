// Spoken walkthroughs for each section of the app. Each guide is a list of
// short sentences: the player reads them one at a time and shows the current
// one as a caption, so keep every line short and in plain words.

export type AudioGuide = {
  /** Route prefix this guide belongs to, e.g. "/booking". */
  path: string;
  /** Section name, shown on the Listen button. */
  title: string;
  lines: string[];
};

export const AUDIO_GUIDES: AudioGuide[] = [
  {
    path: "/dashboard",
    title: "Dashboard",
    lines: [
      "Welcome to ViralChat. This is your Dashboard.",
      "At the top you can see your numbers at a glance: new contacts, conversations, and how your automations are doing.",
      "The chart shows your message activity over time.",
      "Use the menu on the left to move around. Every section has its own Listen button, just like this one.",
      "New here? Open the Tutorial in the menu. It walks you through setup step by step and ticks things off as you finish them.",
    ],
  },
  {
    path: "/tutorial",
    title: "Tutorial",
    lines: [
      "This is the Tutorial. It has short lessons for everything in ViralChat.",
      "The bar at the top shows how much you have set up. Lessons tick off by themselves when you finish them.",
      "Each lesson has its own Listen button, so you can hear the steps read out loud.",
      "When you are ready, press the button at the bottom of a lesson to jump straight to that part of the app.",
      "Start with lesson one: connect Instagram and Messenger.",
    ],
  },
  {
    path: "/inbox",
    title: "Conversations",
    lines: [
      "This is Conversations. Every Instagram and Messenger chat lands here.",
      "Pick a person on the left to open the chat on the right.",
      "If you type a reply yourself, that chat switches to Human mode, and automations pause for that person.",
      "When you are done, press the Human mode button at the top of the chat. It flips back to Bot mode, and your automations answer again.",
      "If a message failed to send, the reason shows in red under it.",
    ],
  },
  {
    path: "/contacts",
    title: "Contacts",
    lines: [
      "This is Contacts. Everyone who messages you, fills in a form, or books a time is saved here.",
      "Use the search box and the tags to find people fast. Tags like booked or lead form are added for you.",
      "Click a name to see their details, their tags, and their history.",
      "You can also add a contact yourself with Create contact, or bring in a list with Import.",
    ],
  },
  {
    path: "/pipeline",
    title: "CRM Pipeline",
    lines: [
      "This is the CRM Pipeline. It shows where each lead is, from new lead all the way to won.",
      "Drag a card from one column to another to move that person to a new stage.",
      "Automations can move people too, using the Set stage step.",
    ],
  },
  {
    path: "/chatbot",
    title: "AI Chatbot",
    lines: [
      "This is the AI Chatbot. It answers questions you did not write an automation for.",
      "First, give your assistant a name, a greeting, and a short description of how it should talk, then press Save assistant.",
      "Next, add your prices, hours, services, and common questions with Add knowledge. The more you add, the better it answers.",
      "Try it out in the Preview chat on this page.",
      "When you are happy with it, switch it on.",
    ],
  },
  {
    path: "/automations/",
    title: "Automation editor",
    lines: [
      "This is the automation editor.",
      "For a Comment to DM automation, work down the left side from top to bottom.",
      "First, choose which post people comment on: a specific post, any post, or your next post.",
      "Then type the words to look for, like LINK or PRICE, or choose any comment.",
      "Next, set up the public reply and the private message they will get. You can add a link button with Add a link.",
      "The phone on the right shows a preview. Use the Try it tab to test it without posting anything.",
      "When it looks right, press Go Live at the top right.",
      "For other automations, click the trigger box to set the keyword, click a message box to write the reply, then press Activate.",
    ],
  },
  {
    path: "/automations",
    title: "Automations",
    lines: [
      "This is Automations. Automations reply for you, day and night.",
      "Press Comment to DM to send a private message to anyone who comments a keyword on your post.",
      "Or press New automation to reply when someone sends you a keyword in a DM.",
      "Each automation shows whether it is active. Click one to edit it.",
      "Tip: test from your personal Instagram or Messenger, not from ViralChat's inbox.",
    ],
  },
  {
    path: "/booking",
    title: "Booking",
    lines: [
      "This is Booking. It lets customers pick a time with you, without any back and forth.",
      "Tick Booking is on, set the days and hours you are free, then press Save booking settings.",
      "To send your booking link in a DM, put booking link in double curly brackets into any automation message.",
      "Each person gets their own link, so their booking lands on their contact.",
      "New bookings show on this page and in your notifications.",
    ],
  },
  {
    path: "/pages",
    title: "Landing Pages",
    lines: [
      "This is Landing Pages. A landing page is a simple web page with a sign-up form.",
      "Press New page to make one.",
      "Change the headline and the button text, tick Published, then press Save page.",
      "Copy the page link and put it in your Instagram bio, a DM, or an ad.",
      "Everyone who signs up becomes a contact. You can also send them straight to your booking page.",
    ],
  },
  {
    path: "/broadcasts",
    title: "Broadcasts",
    lines: [
      "This is Broadcasts. Send one message to many people at once, like a sale or an announcement.",
      "Press New broadcast, write your message, and choose who gets it, for example everyone with a tag.",
      "Press Save, check how many people can get it, then press Send now.",
      "Meta only allows broadcasts to people who messaged you in the last 24 hours. ViralChat counts them for you and skips the rest.",
    ],
  },
  {
    path: "/email",
    title: "Email Follow-ups",
    lines: [
      "This is Email Follow-ups. Emails go out by themselves after someone signs up or books.",
      "First, make a free account at resend dot com and add your website domain there.",
      "Then paste your Resend key and your sending address here, and press Connect.",
      "Press Send me a test email to check that it arrives.",
      "Finally, press New follow-up, edit the emails, tick On, and save.",
    ],
  },
  {
    path: "/templates",
    title: "Templates",
    lines: [
      "This is Templates. Templates are ready-made automations you can use in one click.",
      "Pick one and press Use template. It is saved as a draft, so nothing goes out yet.",
      "Change the messages to fit your business, test it, then press Activate.",
    ],
  },
  {
    path: "/analytics",
    title: "Analytics",
    lines: [
      "This is Analytics. It shows how your messages, automations, and leads are doing over time.",
      "Use it to see which automations bring in the most people, and where leads drop off.",
    ],
  },
  {
    path: "/integrations",
    title: "Integrations",
    lines: [
      "This is Integrations. Here you connect the accounts ViralChat works with.",
      "Press Connect with Facebook, log in, and allow everything it asks for.",
      "Then pick your Facebook Page. The Instagram account linked to that page connects with it.",
      "Your Instagram must be a Business or Creator account linked to your Facebook Page.",
      "Use the check button to make sure the connection is working. Your keys are stored safely and never shown again.",
    ],
  },
  {
    path: "/notifications",
    title: "Notifications",
    lines: [
      "This is Notifications. New bookings, sign-ups, and anything that needs your attention show up here.",
      "Press Mark all as read to clear them.",
    ],
  },
  {
    path: "/team",
    title: "Team",
    lines: [
      "This is Team. Invite people to help you run your account.",
      "Owners manage billing. Admins manage integrations and automations. Staff work the inbox and the CRM.",
      "Pick a role and press Create invite link, then send that link to the person you want to add.",
    ],
  },
  {
    path: "/billing",
    title: "Billing",
    lines: [
      "This is Billing. It shows your plan and how much of it you are using.",
      "To unlock more automations and features, pick a plan and follow the steps to pay.",
    ],
  },
  {
    path: "/settings",
    title: "Settings",
    lines: [
      "This is Settings. Change your workspace name and details here.",
      "You can also save replies you use often, turn the demo data on or off, and manage your security.",
    ],
  },
];

/** The guide for the page at this path, choosing the most specific match. */
export function guideForPath(pathname: string): AudioGuide | undefined {
  let best: AudioGuide | undefined;
  for (const g of AUDIO_GUIDES) {
    const hit = g.path.endsWith("/")
      ? pathname.startsWith(g.path) && pathname.length > g.path.length
      : pathname === g.path || pathname.startsWith(g.path + "/");
    if (hit && (!best || g.path.length > best.path.length)) best = g;
  }
  return best;
}
