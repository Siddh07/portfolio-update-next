export const CONTACT_EMAIL = "sidd.hant.1793@gmail.com";
export const CONTACT_PHONE_DISPLAY = "+977 9863423816";
export const CONTACT_PHONE_HREF = "tel:+9779863423816";
export const CONTACT_LOCATION = "Kathmandu / Bhaktapur, Nepal";
export const CONTACT_TIMEZONE = "Asia/Kathmandu";
export const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
  "dece7f8b-5331-460e-80bb-d7194872262a";

export const CONTACT_SOCIALS = [
  {
    label: "GitHub",
    handle: "@Siddh07",
    href: "https://github.com/Siddh07",
  },
  {
    label: "LinkedIn",
    handle: "Siddhant Shrestha",
    href: "https://www.linkedin.com/in/siddhant-shrestha-341853198/",
  },
  {
    label: "Instagram",
    handle: "@siddhant_shrestha_07",
    href: "https://www.instagram.com/siddhant_shrestha_07/",
  },
] as const;

export interface InquiryTemplate {
  id: string;
  label: string;
  subject: string;
  body: string;
}

export const INQUIRY_TEMPLATES: readonly InquiryTemplate[] = [
  {
    id: "role",
    label: "Full-Stack Role",
    subject: "Full-Stack Engineering Opportunity",
    body: "Hi Siddhant,\n\nWe are looking for a Full-Stack Developer to join our team and would love to discuss your experience with React, Next.js, TypeScript, and Node.js.\n\nRole details / timeline:\n",
  },
  {
    id: "project",
    label: "Web Project",
    subject: "Web Application Project Inquiry",
    body: "Hi Siddhant,\n\nI would like to collaborate on a web application project. Here is a quick overview of the scope and timeline:\n",
  },
  {
    id: "consultation",
    label: "Technical Consultation",
    subject: "Technical Architecture / UI Consultation",
    body: "Hi Siddhant,\n\nI'd like to schedule a consultation regarding frontend architecture, Next.js performance, or API design.\n\nTopics to cover:\n",
  },
  {
    id: "hello",
    label: "General Hello",
    subject: "Hello from your portfolio",
    body: "Hi Siddhant,\n\nWanted to reach out and connect after checking out your portfolio.\n",
  },
];

export interface InboxMessage {
  id: string;
  sender: string;
  senderEmail: string;
  tag: string;
  subject: string;
  preview: string;
  timeLabel: string;
  paragraphs: readonly string[];
}

export const INBOX_MESSAGES: readonly InboxMessage[] = [
  {
    id: "welcome",
    sender: "Siddhant Shrestha",
    senderEmail: CONTACT_EMAIL,
    tag: "Welcome",
    subject: "Thanks for visiting",
    preview:
      "Hi there — feel free to drop a message anytime using Compose.",
    timeLabel: "Today",
    paragraphs: [
      "Hi there, thanks for stopping by my portfolio. Whether you have a question, a project idea, or just want to say hello, feel free to send a note using Compose.",
      "You can also reach me directly using my email or phone number in the contact details panel.",
    ],
  },
  {
    id: "work",
    sender: "Siddhant Shrestha",
    senderEmail: CONTACT_EMAIL,
    tag: "Work",
    subject: "Open for projects & roles",
    preview:
      "Currently open to full-time roles, freelance builds, and collaborations.",
    timeLabel: "Kathmandu",
    paragraphs: [
      "I am a full-stack web developer based in Kathmandu, Nepal, currently open to full-time engineering roles, freelance builds, and collaborations.",
      "If you have a timeline or project scope in mind, share a few details and I'll reply as soon as I can.",
    ],
  },
  {
    id: "links",
    sender: "Siddhant Shrestha",
    senderEmail: CONTACT_EMAIL,
    tag: "Quick Note",
    subject: "Projects & resume",
    preview:
      "Looking for past work or my CV? You can jump straight to Projects or Resume.",
    timeLabel: "Pinned",
    paragraphs: [
      "If you'd like to look through my recent repositories and live demos before reaching out, head over to Projects (/projects).",
      "For a printable copy of my experience and education, you can open Resume (/resume) anytime.",
    ],
  },
];

export interface SendMailResult {
  ok: boolean;
  error?: string;
}

export async function sendWeb3FormsMessage({
  name,
  email,
  subject,
  message,
  botcheck = false,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck?: boolean;
}): Promise<SendMailResult> {
  const resolvedSubject =
    subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name: name.trim(),
        email: email.trim(),
        subject: resolvedSubject,
        message: message.trim(),
        from_name: "Siddhant Shrestha Portfolio",
        botcheck,
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!response.ok || !data?.success) {
      return {
        ok: false,
        error: data?.message || "Could not send message right now.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error while sending. Please try again or use email.",
    };
  }
}

export function buildMailtoUrl({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): { mailtoUrl: string; plainText: string } {
  const resolvedSubject =
    subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`;

  const bodyLines = [
    name.trim() ? `Name: ${name.trim()}` : "",
    email.trim() ? `Email: ${email.trim()}` : "",
    "",
    message.trim(),
  ]
    .filter((line, idx, arr) => line !== "" || (idx > 0 && idx < arr.length - 1))
    .join("\n");

  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    resolvedSubject
  )}&body=${encodeURIComponent(bodyLines)}`;

  const plainText = [
    `To: ${CONTACT_EMAIL}`,
    `Subject: ${resolvedSubject}`,
    "",
    bodyLines,
  ].join("\n");

  return { mailtoUrl, plainText };
}
