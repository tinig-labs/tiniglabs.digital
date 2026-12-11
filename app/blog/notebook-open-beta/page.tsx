import type { Metadata } from "next";
import { Brand } from "../../_components/brand";
import { NOTEBOOK_URL, ORGANIZATION, SITE_URL, jsonLd, pageMetadata } from "../../_components/site";
import { P, type PostSection, PostShell, postLink as link } from "../post-shell";
import { getPost } from "../posts";

const post = getPost("notebook-open-beta");
const url = `/blog/${post.slug}/`;

const JOIN_URL = `${NOTEBOOK_URL}/#join`;
const TOOLS_URL = `${NOTEBOOK_URL}/tools`;
const GUIDES_URL = `${NOTEBOOK_URL}/guides`;

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${post.title} | talâ` },
  ogTitle: post.title,
  description: post.summary,
  path: url,
  type: "article",
  publishedTime: post.date,
  image: { url: `${url}opengraph-image`, width: 1200, height: 630, alt: post.title },
});

const POST_JSON_LD = {
  "@type": "BlogPosting",
  headline: post.title,
  description: post.summary,
  datePublished: post.date,
  dateModified: post.date,
  inLanguage: "en-PH",
  url: `${SITE_URL}${url}`,
  mainEntityOfPage: `${SITE_URL}${url}`,
  image: `${SITE_URL}${url}opengraph-image`,
  author: { "@id": ORGANIZATION["@id"] },
  publisher: { "@id": ORGANIZATION["@id"] },
  isPartOf: { "@type": "Blog", name: "talâ", url: `${SITE_URL}/blog/` },
};

const SECTIONS: PostSection[] = [
  {
    id: "whats-changed",
    title: "What's changed",
    body: (
      <>
        <P>
          When the notebook opened in{" "}
          <a href="/blog/notebook-closed-beta/" className={link}>closed beta</a>, you had to request
          access and wait to be approved. That step is gone. Any practising SLP can{" "}
          <a href={JOIN_URL} className={link}>sign up</a> with an email address and start recording
          the same day.
        </P>
        <P>It&apos;s free while in beta.</P>
      </>
    ),
  },
  {
    id: "what-you-get",
    title: "What you get",
    body: (
      <P>
        The notebook itself hasn&apos;t changed. Pick a target from your own word list and record
        your patient. A phoneme model drafts the IPA, the notebook marks each substitution,
        omission, distortion or addition and suggests the phonological process, and percent
        consonants correct builds up for each target. It works offline, syncs across Android,
        iPhone, iPad and computers, and patient data is encrypted on your device.
      </P>
    ),
  },
  {
    id: "free-tools-and-guides",
    title: "Free tools and guides",
    body: (
      <>
        <P>
          Some of the notebook now works without an account. The{" "}
          <a href={TOOLS_URL} className={link}>free tools</a> are an IPA keyboard, a Tagalog to IPA
          converter, and a PCC calculator that compares target and produced IPA sound by sound.
        </P>
        <P>
          The <a href={GUIDES_URL} className={link}>guides</a> have Tagalog articulation word
          lists by sound and position, with IPA, that you can download as a CSV. There&apos;s also
          a plain explanation of each phonological process the notebook suggests, with a Tagalog
          example of each.
        </P>
      </>
    ),
  },
  {
    id: "tell-us-what-breaks",
    title: "Tell us what breaks",
    body: (
      <P>
        It&apos;s still a beta. We&apos;d like to hear how the notebook fits your caseload,
        including what doesn&apos;t work.
        Write to us at <a href="mailto:hello@tiniglabs.digital" className={link}>hello@tiniglabs.digital</a>.
      </P>
    ),
  },
];

export default function NotebookOpenBetaPost() {
  return (
    <main className="w-full flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(POST_JSON_LD)} />
      <PostShell
        post={post}
        lede={
          <>
            The <Brand /> notebook for speech-language pathologists no longer needs an invite.
            Anyone can sign up.
          </>
        }
        sections={SECTIONS}
        cta={{ product: "notebook", home: NOTEBOOK_URL, href: JOIN_URL, label: "Join the beta" }}
      />
    </main>
  );
}
