---
layout: post
description: Bukti bahwa gambar bisa di-host di Blogspot lalu dipanggil ke blog Eleventy yang sudah memakai image optimizer.
title: Living tentang images hosting using blogspot
category: Teknologi
author: Aby
dek: Sejatinya kamu bisa host gambar di blogspot lalu dipanggil ke blog Eleventy kamu yang sudah dipasang iamges optimizer
tags:
  - Tips&Trick
date: 2026-08-10
---

```
---
title: "Living proof about images hosting in blogspot"
layout: base.njk
description: "Living proof that you can host your images on Blogspot, then call them in an Eleventy blog with a native image optimizer setting in an Eleventy shortcode"
tags: 
  - Tips&Trick
permalink: "/{{ title | slug }}/"
date: 2026-07-31
---
```

test.

Living proof that you can <mark>host your images on Blogspot, then call them in an Eleventy blog with a native image optimizer setting in an Eleventy shortcode</mark>, so whatever the original image file format, it always ends up as `.webp` with a fallback or `.avif` (if you set it that way).

And since it has been successful, I'm now starting to think about using Blogspot for writing in my own language and calling the images to my Eleventy static blog.

This is a **solution** for the image problem. You know, if you use a static site, you need to call images via a URL and host them on another image hosting service like Netlify, upload them manually to a GitHub repo, then have Netlify build and call them via a link URL in your Eleventy blog.

It's fine, but for **devices** with low specs this is a disaster. However, with a WYSIWYG editor, writing a blog and uploading images happens in a single place.

But I do love writing in Markdown, so I'll just do this combination, I guess. code is mess but totally work so well.

```html
![t](https://blogger.googleusercontent.com/img/a/AVvXsEgGZvoWzKtzspC_2uS3OTgimqivlA38KrpJL4X5dr9EoZbgDQJita1tkdP_-CdQjiw43z0hpo6GtgJIyCDK1K-VMIsjGfnBIejZ0AKqAUbf7NrFmpArtNLwaHxVXrWyFKMHJrw3pl9d4UoBnDhHFdgFyAEE3WANYHleqPaaK546BIVqCGJ2iKy-rXHfRK4)
```

![t](https://blogger.googleusercontent.com/img/a/AVvXsEgGZvoWzKtzspC_2uS3OTgimqivlA38KrpJL4X5dr9EoZbgDQJita1tkdP_-CdQjiw43z0hpo6GtgJIyCDK1K-VMIsjGfnBIejZ0AKqAUbf7NrFmpArtNLwaHxVXrWyFKMHJrw3pl9d4UoBnDhHFdgFyAEE3WANYHleqPaaK546BIVqCGJ2iKy-rXHfRK4)

![h](https://blogger.googleusercontent.com/img/a/AVvXsEiqGk_-VwNrECRixSKNvV0sZMoJPjhkiyRRQHf0ZnRELINLRWU9D2Z_4jAsaBEuMHNP8C6bitxrW9b3Ta2GgjcH9EK0fAg6CNyRCRw04wk3r_XxHZSerUTnW6Nbcbe-kZPtNz_KZ8cYxs9J-Dom8mPs-OI7445odBa8sghCXyOFQqLCXQc4RwE-gN6WJzA)
