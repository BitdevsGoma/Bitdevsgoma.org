# GOMA Bitcoin Developers

Simple Jekyll site for hosting all of the links from meetups past and future.

## Development

You'll need [Ruby & Jekyll](https://jekyllrb.com/docs/installation/) to run the
site locally. Once they're setup:

* Clone the repository and go into the directory
* Run `bundle install`
* Run `jekyll serve`
* Go to http://localhost:4000

## Making a Post

To make a new post, make a new file in `_posts/` with a title of
`YYYY-MM-DD-title-goes-here`. At the top of the file you'll want to provide the
following information:

```md
---
layout: post # Always post
type: socratic # or whitepaper for a whitepaper series
title: "Name of the Post"
---
```

After that, it's just simple markdown. The site will auto-generate the rest.

### Translated Posts and Pages

French is the default language. English pages live under `en/`, and translated
posts keep their own files in `_posts/`. Give both versions the same
`translation_key` and set the translated version's `lang` to `en`:

```yaml
lang: en
translation_key: socratic-seminar-20
permalink: /en/2027-01-30-socratic-seminar-20
```

Use the same `translation_key` on the French version. The language switcher
links to the matching translation when available and otherwise returns to the
other language's homepage.

## Changing Site Data

Site configuration is in `_config.yml`; navigation and site settings are in
`_data/settings.yml`; translated interface text is in `_data/i18n.yml`.

## Attributions

Thanks to [LeNPaul](https://github.com/LeNPaul/jekyll-starter-kit) for the
Jekyll starter kit this was forked from.
