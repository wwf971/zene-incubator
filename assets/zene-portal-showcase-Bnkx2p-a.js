var e=`---
title: The home page
description: The portal Showcase, the home page of the app as a product has one, built around the phone, live.
---

Every community provides a second [portal](zene-portal-web.md) beside the app in a browser: **Showcase** (\`showcase\`), the page a product opens with. It says what the app is, and shows it: the phone on it is the app itself, and the page around the phone hands it from person to person. **This doc page opens on it**: the address of the site shows the Showcase of the example community, and its bar and its foot lead to the documents.

**To open it** from a document: choose **Showcase** in the switcher at the top left of this page, or add \`?portal=showcase\` to its address.

<!--renderComp=DiagramText-->
\`\`\`text
┌──────────────────────────────────────────────────────────────────────┐
│ ♪ zene   The tour · How it works · Where it runs  [Documents] [Open] │
├────────────────────────────────────┬─────────────────────────────────┤
│ Find your group. Fill the hall.    │      [◉ Mika holds the phone ⌄] │
│ [Take the tour] [Open in a browser]│        ┌──────────────┐         │
│ 12 musicians · 4 groups · 9 events │     ♫  │              │  ♪      │
│ what the community plays, passing  │        │  the phone:  │         │
├────────────────────────────────────┤        │  the app,    │         │
│ The tour: the cast, the stories    │        │  live        │         │
│   a click: the phone changes hands │        │              │         │
│   and goes there                   │        └──────────────┘         │
├────────────────────────────────────┤     stays in sight beside       │
│ Every tap is an action: the session│     the three chapters          │
├────────────────────────────────────┴─────────────────────────────────┤
│ Written once, shown four ways: a document, a browser, Android, cloud │
│ the foot: the documents, the other portals, links                    │
└──────────────────────────────────────────────────────────────────────┘
\`\`\`

- **The phone stays in sight.** Three chapters pass beside it: what the app is, the tour, and what a tap does. The phone is as tall as the window lets it stand whole.
- **The numbers and the faces are the community's.** The counts, the cast, the tags passing by and the session are read from the data items the phone shows, never written into the page.
- **A tag passing by opens on the phone**, and so does every face of the cast: a click is the thing itself.
- **In a narrow window** (below 1040 pixels) it is one column, the phone after the first chapter. A story brings the phone into sight, and **More stories** under the phone leads back.
- **It leads out**: **Open the app** shows the portal Zene of the same community, **Documents** and the foot show the documents. Where a page offers neither (a deployment showing one portal), their buttons are not drawn.

## Stories

A story puts the phone **in the hands of a person, at a place of the app**, so a feature is seen where it lives. A click on a story signs that person in, goes to the tab, pushes the screens, and the reader goes on from there.

A community tells its stories in the parameters of the portal, \`portal.yaml\` in the folder of its object. A story names things as a person does, by handle, label and name, never by id:

\`\`\`yaml
portalList:
  - id: showcase
    param:
      storyList:
        - id: decide               # its name in the address: ?at=/decide
          title: Decide who joins
          text: Kenji owns Aurora, so Lena's applications wait for him.
          icon: baton              # a drawing of the app's icons
          signIn: kenji.mori       # who holds the phone; none: whoever does
          actAs: aurora.orch       # the account acted as; none: their own
          tab: activity            # home | discover | activity | me
          activity: To decide      # the Activity narrowed to a category
          open:                    # the screens pushed over the tab
            - account: aurora.orch
              view: group          # about | post | event | group | space
            - tag: Bowed strings
            - space: Aurora members
            - channel: rehearsals  # of the space named before it
            - event: Dress rehearsal
            - file: Rehearsal plan
            - profileEdit: mika.violin
\`\`\`

- **What a story names and the community has not is said, never hidden**: the story is greyed with the reason (*the community has no tag named Tuba*). A story that is no story (no title, a tab that is none) is left out, and the tour says how many are.
- **A community without stories has no tour**: the page is the phone, what the app is, and the session.
- **The story told is the address** (\`at\` of react-doc): \`?portal=showcase&at=/decide\` opens the page with the phone at that story, and Back of the browser tells the story before.

## What a tap does

The third chapter shows the session of the phone ([the backend of the demonstration](zene-ui.md#the-backend-of-the-demonstration)): each action run, by whom, and the data items it made, changed or removed. It is the session panel of [The app](zene-demo.md), said for a visitor. **Start over** forgets the session and puts the phone back as the page opened it.

## One session, three looks

The Showcase, the portal Zene and the phone of the documents share the backend and the device of the object and its partition (\`zeneKeyBaseGet\`): what is done on one shows on the others, and who holds the phone on one holds it on the others. Nothing of the app is written for this page: it draws \`ZenePhone\`, as the mode App does.

## The page a site opens with

\`PortalDefault\` in \`.doc-page/entry.yaml\` names the Showcase of the example community, so the address of this doc page, served alone or built (the page on GitHub Pages), opens the home page; a link to a document still opens the document (react-doc: \`main/doc_page_impl_portal.md#the-address\`). A deployment decides for itself: its own config is over the doc page's, so [the product Zene](zene-deploy-product.md) still opens the app.

## The files

<!--renderComp=DiagramText-->
\`\`\`text
comp-mdx/portal/
  zene-portal-comp.js          both portals registered, exposing "portal"
  ZenePortalWho.jsx  .css      who holds the device: shared by both
  web/                         the portal Zene (zene-portal-web.md)
  showcase/
    ZenePortalShowcase.jsx     the page: the app, the story told, the ways out
    ZeneShowcaseStage.jsx      the phone, who holds it, the drawings behind
    ZeneShowcaseChapter.jsx    what the app is, the tour, what a tap does
    ZeneShowcaseSection.jsx    the bar, where it runs, the foot
    ZeneShowcasePart.jsx       buttons, heads, what rises into place
    ZeneShowcaseArt.jsx        its drawings, in the hand of the app's icons
    ZenePortalShowcase.css
    zene-showcase-story.js     a story read and resolved, pure (+ .test.js)
type.yaml                      portalList: showcase
.doc-page/entry.yaml           PortalDefault
.doc-page/object-frontend/w64o374jrp5--…/portal.yaml   the example's stories
\`\`\`

## Later

- **A story that plays itself**: steps taken on the phone one after the other (open the member, give the role), with the page saying what happens.
- **The page in Japanese**, by a language of the package's own.
- **Screens of the stories as pictures** for a reader who cannot run the app (a preview of a link).
`;export{e as default};