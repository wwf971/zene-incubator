var e=`---
title: Zene
description: Music groups and events, kept as data items, changed by actions, shown as an app on a phone.
---

Zene helps people join music groups and organize music events. This package of react-doc keeps a whole music community as **one frontend object**, says in one place **what each person may do and what it changes**, and draws **the app** on a simulated phone over that data. The concepts are in [Core concepts](zene-core.md); try the app in [The app](zene-demo.md).

The address of this page opens its **home page**, the portal Showcase: the phone, live, beside a tour of what the app does ([The home page](zene-portal-showcase.md)). The same app fills the window in the portal **Zene** ([The app in a browser](zene-portal-web.md)). Both are in the switcher at the top left of this page, and at \`?portal=showcase\` and \`?portal=web\` after its address.

## How it is built

<!--renderComp=DiagramText-->
\`\`\`text
the app on a phone        screens, gestures, forms               zene-ui.md
     │ reads a world          │ asks for an action
     ▼                        ▼
queries                   actions                            zene-action.md
  feed, search, inbox …     who may · is it possible · effects
     │                        │ effects: create / update / delete items
     ▼                        ▼
the world     every entity of one partition, with its indexes
     ▲
     │ read from, written to
a backend     in the page: the partition and a session over it
              later: a server running the same actions
     ▲
the data      a frontend object of the type zene.community:  zene-data.md
items         one item per entity, a partition per community
\`\`\`

- **The data is items, never screens.** An account, a membership, an application, a tag: each is one asset item of the object, with its kind, an id, and a path \`/{partition}/{kind}/{id}\`. Where the items are stored is the storage layer's choice (files on the development server, a storage point behind a network), so the same app runs on another backend.
- **The meaning is the actions.** A button never writes data: it asks for an action of the catalog, which says who may run it, refuses with a reason, and answers its effects, the items it creates, updates and deletes. The demonstration applies them in the page; an MVP sends the same request to a server running the same catalog.
- **The app is a view.** Every screen is a query over the world for the person holding the phone; the session beside the phone shows each action with its effects.

## The documents

| | |
| --- | --- |
| [Core concepts](zene-core.md) | groups, subgroups, events, individuals, accounts, tags: brief |
| [The app](zene-demo.md) | the app on the example community, with the session beside it |
| [Data items](zene-data.md) | the kinds of items, their fields, ids, paths, partitions, the tag DAG |
| [Availability](zene-availability.md) | when people can play: declarations at any scale, merged by specificity |
| [Timeline](zene-timeline.md) | every relation holds for a period, each end as precise as it is known |
| [Actions](zene-action.md) | who may do what, and what it changes: the catalog, and where it runs |
| [Spaces and messages](zene-chat.md) | where a group talks with its members and its fans, roles, files and notes pinned for a period, direct messages |
| [The app on a phone](zene-ui.md) | the screens, gestures, forms, icons, and the backend of the demonstration |
| [The app in a browser](zene-portal-web.md) | the portal Zene: the same app in the whole window, a rail of tabs, the screen, a form beside it; each place an address |
| [The home page](zene-portal-showcase.md) | the portal Showcase, what this page opens with: the phone beside what the app is, stories that hand it from person to person, what each tap changed |
| [Piano keyboard](zene-piano.md) | a piano in a document or a homepage: chords, scales, melodies marked and played, a pitch to tune to |
| [The app on Android](zene-deploy-mobile-capacitor.md) | the same components built into an apk with Capacitor, the example built in |
| [Zene in the cloud](zene-deploy-product.md) | this doc page kept in versions by a vault, pushed from here; a template of a community; a product people register at and use in a browser |
| [Later](zene-todo.md) | what is left for later |

## The files

<!--renderComp=DiagramText-->
\`\`\`text
type.yaml                  the type zene.community: kinds, partitions, modes,
                           its portals
comp-mdx/model/            the semantic model, pure: kinds, world, roles,
                           actions, queries, availability, spaces and
                           messages, the Activity (+ tests)
comp-mdx/backend/          the backend of the demonstration
comp-mdx/app/              the app: phone, stores, screens, sheets, icons,
                           media/photo/ (the photos of posts)
comp-mdx/portal/           the portals: web/ the app in a browser window,
                           showcase/ the home page around the phone
comp-mdx/Zene*Table.jsx    the modes Actions and Data items
comp-mdx/relation/         the mode Relations: its scenes, pure (+ tests),
                           drawn by the switching viewport of cloud-dev-vis
comp-mdx/piano/            the piano keyboard, a component of documents:
                           its model (+ tests), sound, samples
script-data/               the example community, the script writing it
script-build/              the static page (pages-deploy.sh), the samples
.doc-page/object-frontend/ the example object, its items in item/example/,
                           the stories of its home page in portal.yaml
\`\`\`

\`npm install\` brings the libraries of the piano (\`package.json\`); \`npm test\` runs the tests of the models.
`;export{e as default};