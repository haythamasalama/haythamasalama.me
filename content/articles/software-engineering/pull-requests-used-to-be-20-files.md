---
title: 'Pull requests used to be 20 files. Then AI arrived.'
description: 'Pull requests were about 20 files, then AI arrived and they grew to thousands. The story behind PR Sift, my free review tool, one question at a time.'
date: '2026-12-28'
category: 'Software engineering'
icon: 'lucide:git-pull-request'
readingTime: '4 min read'
subtitle: 'How a flood of changed files led me to build a small review tool'
cover:
  src: '/articles/pull-requests-used-to-be-20-files/cover.webp'
  alt: 'A short stack of paper beside a tower of paper so tall it leaves the picture'
  width: 1760
  height: 990
---

Not long ago, a pull request was about 20 files. You read it from top to bottom, left a few comments and approved it. It was easy.

Then we started writing code with AI. Pull requests grew to thousands of files, some to tens of thousands, and there were many more of them. *(I told this story in Arabic first. An AI tool helped me write it in English and make the pictures.)*

## Writing got faster. Reading did not.

AI can write a thousand files in one go. Somebody still has to read them and say yes, and that person is responsible for what goes in.

Most of a pull request like this is tests, translations, docs and config, or files where only an import path changed. It all has a reason to be there, and most of it needs a quick look. The files that change how the product behaves are few, and GitHub lists them in between all the others.

So an idea came to me. Let me hide what I don’t need right now, and let me move quickly through the rest. Filters and shortcuts, that was all.

I built it as a Chrome extension called [PR Sift](https://chromewebstore.google.com/detail/pr-sift/kdbgdnoafohnnojmoaaabdomgfigdhln). It is free and open source, and it opens on top of the pull request you are already looking at on GitHub. It grew one question at a time, and these are the questions.

::story-step{src="/articles/pull-requests-used-to-be-20-files/filters.mp4" poster="/articles/pull-requests-used-to-be-20-files/filters.webp" alt="A list of files in a demo pull request. Tests, docs, translations and config are struck out one after another, and 12 files are left, each marked as one that matters." caption="A demo pull request. It starts with 214 files, and 12 are left to read." width="864" height="1080"}
## 1. Which files matter?

Click a file type and you see only that type. Hold Alt and click, and that type disappears, in this pull request and in the next ones. Folders work the same way. Tests, docs, migrations and translations each have their own button.

Those 12 files were there from the start. Now they are the only ones on the screen.
::

::story-step{src="/articles/pull-requests-used-to-be-20-files/noai.mp4" poster="/articles/pull-requests-used-to-be-20-files/noai.webp" alt="A squash and merge window. The names of the AI tools are taken off the commit, and one person, Taylor, stays on it." caption="The tools are left out of the commit, and the person stays." width="864" height="1080" flip}
## 2. Whose name is on the commit?

AI tools add themselves as co-authors. You squash and merge, and their names stay in your history. In PR Sift the tools start unchecked and the people stay. You see every name before you merge, and you can add any of them back.

I’m happy to work with these tools. I also want a commit to carry the names of the people who answer for it.
::

::story-step{src="/articles/pull-requests-used-to-be-20-files/themes.webp" alt="Cards showing the same code in five colour themes, some light and some dark." caption="The same code in GitHub, Gruvbox, Solarized, Catppuccin and Tokyo Night colours." width="864" height="1080"}
## 3. Why does my code look strange here?

You pick the colours of your editor and look at them all day. Then you open a review, and the same code looks like someone else’s. So I added code colours: Catppuccin, Gruvbox, Solarized, Tokyo Night and a few more, each in light and dark. It sounds like a small thing until you read code for an hour.
::

::story-step{src="/articles/pull-requests-used-to-be-20-files/push.mp4" poster="/articles/pull-requests-used-to-be-20-files/push.webp" alt="A bar says that maya-chen pushed 2 commits. Three files come back, each marked as changed, with their changed lines." caption="A new push lands, and only the changed files come back." width="864" height="1080" flip}
## 4. What changed since I read it?

You finish reading, and someone pushes again. PR Sift remembers what you marked as viewed. A bar tells you who pushed and how many files changed, and only those files come back. Everything else stays read.
::

::story-step{src="/articles/pull-requests-used-to-be-20-files/states.mp4" poster="/articles/pull-requests-used-to-be-20-files/states.webp" alt="A grey merge button with the reason it is blocked. The fix is pressed, and the button turns green." caption="The reason, and the button that fixes it." width="864" height="1080"}
## 5. Why can’t I merge?

You approved it and the merge button is still grey. PR Sift writes the reason on the review page, like conflicts, a failed check or a branch that is behind. When GitHub has a button that fixes it, that button is right beside the reason.
::

::story-step{src="/articles/pull-requests-used-to-be-20-files/mcp.mp4" poster="/articles/pull-requests-used-to-be-20-files/mcp.webp" alt="An assistant is asked to mark the files where only an import path changed. They are marked as viewed, and 12 files are left to read." caption="The assistant marks the easy files. The rest are yours to read." width="864" height="1080" flip}
## 6. Can AI help me read, too?

AI filled the pull request, so it can help me get through it. You connect your assistant to the review you have open and ask it to mark every file where only an import path changed. PR Sift shows what it marked, and one click brings the files back.

It can’t comment, approve or merge. That stays with you. This part is new, so it is a beta, and it is off until you turn it on.
::

## What helps, even without my tool

- Hide first, then read. GitHub’s own file filter can already hide some file types.
- Read the files that change behaviour while you are fresh. Leave the translations for the end.
- Let AI sort the files, and keep the approval for yourself.

## If your pull requests grew too

You can add PR Sift from the [Chrome Web Store](https://chromewebstore.google.com/detail/pr-sift/kdbgdnoafohnnojmoaaabdomgfigdhln), and the code is on [GitHub](https://github.com/haythamasalama/pr-sift). Your code stays in your browser, and there is no account to create.

In the next part, I’ll share the order I read a big pull request in.

Thank you for reading, and good luck with your next big one.
