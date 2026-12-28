---
title: 'How I built PR Sift inside GitHub’s own page'
description: 'Pull requests grew from 20 files to thousands once AI joined in. How I built a review tool on top of the page that is already open, and the choices behind it.'
date: '2026-12-28'
category: 'Software engineering'
icon: 'lucide:git-pull-request'
readingTime: '4 min read'
---

Not long ago, a pull request was about 20 files. You read it from top to bottom, left a few comments and approved it. Then we started writing code with AI, and pull requests grew to thousands of files, with many more of them to read.

So I wanted two things while reviewing: hide what I don’t need right now, and move quickly through the rest. That became [PR Sift](https://chromewebstore.google.com/detail/pr-sift/kdbgdnoafohnnojmoaaabdomgfigdhln), a free and open-source Chrome extension. This is how it works inside, and why.

::project-video{src="/apps/pr-sift/filters.mp4" poster="/apps/pr-sift/filters.jpg" alt="Clicking the file type filters in PR Sift: the list narrows to the chosen files, and a hidden type shows crossed out." width="1600" height="1000"}
Click a file type to see only those files. Shift-click to hide it.
::

## Start from the page that is already open

A review tool usually begins with a new website, a sign-in and a server that reads your code. I didn’t want any of the three. You are already on the pull request, and you are already signed in to GitHub.

GitHub also gives every pull request as plain text: add `.diff` to its address and you get every changed line. PR Sift reads that text with the session you already have, splits it into files, and draws its own review on top of the page.

::sketch-figure{name="pr-sift/inside-github" alt="GitHub sends the .diff as plain text to the browser tab that shows the pull request. Inside the tab, PR Sift reads the diff, filters it by type, folder and viewed files, and draws the files left to read. Filters, viewed marks and notes are kept in the browser. There is no server and no account."}
GitHub sends the diff, and the rest happens in the tab.
::

Living in someone else’s page has a price. GitHub’s styles would change my buttons, and mine would change GitHub’s. So the whole interface sits in a shadow root, a part of the page with its own styles that the rest can’t reach.

The keyboard needs the same care. GitHub has its own shortcuts, so a letter typed in a private note must not also trigger one of them. Key presses that start inside PR Sift stop there. Only Escape is let through.

## A viewed mark belongs to the change

You read forty files, and someone pushes again. Which ones do you have to open a second time?

If a mark only says “this file was read”, there is no good answer. So PR Sift doesn’t store a yes or a no. It takes the change you read, turns its text into a short fingerprint, and stores that next to the file’s name. After a push, it compares the two.

```ts [useViewed.ts]
const isViewed = (f: PrFile) => viewed.value[f.filename] === f.hash
```

If the fingerprint is the same, the file stays read. If it is different, the file comes back.

::sketch-figure{name="pr-sift/viewed-marks" alt="Two files, each with a fingerprint taken when it was read. After a new push, Invoice.php has the same fingerprint and is still viewed. Payment.php has a different fingerprint and is back on the list."}
One line of code decides which files you read again.
::

It leans to the safe side. The fingerprint includes line numbers, so when code above a change moves it down the file, that file comes back too, even though its own lines are the same. Reading a file twice costs less than missing a change.

## Draw every file, a little at a time

Thousands of files can freeze a page. The usual answer is to draw only what is on the screen and throw away the rest while you scroll.

That is fast, but it breaks something people use all the time. Press Ctrl+F, search for a function, and the browser finds nothing, because the file you want isn’t in the page yet.

PR Sift draws the first 40 files at once. The others follow whenever the browser is idle, and their code is filled in for about 12 milliseconds at a time, so scrolling and typing stay smooth. After a moment every file is really there, and the browser’s own search can find it.

Colouring the code works in a similar way. The part that knows every programming language is large, so it isn’t loaded on every GitHub page. It arrives when the first piece of code needs it.

## Let AI sort, and keep the approval

AI filled the pull request, so it can help you get through it. You can connect your own assistant to the review you have open and ask it to mark every file where only an import path changed. This part is new, so it is in beta and off until you turn it on.

Here a wrong answer is worse than no answer. If a file is marked as “only imports” and one real line hides in it, nobody will read that line. So the assistant doesn’t judge the files. PR Sift does, with a strict rule: every changed line has to fit, or the file gets no label at all.

```ts [changeKinds.ts]
if (solid.every(isImport)) {
  kinds.push('imports', 'imports_and_namespace')
}
```

A diff that was cut short gets no label either, because nobody can say what the missing part holds.

The assistant talks to PR Sift on your own computer. It can list files, show them and mark them, and one click brings them back. It can’t comment, approve or merge. The person who approves is still you.

## What is still missing

- **Viewed marks stay in one browser.** They don’t sync with the “Viewed” box on GitHub yet. It is [an open issue](https://github.com/haythamasalama/pr-sift/issues/59).
- **GitHub changes its page.** The title, the branches and the merge button are read from it, so when GitHub moves something, I have to follow.

## Try it, or read the code

PR Sift is on the [Chrome Web Store](https://chromewebstore.google.com/detail/pr-sift/kdbgdnoafohnnojmoaaabdomgfigdhln), and all of it is [on GitHub](https://github.com/haythamasalama/pr-sift), with a page on [how it is put together](https://github.com/haythamasalama/pr-sift/blob/main/docs/ARCHITECTURE.md). There is no account to create, and your code stays in your browser.

I also wrote about [the questions behind each feature](https://medium.com/@haythamasalama/pull-requests-used-to-be-20-files-then-ai-arrived-71311b6d47ba) on Medium.
