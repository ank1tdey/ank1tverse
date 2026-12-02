// ─────────────────────────────────────────────────────────────
// Every word, link, image and video on the site lives in this file.
// Media goes in /public/media/. Write paths without a leading slash,
// for example 'media/reel-1.mp4'. A box with an empty path ('') stays off
// the live site.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Ankit Dey',
  tagline: 'Designer & Storyteller',
  subtitle: 'I design brands, build websites, make videos and tell stories.',
  location: 'Kolkata, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
  email: 'ankitdeypersonal@gmail.com',
  // Country code + number, digits only.
  whatsapp: '918617646356',
  whatsappGreeting: "Hi Ankit, I'd like to talk about a project.",
};

// Boxes with no image or video yet stay off the live site, so it never looks
// unfinished. Set this to true to see the empty boxes while you prepare content.
export const showEmptySlots = false;

// Hero photo. `image` is the full photo (shown in black and white behind the
// name). `cutout` is optional: the same photo with the background removed, so
// you stand in front of your name.
export const hero = {
  image: '',
  cutout: '',
};

// The title and description Google shows, and the preview when the link is
// shared on WhatsApp, LinkedIn and so on.
export const seo = {
  // Your website address. If you ever change it, change public/CNAME to match.
  url: 'https://ank1tverse.com/',
  title: 'Ankit Dey | Designer & storyteller in Kolkata',
  description:
    'Ankit Dey designs brands, builds websites and tells stories, from Kolkata, for small businesses, startups and individuals.',
  shareTitle: 'Ankit Dey | Designer & storyteller',
  shareText: 'I design brands, build websites and tell stories.',
};

// Menu links at the top, and the button on the right of the menu.
export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const headerButton = { label: 'Start a project', href: '#contact' };

export const intro = {
  text: 'I turn curiosity into concepts, and concepts into things people can experience: brand identities, websites, campaigns and content for small businesses, startups and anyone with an idea worth showing.',
  primary: 'Start a project',
  primaryHref: '#contact',
};

// The boxes that fly in under the intro, left to right. `ratio` is width / height:
// '9/16' for reels, '3/2' or '16/9' for wide video, '1/1' for square.
// `type` is 'video' or 'image'; `poster` is the still shown before a video plays.
// The files live in public/media.
export const showreel = [
  { type: 'video', src: 'media/reel-1.mp4', poster: 'media/reel-1.jpg', ratio: '9/16', label: 'Reel 1' },
  { type: 'video', src: 'media/wide-1.mp4', poster: 'media/wide-1.jpg', ratio: '3/2', label: 'Wide video 1' },
  { type: 'image', src: 'media/square.jpg', ratio: '1/1', label: 'Square image' },
  { type: 'video', src: 'media/wide-2.mp4', poster: 'media/wide-2.jpg', ratio: '3/2', label: 'Wide video 2' },
  { type: 'video', src: 'media/reel-2.mp4', poster: 'media/reel-2.jpg', ratio: '9/16', label: 'Reel 2' },
];

export const servicesSection = { title: 'What I make' };

export const services = [
  {
    title: 'Brand identity',
    text: 'Logos, colours, type and the rules that keep your brand looking like itself everywhere.',
  },
  {
    title: 'Websites',
    text: 'Designed and coded by me, built to load fast and read well on any phone.',
  },
  {
    title: 'Graphic design',
    text: 'Posters, social posts, campaigns and print, each built around one clear idea.',
  },
  {
    title: 'Content Creation & Storytelling',
    text: 'Visual stories, captions and scripts that sound like you, not like a template.',
  },
];

export const approach = {
  statement: 'Understand first. Design second. Build third.',
  steps: [
    { title: 'Understand', text: 'I learn your business, your audience and what the work has to do before drawing anything.' },
    { title: 'Design', text: 'The idea becomes a look and a system you can see, react to and shape with me.' },
    { title: 'Build', text: 'I turn the approved design into the finished thing: files, a website or a full campaign.' },
  ],
};

export const about = {
  title: 'About',
  paragraphs: [
    "I'm Ankit Dey, a designer from Kolkata who also builds what he designs. I trained in game and interactive media design at Arena Animation, and it taught me to think in experiences: how something moves, how it feels to use, and what people remember after they leave.",
    'Today I run WebToU, a digital creative agency for small businesses, startups and individuals. I shape the brand, write the story and code the website, so the idea stays whole from the first sketch to launch day.',
    "I'm also studying business, so every project starts with the same question: what does this need to achieve? Once that's clear, I make it look and feel right.",
  ],
  // A photo (or short video) next to the text, for example 'media/about.jpg'.
  photo: { image: 'media/about.jpg', video: '' },
  photoLabel: 'Your photo',
  credits: [
    { role: 'Founder & CTO', detail: 'WebToU' },
    { role: 'BA, Game & Interactive Media Design', detail: 'Arena Animation', when: '2022–2024' },
    { role: 'BBA', detail: 'Amity University Online', when: '2026–2029, in progress' },
    { role: 'Languages', detail: 'English, Bengali, Hindi' },
  ],
};

export const contact = {
  title: "Let's talk",
  text: 'Tell me about your brand, your launch or the website you have in mind. I reply on WhatsApp or email.',
  whatsappLabel: 'Chat on WhatsApp',
  emailLabel: 'Copy email',
  emailCopied: 'Email copied',
  formTitle: 'Or write it here and send it through WhatsApp',
  nameLabel: 'Your name',
  emailFieldLabel: 'Your email (optional)',
  messageLabel: 'What do you need?',
  messagePlaceholder: 'A logo for my café, a website for my studio, posts for a launch…',
  formButton: 'Send on WhatsApp',
  formNote: 'Opens WhatsApp with your message ready to send.',
  fallbackText: 'Your message is ready. Open WhatsApp to send it.',
  footerText: 'Made in Kolkata.',
};

export const socials = [
  { label: 'Behance', href: 'https://www.behance.net/anki1tdey' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ank1tdey/' },
  { label: 'Instagram', href: 'https://www.instagram.com/ank1tcore/' },
  { label: 'GitHub', href: 'https://github.com/ank1tdey' },
];
