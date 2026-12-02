var e=`---
title: Zene in the cloud
description: This doc page kept by a vault of react-doc's remote backend in versions, pushed from the repository; a template every account makes its own community of; and a product people register at and use in a browser.
---

Zene is a doc page, so the [remote backend of react-doc](https://github.com/wwf971/react-doc/tree/main/backend_remote) keeps it the way it keeps any doc page: in a vault, as files. Three things are made of it there.

<!--renderComp=DiagramText-->
\`\`\`text
this folder (git)            the vault service             the deployment service
┌─────────────────┐  push   ┌─────────────────────┐ named ┌───────────────────────┐
│ doc-page/       │ ──────► │ doc page Zene       │ ◄──── │ deployment Zene       │
│ react-doc       │  a key  │   v1 v2 … (latest)  │       │   names a version,    │
│ remote push     │         │ workspace           │       │   the portal Zene     │
└─────────────────┘         │   mounts it as zene │       │ product Zene          │
                            │ template            │       │   join, signin        │
                            │   Zene community    │       │   upgraded to the     │
                            └─────────────────────┘       │   latest version      │
                                                          └───────────────────────┘
\`\`\`

## Versions, pushed from here

A **version** is this folder frozen at the backend, numbered, never changed again. It is pushed by the command line of react-doc with a **key** made in the console of the vault service, which opens the versions of the doc page Zene and nothing else:

\`\`\`sh
react-doc remote set . --url <the vault service> --vault <id> --doc-page <id>
react-doc remote key .                       # the key, pasted, then Ctrl-D
react-doc remote push . --note "what changed"
\`\`\`

- **What goes is what git tracks** (and what it would: \`.gitignore\` holds out the rest); \`node_modules/\` never goes. The version says the commit it was pushed from.
- **Where the folder is pushed and its key are kept on the desk**, never in this repository.
- **The npm packages of the piano** (\`package.json\`, \`package-lock.json\`) are installed by the builder of the backend from the lockfile, with no script of theirs run.

## A template: a community of one's own

The workspace that mounts this doc page is frozen as the template **Zene community**, offered to every account. An account that makes an instance of it gets a workspace and a doc page Zene of its own, with the example community copied: its own place to change, deploy, or start a community from. An instance stands alone: a newer version of Zene changes nothing of it.

## A product: Zene for people who only want the app

The deployment **Zene** builds a version of this doc page and shows the portal **Zene** only ([The app in a browser](zene-portal-web.md)): no switcher, no documents. The product **Zene** places it, with:

| | |
| --- | --- |
| its permission | the role \`product-zene\`: only an account holding it is let in |
| its ways in | \`join\`: register (under the sign-up policy \`zene\`, which gives the role); \`signin\`: sign in (the default) |
| its entry | the portal Zene: the address of the product opens the app |

A person opens \`{address}join\`, registers, opens the link of the email, signs in at \`{address}signin\`, and is in the app. An account that existed before signs in the same way and is given the role then.

**A push changes nothing a person of the product sees.** The product shows the version it was built of until its owner **upgrades** it: the deployment then names the latest version, is built, and is placed once the build is built.

## What a person does is still kept in their browser

The app runs its actions in the page over the community this doc page ships ([the backend of the demonstration](zene-ui.md)), and keeps what a person did in their browser. So the product is the same app for everybody who is let in, and nobody sees what another person did. A community shared by its members is the server the [MVP](zene-action.md) runs the catalog on: still to come ([Later](zene-todo.md)).
`;export{e as default};