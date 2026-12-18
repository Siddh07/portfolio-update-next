"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import ContactDetailsPanel from "@/components/ContactDetailsPanel";
import {
  buildMailtoUrl,
  CONTACT_EMAIL,
  INBOX_MESSAGES,
  INQUIRY_TEMPLATES,
  sendWeb3FormsMessage,
  type InboxMessage,
} from "@/lib/contact";
import avatarImg from "@/public/Images/Headshot-avatar.webp";

type MailFolder = "compose" | "inbox" | "sent" | "drafts";

interface StoredMailItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

const STORAGE_SENT_KEY = "siddhant-contact-sent";
const STORAGE_DRAFTS_KEY = "siddhant-contact-drafts";
const MAIL_STORE_EVENT = "portfolio-mail-store-updated";

function subscribeMailStore(onStoreChange: () => void): () => void {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(MAIL_STORE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(MAIL_STORE_EVENT, onStoreChange);
  };
}

function getStoreSnapshot(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]";
  }
}

function getStoreServerSnapshot(): string {
  return "[]";
}

function parseMailItems(raw: string): StoredMailItem[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredMailItem =>
        Boolean(item) &&
        typeof item.id === "string" &&
        typeof item.subject === "string" &&
        typeof item.message === "string"
    );
  } catch {
    return [];
  }
}

function writeMailItems(key: string, items: StoredMailItem[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
    window.dispatchEvent(new Event(MAIL_STORE_EVENT));
  } catch {
    // Ignore private-mode / quota errors gracefully
  }
}

function useStoredMail(key: string) {
  const raw = useSyncExternalStore(
    subscribeMailStore,
    () => getStoreSnapshot(key),
    getStoreServerSnapshot
  );

  return useMemo(() => parseMailItems(raw), [raw]);
}

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "Just now";
  }
}

