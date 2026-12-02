var e=`---
title: The app in a browser
description: The portal Web, the community app laid out for a browser window, sharing the screens of the phone.
---

A doc page of react-doc can be shown as a whole as an app of its own, a **portal** (react-doc: \`main/doc_page_impl_portal.md\`). Every community provides two: **Zene** (\`web\`), the app for a window of a desktop browser, told here, and **Showcase**, the home page built around the phone ([The home page](zene-portal-showcase.md)). The phone of [The app on a phone](zene-ui.md) shows what the app will be on a phone; this is what it is on a computer, and what a deployment of the community opens.

**To open it** on the example community: **Open the app** on the home page, **Zene** in the switcher at the top left of a document, or \`?portal=web\` after the address of this page. (A link in a document does not open a portal yet: react-doc, \`main/doc_page_impl_TODO.md#portal-object\`.)

<!--renderComp=DiagramText-->
\`\`\`text
┌─────────────┬──────────────────────────────────────┬────────────────┐
│ [▣ Zene ⌃⌄] │ Zene example community  [◉ Mika ⌄]   │ a form open:   │
│ ⌂ Home      ├──────────────────────────────────────┤  New post,     │
│ ◎ Discover  │   the screen: the root of the tab,   │  Member,       │
│ ♪ Activity 3│   or the last screen pushed over it, │  New message   │
│ ◉ Me        │   with its own Back                  │  (what the     │
│ [+ Create]  │                                      │  phone slides  │
│             │                                      │  up as a sheet)│
│ ▤ Doc page  │                                      │                │
└─────────────┴──────────────────────────────────────┴────────────────┘
  the rail        the column of the screen              beside it
\`\`\`

- **The rail** holds the switcher of the portals of the page (where it offers others), the four tabs with the count of what calls for the person on Activity, **Create** (the same menu as the **+** of the phone), and the way to the documents.
- **The column of the screen** is the screen of the phone, at a width that reads well: the root screen of the tab, or the last screen pushed over it, with its Back. Above it, the community, and **who you are**.
- **Who you are** is who holds the device in the demonstration: a face and a name, opening the people of the community, a visitor among them, and the accounts the person may act as. It is the session panel of the phone made small; what the actions changed is not listed here (the phone in the documents shows it).
- **A form** opens beside the screen, where the phone slides a sheet up: the screen stays in sight while it is filled. A menu (Create, Act as) is a small card over the window.
- **In a narrow window** (800 pixels and less) it is one column: the tabs in a bar at the top, a form over the whole window, as on the phone.

## One app, its looks

<!--renderComp=DiagramText-->
\`\`\`text
the mode App (a block)            the portal Web (the whole window)
  ZenePhone: pages side by side,    ZenePortalWeb: a rail, one screen
  stacks that slide, sheets         at a time, a form beside it
  (the portal Showcase draws
  this phone on its page)
        │                                  │
        └──────────────┬───────────────────┘
                       ▼  the same
  screens, parts, sheets      app/screen/, app/part/, app/sheet/
  what screens are handed     app/zene-app-build.js: zeneAppBuild
  where the person is         app/ZeneAppStore.js (a store per look)
  the actions and the data    backend/ZeneBackendLocal.js: one backend
                              per object and partition
\`\`\`

- **Nothing of the app is copied.** The portal draws the screens of \`app/\`; what they are handed (\`zeneAppBuild\`) and how the device follows the data (\`useZeneDevice\`) are in one module both looks import. A new screen, a new action or a new form is in both at once.
- **One session, one person.** The backend and the device are kept in the browser under keys of the object and the partition (\`zeneKeyBaseGet\`), the same for both looks: what is done in the portal shows on the phone of the documents, and who signed in on one is signed in on the other.
- **Each look keeps its own place.** The phone remembers where it is for its block; the portal keeps it in the address (below).
- **The partition** is the object's default one (\`example\` here), so the published community shows. A portal of an object is adjusted in \`portal.yaml\` of the object's folder: the example community starts the portal at the moment the demonstration starts at and with Mika holding the device, as [The app](zene-demo.md) does (\`param.time\`, \`param.signIn\`).

## The address of a place

Where the reader is, the tab and the screens pushed over it, is the address of the portal (\`at\` of react-doc), so Back and Forward of the browser go through it, a reload opens the same place, and a place is a link (\`portal/web/zene-portal-place.js\`, tested by its \`.test.js\`):

<!--renderComp=DiagramText-->
\`\`\`text
?portal=frontend:w64o374jrp5/web                       Home
  &at=/discover                                        the tab Discover
  &at=/discover/account/1h9tpvdf3ia                    a homepage pushed on it
  &at=/home/event/hojq6hj5zv9                          an event, from Home
  &at=/me/profileField/account=…;field=bio             a parameter of keys
\`\`\`

- **A step is a screen and its parameter**: the id alone when the parameter is one id, else its keys and values. What is not a tab or a screen of the app ends the place there: a mistyped place opens what it names of it, never nothing.
- **A tab, a pushed screen and Back are steps of the history.** Nothing slides: a screen taken off is gone at once.

## The files

<!--renderComp=DiagramText-->
\`\`\`text
comp-mdx/portal/
  zene-portal-comp.js       the portals registered, exposing "portal"
  comp.yaml
  ZenePortalWho.jsx  .css   who you are: shared with the home page
  web/
    ZenePortalWeb.jsx       the portal: the rail, the column
    ZenePortalWeb.css       where things stand; their look is Zene.css
    zene-portal-place.js    the place as the address says it (+ .test.js)
  showcase/                 the home page (zene-portal-showcase.md)
comp-mdx/app/
  zene-app-build.js         what every look shares
type.yaml                   portalList: web
.doc-page/object-frontend/w64o374jrp5--…/portal.yaml   the example's start
\`\`\`

## Later

- **What the session panel shows, in the portal**: the log of the actions with their effects, as a panel the reader opens. The phone in the documents shows it now.
- **The person of a real account.** Who holds the device is chosen among the example people. Deployed behind a sign-in, the account signed in would be the person (a mapping from an account of the identity provider to an individual of the community), and the actions would run on a server ([Actions](zene-action.md#where-the-actions-run)).
- **Wider screens of their own**: the screens are those of the phone, at a reading width. A calendar of events or the members of a group could use the room of a wide window.
`;export{e as default};