export default function ContactMailClient() {
  const [activeFolder, setActiveFolder] = useState<MailFolder>("compose");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInboxId, setSelectedInboxId] = useState<string | null>(null);
  const [selectedSentId, setSelectedSentId] = useState<string | null>(null);

  // Composer fields
  const [editingDraftId, setEditingDraftId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: "success" | "error";
    text: string;
    fallbackMailto?: string;
  } | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const sentItems = useStoredMail(STORAGE_SENT_KEY);
  const draftItems = useStoredMail(STORAGE_DRAFTS_KEY);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredInbox = useMemo(() => {
    if (!normalizedQuery) return INBOX_MESSAGES;
    return INBOX_MESSAGES.filter(
      (item) =>
        item.subject.toLowerCase().includes(normalizedQuery) ||
        item.preview.toLowerCase().includes(normalizedQuery) ||
        item.tag.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredSent = useMemo(() => {
    if (!normalizedQuery) return sentItems;
    return sentItems.filter(
      (item) =>
        item.subject.toLowerCase().includes(normalizedQuery) ||
        item.message.toLowerCase().includes(normalizedQuery) ||
        item.name.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery, sentItems]);

  const filteredDrafts = useMemo(() => {
    if (!normalizedQuery) return draftItems;
    return draftItems.filter(
      (item) =>
        item.subject.toLowerCase().includes(normalizedQuery) ||
        item.message.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery, draftItems]);

  const selectedInbox: InboxMessage | null = useMemo(
    () => INBOX_MESSAGES.find((m) => m.id === selectedInboxId) ?? null,
    [selectedInboxId]
  );

  const selectedSent: StoredMailItem | null = useMemo(
    () => sentItems.find((m) => m.id === selectedSentId) ?? null,
    [sentItems, selectedSentId]
  );

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const resetComposer = () => {
    setEditingDraftId(null);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setBotcheck(false);
    setSubmitResult(null);
  };

  const handleOpenCompose = () => {
    setActiveFolder("compose");
    setSelectedInboxId(null);
    setSelectedSentId(null);
  };

  const handleFolderSwitch = (folder: MailFolder) => {
    setActiveFolder(folder);
    setSelectedInboxId(null);
    setSelectedSentId(null);
  };

  const handleApplyTemplate = (tplSubject: string, tplBody: string) => {
    setSubject(tplSubject);
    setMessage(tplBody);
    setSubmitResult(null);
  };

  const handleCopyPlainText = async (text: string, label = "Message copied to clipboard") => {
    try {
      await navigator.clipboard.writeText(text);
      showNotice(label);
    } catch {
      showNotice("Clipboard access blocked by browser");
    }
  };

  const handleSaveDraft = () => {
    if (!subject.trim() && !message.trim() && !name.trim() && !email.trim()) {
      showNotice("Write a subject or message before saving a draft");
      return;
    }
    const id = editingDraftId ?? `draft-${Date.now()}`;
    const nextDraft: StoredMailItem = {
      id,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || "(No subject)",
      message: message.trim(),
      timestamp: new Date().toISOString(),
    };
    const nextList = [nextDraft, ...draftItems.filter((d) => d.id !== id)];
    writeMailItems(STORAGE_DRAFTS_KEY, nextList);
    setEditingDraftId(id);
    showNotice("Draft saved locally in your browser");
  };

  const handleSend = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setSubmitResult(null);

    try {
      const res = await sendWeb3FormsMessage({
        name,
        email,
        subject,
        message,
        botcheck,
      });

      if (res.ok) {
        const sentRecord: StoredMailItem = {
          id: `sent-${Date.now()}`,
          name: name.trim() || "Visitor",
          email: email.trim(),
          subject:
            subject.trim() ||
            `Portfolio Inquiry from ${name.trim() || "Visitor"}`,
          message: message.trim(),
          timestamp: new Date().toISOString(),
        };

        writeMailItems(STORAGE_SENT_KEY, [sentRecord, ...sentItems]);
        if (editingDraftId) {
          writeMailItems(
            STORAGE_DRAFTS_KEY,
            draftItems.filter((d) => d.id !== editingDraftId)
          );
          setEditingDraftId(null);
        }

        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setBotcheck(false);
        setSubmitResult({
          type: "success",
          text: "Message sent! I'll get back to you soon.",
        });
        showNotice("Message sent directly to Siddhant's inbox");
      } else {
        const { mailtoUrl } = buildMailtoUrl({ name, email, subject, message });
        setSubmitResult({
          type: "error",
          text: res.error ?? "Could not send message right now.",
          fallbackMailto: mailtoUrl,
        });
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleLoadDraft = (draft: StoredMailItem) => {
    setEditingDraftId(draft.id);
    setName(draft.name);
    setEmail(draft.email);
    setSubject(draft.subject === "(No subject)" ? "" : draft.subject);
    setMessage(draft.message);
    setSubmitResult(null);
    setActiveFolder("compose");
  };

  const handleDeleteStored = (key: string, id: string) => {
    const source = key === STORAGE_SENT_KEY ? sentItems : draftItems;
    writeMailItems(
      key,
      source.filter((item) => item.id !== id)
    );
    if (selectedSentId === id) setSelectedSentId(null);
    if (editingDraftId === id) setEditingDraftId(null);
  };

  const handleReplyToInbox = (msg: InboxMessage) => {
    setSubject(msg.subject.startsWith("Re:") ? msg.subject : `Re: ${msg.subject}`);
    setSubmitResult(null);
    setActiveFolder("compose");
  };

  const navFolders: { id: MailFolder; label: string; badge?: number }[] = [
    { id: "compose", label: "Compose" },
    { id: "inbox", label: "Inbox", badge: INBOX_MESSAGES.length },
    { id: "sent", label: "Sent", badge: sentItems.length },
    { id: "drafts", label: "Drafts", badge: draftItems.length },
  ];

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#1F1F1F] flex flex-col">
      {/* Top Gmail-Style Header Bar */}
      <header className="bg-[#F6F8FC] border-b border-[#E1E3E1] px-3 sm:px-5 py-2.5">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/"
              aria-label="Back to Portfolio"
              className="h-9 w-9 rounded-full inline-flex items-center justify-center text-[#444746] hover:bg-[#EAEFF7] transition-colors shrink-0"
            >
              <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                <path
                  d="M12.5 8h-9m0 0L7 4.5M3.5 8 7 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <h1 className="text-base sm:text-lg font-medium text-[#1F1F1F] leading-tight truncate">
              Contact Me
            </h1>
          </div>

          {/* Search Input */}
          <div className="order-3 sm:order-2 w-full sm:w-auto sm:flex-1 sm:max-w-md">
            <label htmlFor="mail-search" className="sr-only">
              Search mail
            </label>
            <div className="relative flex items-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 text-[#5F6368] absolute left-3.5 pointer-events-none"
              >
                <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="m13.5 13.5 3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                id="mail-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search inbox, drafts, or sent..."
                className="w-full rounded-full bg-[#EAF1FB] focus:bg-white border border-transparent focus:border-[#C2E7FF] pl-9 pr-4 py-2 text-sm text-[#1F1F1F] placeholder:text-[#5F6368] focus:outline-none focus:shadow-xs transition-colors"
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="order-2 sm:order-3 flex items-center gap-2 shrink-0">
            <a
              href="#direct-details"
              className="lg:hidden rounded-full bg-white hover:bg-[#EAF1FB] border border-[#E1E3E1] px-3 py-1.5 text-xs font-medium text-[#1F1F1F] transition-colors"
            >
              Contact Details ↓
            </a>
            <Link
              href="/projects"
              className="hidden sm:inline-flex rounded-full bg-white hover:bg-[#EAF1FB] border border-[#E1E3E1] px-3.5 py-1.5 text-xs font-medium text-[#1F1F1F] transition-colors"
            >
              Projects
            </Link>
            <Link
              href="/resume"
              className="hidden sm:inline-flex rounded-full bg-white hover:bg-[#EAF1FB] border border-[#E1E3E1] px-3.5 py-1.5 text-xs font-medium text-[#1F1F1F] transition-colors"
            >
              Resume
            </Link>
          </div>
        </div>
      </header>

      {/* Main 3-Column Hybrid Workspace */}
      <main className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col lg:flex-row gap-4 p-3 sm:p-4">
        {/* Left Mail Sidebar */}
        <aside
          aria-label="Mail folders"
          className="w-full lg:w-[220px] shrink-0 flex flex-col gap-3"
        >
          <button
            type="button"
            onClick={handleOpenCompose}
            className="w-fit lg:w-full rounded-2xl bg-[#C2E7FF] hover:bg-[#B2DFFC] text-[#001D35] px-5 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.14)] inline-flex items-center justify-center lg:justify-start text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0]"
          >
            <span>Compose</span>
          </button>

          <nav aria-label="Mail navigation">
            <ul className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
              {navFolders.map((folder) => {
                const isActive = activeFolder === folder.id;
                return (
                  <li key={folder.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => handleFolderSwitch(folder.id)}
                      className={`w-full rounded-full px-4 py-2 text-xs sm:text-[13px] flex items-center justify-between gap-3 transition-colors ${
                        isActive
                          ? "bg-[#D3E3FD] text-[#001D35] font-medium"
                          : "text-[#444746] hover:bg-[#EAEFF7]"
                      }`}
                    >
                      <span>{folder.label}</span>
                      {typeof folder.badge === "number" && (
                        <span className="text-[11px] tabular-nums opacity-80">
                          {folder.badge}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Center Mail Canvas */}
        <section
          aria-label="Mail workspace"
          className="flex-1 min-w-0 bg-white rounded-2xl border border-[#E1E3E1] flex flex-col overflow-hidden"
        >
          {/* COMPOSE VIEW */}
          {activeFolder === "compose" && (
            <form onSubmit={handleSend} className="flex flex-col flex-1">
              <div className="bg-[#F2F6FC] border-b border-[#E1E3E1] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-medium text-[#1F1F1F]">
                    {editingDraftId ? "Edit Draft" : "New Message"}
                  </h2>
                  {statusNotice && (
                    <span className="rounded-full bg-[#E6F4EA] text-[#137333] px-2.5 py-0.5 text-[11px] font-medium">
                      {statusNotice}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveDraft}
                    className="rounded-full bg-white hover:bg-[#EAF1FB] border border-[#E1E3E1] px-3 py-1 text-xs font-medium text-[#444746] transition-colors"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={resetComposer}
                    className="rounded-full hover:bg-[#E1E9F4] px-3 py-1 text-xs font-medium text-[#5F6368] transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>

              {/* Mail Header Fields */}
              <div className="divide-y divide-[#E1E3E1] px-4 sm:px-5">
                <div className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xs font-medium text-[#5F6368] w-14 shrink-0">
                      To
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFD] border border-[#E1E3E1] pl-1 pr-3 py-1 text-xs text-[#1F1F1F] max-w-full">
                      <Image
                        src={avatarImg}
                        alt="Siddhant Shrestha"
                        sizes="20px"
                        className="h-5 w-5 rounded-full object-cover shrink-0"
                      />
                      <span className="truncate font-medium">
                        Siddhant Shrestha &lt;{CONTACT_EMAIL}&gt;
                      </span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPlainText(CONTACT_EMAIL, "Email address copied")
                    }
                    className="text-[11px] font-medium text-[#0B57D0] hover:underline"
                  >
                    Copy email
                  </button>
                </div>

                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2.5">
                    <label
                      htmlFor="mail-from-name"
                      className="text-xs font-medium text-[#5F6368] w-14 shrink-0"
                    >
                      From
                    </label>
                    <input
                      id="mail-from-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full text-sm text-[#1F1F1F] placeholder:text-[#80868B] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2.5">
                    <label
                      htmlFor="mail-from-email"
                      className="text-xs font-medium text-[#5F6368] sm:sr-only w-14 shrink-0"
                    >
                      Your Email
                    </label>
                    <input
                      id="mail-from-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full text-sm text-[#1F1F1F] placeholder:text-[#80868B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="py-2.5 flex items-center gap-2.5">
                  <label
                    htmlFor="mail-subject"
                    className="text-xs font-medium text-[#5F6368] w-14 shrink-0"
                  >
                    Subject
                  </label>
                  <input
                    id="mail-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project inquiry, role opportunity, or hello"
                    className="w-full text-sm text-[#1F1F1F] placeholder:text-[#80868B] focus:outline-none"
                  />
                </div>

                {/* Quick Topic Templates */}
                <div className="py-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-medium text-[#5F6368] mr-1">
                    Templates:
                  </span>
                  {INQUIRY_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleApplyTemplate(tpl.subject, tpl.body)}
                      className="rounded-full bg-[#F8FAFD] hover:bg-[#EAF1FB] border border-[#E1E3E1] px-2.5 py-1 text-[11px] font-medium text-[#444746] transition-colors"
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message Body */}
              <div className="flex-1 px-4 sm:px-5 py-3 flex flex-col">
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                />
                <label htmlFor="mail-body" className="sr-only">
                  Message body
                </label>
                <textarea
                  id="mail-body"
                  required
                  rows={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full flex-1 min-h-[220px] resize-y text-sm leading-relaxed text-[#1F1F1F] placeholder:text-[#80868B] focus:outline-none"
                />
              </div>

              {/* Bottom Send Bar */}
              <div className="border-t border-[#E1E3E1] px-4 sm:px-5 py-3 bg-[#F9FBFD] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="rounded-full bg-[#0B57D0] hover:bg-[#0842A0] disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0]"
                  >
                    {isSending ? "Sending..." : "Send"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPlainText(
                        buildMailtoUrl({ name, email, subject, message }).plainText,
                        "Full message copied"
                      )
                    }
                    className="rounded-full bg-white hover:bg-[#EAF1FB] border border-[#E1E3E1] px-4 py-2 text-xs font-medium text-[#1F1F1F] transition-colors"
                  >
                    Copy Message
                  </button>
                </div>
              </div>

              {submitResult && (
                <div
                  className={`border-t border-[#E1E3E1] px-4 sm:px-5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 ${
                    submitResult.type === "success"
                      ? "bg-[#E6F4EA] text-[#137333]"
                      : "bg-[#FCE8E6] text-[#C5221F]"
                  }`}
                >
                  <span>
                    {submitResult.text}
                    {submitResult.fallbackMailto && (
                      <>
                        {" "}
                        <a
                          href={submitResult.fallbackMailto}
                          className="font-semibold underline"
                        >
                          Send via email app instead
                        </a>
                        .
                      </>
                    )}
                  </span>
                </div>
              )}
            </form>
          )}

          {/* INBOX VIEW */}
          {activeFolder === "inbox" && (
            <div className="flex flex-col flex-1">
              <div className="bg-[#F2F6FC] border-b border-[#E1E3E1] px-4 sm:px-5 py-3 flex items-center justify-between">
                <h2 className="text-sm font-medium text-[#1F1F1F]">
                  {selectedInbox ? "Message" : "Inbox — Info & Availability"}
                </h2>
                <span className="text-xs text-[#5F6368]">
                  {filteredInbox.length} messages
                </span>
              </div>

              {selectedInbox ? (
                <div className="p-5 sm:p-6 flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedInboxId(null)}
                      className="rounded-full bg-[#F0F4F9] hover:bg-[#E1E9F4] px-3.5 py-1.5 text-xs font-medium text-[#1F1F1F] transition-colors"
                    >
                      ← Back to Inbox
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReplyToInbox(selectedInbox)}
                      className="rounded-full bg-[#0B57D0] hover:bg-[#0842A0] text-white px-4 py-1.5 text-xs font-medium transition-colors"
                    >
                      Reply
                    </button>
                  </div>

                  <div>
                    <span className="inline-flex rounded-md bg-[#E8F0FE] text-[#1967D2] px-2 py-0.5 text-[11px] font-medium">
                      {selectedInbox.tag}
                    </span>
                    <h3 className="mt-2 text-xl font-medium text-[#1F1F1F]">
                      {selectedInbox.subject}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 pb-4 border-b border-[#E1E3E1]">
                    <Image
                      src={avatarImg}
                      alt={selectedInbox.sender}
                      sizes="36px"
                      className="h-9 w-9 rounded-full object-cover border border-[#E1E3E1]"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#1F1F1F]">
                        {selectedInbox.sender}{" "}
                        <span className="font-normal text-xs text-[#5F6368]">
                          &lt;{selectedInbox.senderEmail}&gt;
                        </span>
                      </p>
                      <p className="text-xs text-[#5F6368]">to me</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm leading-relaxed text-[#1F1F1F]">
                    {selectedInbox.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>
              ) : filteredInbox.length === 0 ? (
                <div className="p-10 text-center text-sm text-[#5F6368]">
                  No inbox messages match &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                <ul className="divide-y divide-[#E1E3E1]">
                  {filteredInbox.map((msg) => (
                    <li key={msg.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedInboxId(msg.id)}
                        className="w-full text-left px-4 sm:px-5 py-3.5 hover:bg-[#F2F6FC] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-[#E8F0FE] text-[#1967D2] px-2 py-0.5 text-[10px] font-medium shrink-0">
                              {msg.tag}
                            </span>
                            <span className="text-sm font-medium text-[#1F1F1F] truncate">
                              {msg.subject}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#5F6368] truncate">
                            {msg.preview}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-[#5F6368] shrink-0">
                          {msg.timeLabel}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* SENT VIEW */}
          {activeFolder === "sent" && (
            <div className="flex flex-col flex-1">
              <div className="bg-[#F2F6FC] border-b border-[#E1E3E1] px-4 sm:px-5 py-3 flex items-center justify-between">
                <h2 className="text-sm font-medium text-[#1F1F1F]">
                  Sent (Saved in Browser)
                </h2>
                <span className="text-xs text-[#5F6368]">
                  {filteredSent.length} items
                </span>
              </div>

              {selectedSent ? (
                <div className="p-5 sm:p-6 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSentId(null)}
                      className="rounded-full bg-[#F0F4F9] hover:bg-[#E1E9F4] px-3.5 py-1.5 text-xs font-medium text-[#1F1F1F]"
                    >
                      ← Back to Sent
                    </button>
                    <div className="flex items-center gap-2">
                      <a
                        href={buildMailtoUrl(selectedSent).mailtoUrl}
                        className="rounded-full bg-[#0B57D0] hover:bg-[#0842A0] text-white px-4 py-1.5 text-xs font-medium"
                      >
                        Open in Mail App
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteStored(STORAGE_SENT_KEY, selectedSent.id)
                        }
                        className="rounded-full bg-[#FCE8E6] text-[#C5221F] px-3.5 py-1.5 text-xs font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-medium text-[#1F1F1F]">
                    {selectedSent.subject}
                  </h3>
                  <p className="text-xs text-[#5F6368]">
                    From {selectedSent.name}
                    {selectedSent.email ? ` (${selectedSent.email})` : ""} •{" "}
                    {formatShortDate(selectedSent.timestamp)}
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1F1F1F] bg-[#F8FAFD] rounded-xl border border-[#E1E3E1] p-4">
                    {selectedSent.message}
                  </pre>
                </div>
              ) : filteredSent.length === 0 ? (
                <div className="p-10 text-center flex flex-col items-center gap-3">
                  <p className="text-sm text-[#5F6368]">
                    No sent messages stored in this browser yet.
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenCompose}
                    className="rounded-full bg-[#C2E7FF] text-[#001D35] px-4 py-2 text-xs font-medium"
                  >
                    Compose a message
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E1E3E1]">
                  {filteredSent.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedSentId(item.id)}
                        className="w-full text-left px-4 sm:px-5 py-3.5 hover:bg-[#F2F6FC] transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#1F1F1F] truncate">
                            {item.subject}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5F6368] truncate">
                            {item.message}
                          </p>
                        </div>
                        <span className="text-[11px] text-[#5F6368] shrink-0">
                          {formatShortDate(item.timestamp)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* DRAFTS VIEW */}
          {activeFolder === "drafts" && (
            <div className="flex flex-col flex-1">
              <div className="bg-[#F2F6FC] border-b border-[#E1E3E1] px-4 sm:px-5 py-3 flex items-center justify-between">
                <h2 className="text-sm font-medium text-[#1F1F1F]">
                  Drafts (Saved in Browser)
                </h2>
                <span className="text-xs text-[#5F6368]">
                  {filteredDrafts.length} drafts
                </span>
              </div>

              {filteredDrafts.length === 0 ? (
                <div className="p-10 text-center flex flex-col items-center gap-3">
                  <p className="text-sm text-[#5F6368]">
                    No saved drafts in this browser.
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenCompose}
                    className="rounded-full bg-[#C2E7FF] text-[#001D35] px-4 py-2 text-xs font-medium"
                  >
                    Start a new draft
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E1E3E1]">
                  {filteredDrafts.map((draft) => (
                    <li
                      key={draft.id}
                      className="px-4 sm:px-5 py-3.5 hover:bg-[#F2F6FC] transition-colors flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadDraft(draft)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="text-sm font-medium text-[#1F1F1F] truncate">
                          <span className="text-[#D93025] font-normal mr-2">
                            Draft
                          </span>
                          {draft.subject}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5F6368] truncate">
                          {draft.message || "Empty body"}
                        </p>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] text-[#5F6368] hidden sm:inline">
                          {formatShortDate(draft.timestamp)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteStored(STORAGE_DRAFTS_KEY, draft.id)
                          }
                          aria-label={`Delete draft ${draft.subject}`}
                          className="rounded-full hover:bg-[#FCE8E6] text-[#5F6368] hover:text-[#C5221F] px-2.5 py-1 text-xs transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>

        {/* Right Persistent Direct Contact Details Panel */}
        <ContactDetailsPanel id="direct-details" />
      </main>
    </div>
  );
}
