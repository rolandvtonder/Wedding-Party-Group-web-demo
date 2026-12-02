/**
 * The portfolio and the cake gallery, imported from the previous site's
 * "featured items" (one gallery per named setup) and its Cakes page.
 * Generated — photos live in public/media/work/<slug>/ and public/media/cakes/.
 */

export type Photo = {src: string; w: number; h: number};
export type Setup = {slug: string; title: string; occasion: string; cover: string; photos: Photo[]};

export const OCCASIONS = ['Weddings', 'Styled tables', 'Birthdays', 'Showers & picnics', 'Themed parties', 'Corporate & community'] as const;

export const setups: Setup[] = [
  {
    slug: "14th-birthday-bash",
    title: "14th Birthday Bash",
    occasion: "Birthdays",
    cover: "/media/work/14th-birthday-bash/cover.webp",
    photos: [
      {
        src: "/media/work/14th-birthday-bash/01.webp",
        w: 412,
        h: 444
      },
      {
        src: "/media/work/14th-birthday-bash/02.webp",
        w: 290,
        h: 403
      },
      {
        src: "/media/work/14th-birthday-bash/03.webp",
        w: 203,
        h: 385
      },
      {
        src: "/media/work/14th-birthday-bash/04.webp",
        w: 414,
        h: 415
      },
      {
        src: "/media/work/14th-birthday-bash/05.webp",
        w: 290,
        h: 493
      },
      {
        src: "/media/work/14th-birthday-bash/06.webp",
        w: 290,
        h: 485
      },
      {
        src: "/media/work/14th-birthday-bash/07.webp",
        w: 290,
        h: 368
      },
      {
        src: "/media/work/14th-birthday-bash/08.webp",
        w: 290,
        h: 435
      },
      {
        src: "/media/work/14th-birthday-bash/09.webp",
        w: 203,
        h: 439
      }
    ]
  },
  {
    slug: "17th-birthday",
    title: "17th Birthday",
    occasion: "Birthdays",
    cover: "/media/work/17th-birthday/cover.webp",
    photos: [
      {
        src: "/media/work/17th-birthday/01.webp",
        w: 566,
        h: 430
      },
      {
        src: "/media/work/17th-birthday/02.webp",
        w: 627,
        h: 470
      },
      {
        src: "/media/work/17th-birthday/03.webp",
        w: 587,
        h: 413
      },
      {
        src: "/media/work/17th-birthday/04.webp",
        w: 568,
        h: 395
      },
      {
        src: "/media/work/17th-birthday/05.webp",
        w: 470,
        h: 352
      }
    ]
  },
  {
    slug: "18th-birthday",
    title: "18th Birthday",
    occasion: "Birthdays",
    cover: "/media/work/18th-birthday/cover.webp",
    photos: [
      {
        src: "/media/work/18th-birthday/01.webp",
        w: 314,
        h: 337
      },
      {
        src: "/media/work/18th-birthday/02.webp",
        w: 672,
        h: 370
      },
      {
        src: "/media/work/18th-birthday/03.webp",
        w: 220,
        h: 393
      },
      {
        src: "/media/work/18th-birthday/04.webp",
        w: 220,
        h: 382
      },
      {
        src: "/media/work/18th-birthday/05.webp",
        w: 627,
        h: 372
      },
      {
        src: "/media/work/18th-birthday/06.webp",
        w: 470,
        h: 312
      },
      {
        src: "/media/work/18th-birthday/07.webp",
        w: 220,
        h: 445
      },
      {
        src: "/media/work/18th-birthday/08.webp",
        w: 522,
        h: 346
      }
    ]
  },
  {
    slug: "30th-birthday",
    title: "30th Birthday",
    occasion: "Birthdays",
    cover: "/media/work/30th-birthday/cover.webp",
    photos: [
      {
        src: "/media/work/30th-birthday/01.webp",
        w: 314,
        h: 375
      },
      {
        src: "/media/work/30th-birthday/02.webp",
        w: 314,
        h: 466
      },
      {
        src: "/media/work/30th-birthday/03.webp",
        w: 314,
        h: 466
      },
      {
        src: "/media/work/30th-birthday/04.webp",
        w: 703,
        h: 396
      },
      {
        src: "/media/work/30th-birthday/05.webp",
        w: 277,
        h: 362
      },
      {
        src: "/media/work/30th-birthday/06.webp",
        w: 277,
        h: 391
      },
      {
        src: "/media/work/30th-birthday/07.webp",
        w: 703,
        h: 396
      },
      {
        src: "/media/work/30th-birthday/08.webp",
        w: 396,
        h: 364
      }
    ]
  },
  {
    slug: "45th-birthday-party",
    title: "45th Birthday Party",
    occasion: "Birthdays",
    cover: "/media/work/45th-birthday-party/cover.webp",
    photos: [
      {
        src: "/media/work/45th-birthday-party/01.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/45th-birthday-party/02.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/45th-birthday-party/03.webp",
        w: 529,
        h: 417
      },
      {
        src: "/media/work/45th-birthday-party/04.webp",
        w: 529,
        h: 404
      },
      {
        src: "/media/work/45th-birthday-party/05.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/45th-birthday-party/06.webp",
        w: 329,
        h: 329
      },
      {
        src: "/media/work/45th-birthday-party/07.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/45th-birthday-party/08.webp",
        w: 529,
        h: 456
      },
      {
        src: "/media/work/45th-birthday-party/09.webp",
        w: 470,
        h: 307
      }
    ]
  },
  {
    slug: "antique-pink-rose-gold",
    title: "Antique Pink &  Rose Gold",
    occasion: "Styled tables",
    cover: "/media/work/antique-pink-rose-gold/cover.webp",
    photos: [
      {
        src: "/media/work/antique-pink-rose-gold/01.webp",
        w: 412,
        h: 493
      },
      {
        src: "/media/work/antique-pink-rose-gold/02.webp",
        w: 490,
        h: 462
      },
      {
        src: "/media/work/antique-pink-rose-gold/03.webp",
        w: 353,
        h: 470
      },
      {
        src: "/media/work/antique-pink-rose-gold/04.webp",
        w: 288,
        h: 384
      },
      {
        src: "/media/work/antique-pink-rose-gold/05.webp",
        w: 371,
        h: 494
      },
      {
        src: "/media/work/antique-pink-rose-gold/06.webp",
        w: 288,
        h: 384
      },
      {
        src: "/media/work/antique-pink-rose-gold/07.webp",
        w: 461,
        h: 465
      }
    ]
  },
  {
    slug: "barnyard-wedding",
    title: "Barnyard Wedding",
    occasion: "Weddings",
    cover: "/media/work/barnyard-wedding/cover.webp",
    photos: [
      {
        src: "/media/work/barnyard-wedding/01.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/barnyard-wedding/02.webp",
        w: 470,
        h: 470
      },
      {
        src: "/media/work/barnyard-wedding/03.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/barnyard-wedding/04.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/barnyard-wedding/05.webp",
        w: 370,
        h: 370
      }
    ]
  },
  {
    slug: "black-glass-chic",
    title: "Black Glass Chic",
    occasion: "Styled tables",
    cover: "/media/work/black-glass-chic/cover.webp",
    photos: [
      {
        src: "/media/work/black-glass-chic/01.webp",
        w: 440,
        h: 440
      },
      {
        src: "/media/work/black-glass-chic/02.webp",
        w: 629,
        h: 414
      },
      {
        src: "/media/work/black-glass-chic/03.webp",
        w: 308,
        h: 363
      },
      {
        src: "/media/work/black-glass-chic/04.webp",
        w: 440,
        h: 468
      },
      {
        src: "/media/work/black-glass-chic/05.webp",
        w: 440,
        h: 393
      },
      {
        src: "/media/work/black-glass-chic/06.webp",
        w: 440,
        h: 440
      },
      {
        src: "/media/work/black-glass-chic/07.webp",
        w: 440,
        h: 321
      },
      {
        src: "/media/work/black-glass-chic/08.webp",
        w: 644,
        h: 433
      }
    ]
  },
  {
    slug: "blue-white-pinstripe-wedding",
    title: "Blue & White Pinstripe Wedding",
    occasion: "Weddings",
    cover: "/media/work/blue-white-pinstripe-wedding/cover.webp",
    photos: [
      {
        src: "/media/work/blue-white-pinstripe-wedding/01.webp",
        w: 381,
        h: 381
      },
      {
        src: "/media/work/blue-white-pinstripe-wedding/02.webp",
        w: 470,
        h: 470
      },
      {
        src: "/media/work/blue-white-pinstripe-wedding/03.webp",
        w: 672,
        h: 457
      }
    ]
  },
  {
    slug: "bridal-pamper-picnic",
    title: "Bridal Pamper Picnic",
    occasion: "Showers & picnics",
    cover: "/media/work/bridal-pamper-picnic/cover.webp",
    photos: [
      {
        src: "/media/work/bridal-pamper-picnic/01.webp",
        w: 447,
        h: 342
      },
      {
        src: "/media/work/bridal-pamper-picnic/02.webp",
        w: 447,
        h: 663
      },
      {
        src: "/media/work/bridal-pamper-picnic/03.webp",
        w: 362,
        h: 462
      },
      {
        src: "/media/work/bridal-pamper-picnic/04.webp",
        w: 220,
        h: 402
      },
      {
        src: "/media/work/bridal-pamper-picnic/05.webp",
        w: 253,
        h: 411
      },
      {
        src: "/media/work/bridal-pamper-picnic/06.webp",
        w: 313,
        h: 489
      },
      {
        src: "/media/work/bridal-pamper-picnic/07.webp",
        w: 253,
        h: 362
      },
      {
        src: "/media/work/bridal-pamper-picnic/08.webp",
        w: 253,
        h: 466
      },
      {
        src: "/media/work/bridal-pamper-picnic/09.webp",
        w: 253,
        h: 466
      },
      {
        src: "/media/work/bridal-pamper-picnic/10.webp",
        w: 253,
        h: 435
      }
    ]
  },
  {
    slug: "classic-elegance",
    title: "Classic Elegance",
    occasion: "Styled tables",
    cover: "/media/work/classic-elegance/cover.webp",
    photos: [
      {
        src: "/media/work/classic-elegance/01.webp",
        w: 362,
        h: 405
      },
      {
        src: "/media/work/classic-elegance/02.webp",
        w: 783,
        h: 440
      },
      {
        src: "/media/work/classic-elegance/03.webp",
        w: 253,
        h: 402
      },
      {
        src: "/media/work/classic-elegance/04.webp",
        w: 736,
        h: 1218
      },
      {
        src: "/media/work/classic-elegance/05.webp",
        w: 783,
        h: 440
      },
      {
        src: "/media/work/classic-elegance/06.webp",
        w: 533,
        h: 342
      },
      {
        src: "/media/work/classic-elegance/07.webp",
        w: 216,
        h: 367
      },
      {
        src: "/media/work/classic-elegance/08.webp",
        w: 251,
        h: 456
      },
      {
        src: "/media/work/classic-elegance/09.webp",
        w: 549,
        h: 412
      },
      {
        src: "/media/work/classic-elegance/10.webp",
        w: 861,
        h: 447
      },
      {
        src: "/media/work/classic-elegance/11.webp",
        w: 784,
        h: 471
      },
      {
        src: "/media/work/classic-elegance/12.webp",
        w: 549,
        h: 377
      }
    ]
  },
  {
    slug: "classic-white-gold-wedding",
    title: "Classic White & Gold Wedding",
    occasion: "Weddings",
    cover: "/media/work/classic-white-gold-wedding/cover.webp",
    photos: [
      {
        src: "/media/work/classic-white-gold-wedding/01.webp",
        w: 540,
        h: 478
      },
      {
        src: "/media/work/classic-white-gold-wedding/02.webp",
        w: 600,
        h: 539
      },
      {
        src: "/media/work/classic-white-gold-wedding/03.webp",
        w: 600,
        h: 483
      },
      {
        src: "/media/work/classic-white-gold-wedding/04.webp",
        w: 594,
        h: 435
      },
      {
        src: "/media/work/classic-white-gold-wedding/05.webp",
        w: 512,
        h: 360
      },
      {
        src: "/media/work/classic-white-gold-wedding/06.webp",
        w: 596,
        h: 547
      },
      {
        src: "/media/work/classic-white-gold-wedding/07.webp",
        w: 600,
        h: 467
      },
      {
        src: "/media/work/classic-white-gold-wedding/08.webp",
        w: 374,
        h: 484
      },
      {
        src: "/media/work/classic-white-gold-wedding/09.webp",
        w: 600,
        h: 387
      },
      {
        src: "/media/work/classic-white-gold-wedding/10.webp",
        w: 600,
        h: 529
      },
      {
        src: "/media/work/classic-white-gold-wedding/11.webp",
        w: 600,
        h: 552
      }
    ]
  },
  {
    slug: "corporate-event",
    title: "Corporate Event",
    occasion: "Corporate & community",
    cover: "/media/work/corporate-event/cover.webp",
    photos: [
      {
        src: "/media/work/corporate-event/01.webp",
        w: 517,
        h: 451
      },
      {
        src: "/media/work/corporate-event/02.webp",
        w: 679,
        h: 314
      },
      {
        src: "/media/work/corporate-event/03.webp",
        w: 784,
        h: 362
      },
      {
        src: "/media/work/corporate-event/04.webp",
        w: 617,
        h: 362
      }
    ]
  },
  {
    slug: "country-western",
    title: "Country & Western",
    occasion: "Themed parties",
    cover: "/media/work/country-western/cover.webp",
    photos: [
      {
        src: "/media/work/country-western/01.webp",
        w: 600,
        h: 480
      },
      {
        src: "/media/work/country-western/02.webp",
        w: 400,
        h: 266
      },
      {
        src: "/media/work/country-western/03.webp",
        w: 400,
        h: 267
      },
      {
        src: "/media/work/country-western/04.webp",
        w: 600,
        h: 400
      },
      {
        src: "/media/work/country-western/05.webp",
        w: 432,
        h: 348
      },
      {
        src: "/media/work/country-western/06.webp",
        w: 378,
        h: 584
      }
    ]
  },
  {
    slug: "cowboy-western",
    title: "Cowboy Western",
    occasion: "Themed parties",
    cover: "/media/work/cowboy-western/cover.webp",
    photos: [
      {
        src: "/media/work/cowboy-western/01.webp",
        w: 353,
        h: 469
      },
      {
        src: "/media/work/cowboy-western/02.webp",
        w: 504,
        h: 414
      },
      {
        src: "/media/work/cowboy-western/03.webp",
        w: 353,
        h: 376
      },
      {
        src: "/media/work/cowboy-western/04.webp",
        w: 441,
        h: 441
      },
      {
        src: "/media/work/cowboy-western/05.webp",
        w: 504,
        h: 434
      },
      {
        src: "/media/work/cowboy-western/06.webp",
        w: 353,
        h: 353
      },
      {
        src: "/media/work/cowboy-western/07.webp",
        w: 503,
        h: 418
      },
      {
        src: "/media/work/cowboy-western/08.webp",
        w: 470,
        h: 353
      }
    ]
  },
  {
    slug: "crystal-fairy-tale",
    title: "Crystal Fairy tale",
    occasion: "Styled tables",
    cover: "/media/work/crystal-fairy-tale/cover.webp",
    photos: [
      {
        src: "/media/work/crystal-fairy-tale/01.webp",
        w: 564,
        h: 385
      },
      {
        src: "/media/work/crystal-fairy-tale/02.webp",
        w: 276,
        h: 409
      },
      {
        src: "/media/work/crystal-fairy-tale/03.webp",
        w: 276,
        h: 460
      },
      {
        src: "/media/work/crystal-fairy-tale/04.webp",
        w: 703,
        h: 331
      },
      {
        src: "/media/work/crystal-fairy-tale/05.webp",
        w: 276,
        h: 369
      },
      {
        src: "/media/work/crystal-fairy-tale/06.webp",
        w: 276,
        h: 377
      },
      {
        src: "/media/work/crystal-fairy-tale/07.webp",
        w: 276,
        h: 424
      },
      {
        src: "/media/work/crystal-fairy-tale/08.webp",
        w: 237,
        h: 326
      }
    ]
  },
  {
    slug: "dark-wooden-table-setup",
    title: "Dark Wooden Table Setup",
    occasion: "Styled tables",
    cover: "/media/work/dark-wooden-table-setup/cover.webp",
    photos: [
      {
        src: "/media/work/dark-wooden-table-setup/01.webp",
        w: 479,
        h: 429
      },
      {
        src: "/media/work/dark-wooden-table-setup/02.webp",
        w: 353,
        h: 353
      },
      {
        src: "/media/work/dark-wooden-table-setup/03.webp",
        w: 479,
        h: 479
      },
      {
        src: "/media/work/dark-wooden-table-setup/04.webp",
        w: 479,
        h: 326
      },
      {
        src: "/media/work/dark-wooden-table-setup/05.webp",
        w: 335,
        h: 335
      },
      {
        src: "/media/work/dark-wooden-table-setup/06.webp",
        w: 335,
        h: 335
      }
    ]
  },
  {
    slug: "delft-navy-burgundy-gold",
    title: "Delft, Navy, Burgundy & Gold",
    occasion: "Styled tables",
    cover: "/media/work/delft-navy-burgundy-gold/cover.webp",
    photos: [
      {
        src: "/media/work/delft-navy-burgundy-gold/01.webp",
        w: 441,
        h: 441
      },
      {
        src: "/media/work/delft-navy-burgundy-gold/02.webp",
        w: 529,
        h: 529
      },
      {
        src: "/media/work/delft-navy-burgundy-gold/03.webp",
        w: 470,
        h: 470
      },
      {
        src: "/media/work/delft-navy-burgundy-gold/04.webp",
        w: 470,
        h: 470
      },
      {
        src: "/media/work/delft-navy-burgundy-gold/05.webp",
        w: 441,
        h: 441
      },
      {
        src: "/media/work/delft-navy-burgundy-gold/06.webp",
        w: 441,
        h: 401
      }
    ]
  },
  {
    slug: "dusty-pink-crystal",
    title: "Dusty Pink & Crystal",
    occasion: "Styled tables",
    cover: "/media/work/dusty-pink-crystal/cover.webp",
    photos: [
      {
        src: "/media/work/dusty-pink-crystal/01.webp",
        w: 470,
        h: 372
      },
      {
        src: "/media/work/dusty-pink-crystal/02.webp",
        w: 687,
        h: 367
      },
      {
        src: "/media/work/dusty-pink-crystal/03.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/dusty-pink-crystal/04.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/dusty-pink-crystal/05.webp",
        w: 549,
        h: 412
      },
      {
        src: "/media/work/dusty-pink-crystal/06.webp",
        w: 529,
        h: 486
      },
      {
        src: "/media/work/dusty-pink-crystal/07.webp",
        w: 529,
        h: 489
      },
      {
        src: "/media/work/dusty-pink-crystal/08.webp",
        w: 529,
        h: 456
      },
      {
        src: "/media/work/dusty-pink-crystal/09.webp",
        w: 370,
        h: 370
      }
    ]
  },
  {
    slug: "formal-corporate-awards-ceremony",
    title: "Formal Corporate Awards Ceremony",
    occasion: "Corporate & community",
    cover: "/media/work/formal-corporate-awards-ceremony/cover.webp",
    photos: [
      {
        src: "/media/work/formal-corporate-awards-ceremony/01.webp",
        w: 699,
        h: 408
      },
      {
        src: "/media/work/formal-corporate-awards-ceremony/02.webp",
        w: 800,
        h: 445
      },
      {
        src: "/media/work/formal-corporate-awards-ceremony/03.webp",
        w: 742,
        h: 423
      },
      {
        src: "/media/work/formal-corporate-awards-ceremony/04.webp",
        w: 519,
        h: 346
      }
    ]
  },
  {
    slug: "french-provincial-flair-picnic",
    title: "French Provincial Flair Picnic",
    occasion: "Showers & picnics",
    cover: "/media/work/french-provincial-flair-picnic/cover.webp",
    photos: [
      {
        src: "/media/work/french-provincial-flair-picnic/01.webp",
        w: 470,
        h: 360
      },
      {
        src: "/media/work/french-provincial-flair-picnic/02.webp",
        w: 756,
        h: 372
      },
      {
        src: "/media/work/french-provincial-flair-picnic/03.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/french-provincial-flair-picnic/04.webp",
        w: 529,
        h: 444
      },
      {
        src: "/media/work/french-provincial-flair-picnic/05.webp",
        w: 529,
        h: 401
      },
      {
        src: "/media/work/french-provincial-flair-picnic/06.webp",
        w: 517,
        h: 468
      },
      {
        src: "/media/work/french-provincial-flair-picnic/07.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/french-provincial-flair-picnic/08.webp",
        w: 370,
        h: 370
      }
    ]
  },
  {
    slug: "garden-classic-splendour",
    title: "Garden Classic Splendour",
    occasion: "Styled tables",
    cover: "/media/work/garden-classic-splendour/cover.webp",
    photos: [
      {
        src: "/media/work/garden-classic-splendour/01.webp",
        w: 439,
        h: 422
      },
      {
        src: "/media/work/garden-classic-splendour/02.webp",
        w: 804,
        h: 387
      },
      {
        src: "/media/work/garden-classic-splendour/03.webp",
        w: 498,
        h: 314
      },
      {
        src: "/media/work/garden-classic-splendour/04.webp",
        w: 496,
        h: 308
      },
      {
        src: "/media/work/garden-classic-splendour/05.webp",
        w: 1254,
        h: 1286
      },
      {
        src: "/media/work/garden-classic-splendour/06.webp",
        w: 439,
        h: 549
      }
    ]
  },
  {
    slug: "gatsby-party",
    title: "Gatsby Party",
    occasion: "Themed parties",
    cover: "/media/work/gatsby-party/cover.webp",
    photos: [
      {
        src: "/media/work/gatsby-party/01.webp",
        w: 314,
        h: 440
      },
      {
        src: "/media/work/gatsby-party/02.webp",
        w: 678,
        h: 452
      },
      {
        src: "/media/work/gatsby-party/03.webp",
        w: 324,
        h: 482
      },
      {
        src: "/media/work/gatsby-party/04.webp",
        w: 308,
        h: 548
      },
      {
        src: "/media/work/gatsby-party/05.webp",
        w: 438,
        h: 491
      },
      {
        src: "/media/work/gatsby-party/06.webp",
        w: 899,
        h: 474
      },
      {
        src: "/media/work/gatsby-party/07.webp",
        w: 353,
        h: 479
      }
    ]
  },
  {
    slug: "gender-reveal-picnic",
    title: "Gender Reveal Picnic",
    occasion: "Showers & picnics",
    cover: "/media/work/gender-reveal-picnic/cover.webp",
    photos: [
      {
        src: "/media/work/gender-reveal-picnic/01.webp",
        w: 362,
        h: 362
      },
      {
        src: "/media/work/gender-reveal-picnic/02.webp",
        w: 517,
        h: 414
      },
      {
        src: "/media/work/gender-reveal-picnic/03.webp",
        w: 362,
        h: 362
      },
      {
        src: "/media/work/gender-reveal-picnic/04.webp",
        w: 362,
        h: 362
      }
    ]
  },
  {
    slug: "glass-gold-sensation",
    title: "Glass & Gold Sensation",
    occasion: "Styled tables",
    cover: "/media/work/glass-gold-sensation/cover.webp",
    photos: [
      {
        src: "/media/work/glass-gold-sensation/01.webp",
        w: 425,
        h: 425
      },
      {
        src: "/media/work/glass-gold-sensation/02.webp",
        w: 607,
        h: 349
      },
      {
        src: "/media/work/glass-gold-sensation/03.webp",
        w: 425,
        h: 380
      },
      {
        src: "/media/work/glass-gold-sensation/04.webp",
        w: 607,
        h: 415
      },
      {
        src: "/media/work/glass-gold-sensation/05.webp",
        w: 425,
        h: 425
      },
      {
        src: "/media/work/glass-gold-sensation/06.webp",
        w: 425,
        h: 425
      }
    ]
  },
  {
    slug: "hope-ministries",
    title: "Hope Ministries",
    occasion: "Corporate & community",
    cover: "/media/work/hope-ministries/cover.webp",
    photos: [
      {
        src: "/media/work/hope-ministries/01.webp",
        w: 370,
        h: 660
      },
      {
        src: "/media/work/hope-ministries/02.webp",
        w: 370,
        h: 532
      },
      {
        src: "/media/work/hope-ministries/03.webp",
        w: 370,
        h: 420
      },
      {
        src: "/media/work/hope-ministries/04.webp",
        w: 560,
        h: 362
      },
      {
        src: "/media/work/hope-ministries/05.webp",
        w: 370,
        h: 584
      },
      {
        src: "/media/work/hope-ministries/06.webp",
        w: 360,
        h: 552
      },
      {
        src: "/media/work/hope-ministries/07.webp",
        w: 370,
        h: 490
      },
      {
        src: "/media/work/hope-ministries/08.webp",
        w: 370,
        h: 552
      },
      {
        src: "/media/work/hope-ministries/09.webp",
        w: 611,
        h: 357
      }
    ]
  },
  {
    slug: "memoire-white-classic-setting",
    title: "Memoire White Classic Setting",
    occasion: "Styled tables",
    cover: "/media/work/memoire-white-classic-setting/cover.webp",
    photos: [
      {
        src: "/media/work/memoire-white-classic-setting/01.webp",
        w: 595,
        h: 397
      },
      {
        src: "/media/work/memoire-white-classic-setting/02.webp",
        w: 595,
        h: 397
      },
      {
        src: "/media/work/memoire-white-classic-setting/03.webp",
        w: 595,
        h: 397
      },
      {
        src: "/media/work/memoire-white-classic-setting/04.webp",
        w: 595,
        h: 330
      },
      {
        src: "/media/work/memoire-white-classic-setting/05.webp",
        w: 595,
        h: 430
      },
      {
        src: "/media/work/memoire-white-classic-setting/06.webp",
        w: 595,
        h: 403
      },
      {
        src: "/media/work/memoire-white-classic-setting/07.webp",
        w: 595,
        h: 397
      },
      {
        src: "/media/work/memoire-white-classic-setting/08.webp",
        w: 595,
        h: 443
      },
      {
        src: "/media/work/memoire-white-classic-setting/09.webp",
        w: 595,
        h: 397
      },
      {
        src: "/media/work/memoire-white-classic-setting/10.webp",
        w: 850,
        h: 396
      }
    ]
  },
  {
    slug: "moroccan-theme",
    title: "Moroccan Theme",
    occasion: "Themed parties",
    cover: "/media/work/moroccan-theme/cover.webp",
    photos: [
      {
        src: "/media/work/moroccan-theme/01.webp",
        w: 377,
        h: 470
      },
      {
        src: "/media/work/moroccan-theme/02.webp",
        w: 363,
        h: 363
      },
      {
        src: "/media/work/moroccan-theme/03.webp",
        w: 470,
        h: 470
      }
    ]
  },
  {
    slug: "navy-blue-burgundy-white-wedding",
    title: "Navy Blue, Burgundy & White Wedding",
    occasion: "Weddings",
    cover: "/media/work/navy-blue-burgundy-white-wedding/cover.webp",
    photos: [
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/01.webp",
        w: 640,
        h: 554
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/02.webp",
        w: 253,
        h: 428
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/03.webp",
        w: 739,
        h: 1060
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/04.webp",
        w: 640,
        h: 455
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/05.webp",
        w: 362,
        h: 447
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/06.webp",
        w: 253,
        h: 482
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/07.webp",
        w: 362,
        h: 477
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/08.webp",
        w: 362,
        h: 447
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/09.webp",
        w: 253,
        h: 536
      },
      {
        src: "/media/work/navy-blue-burgundy-white-wedding/10.webp",
        w: 253,
        h: 493
      }
    ]
  },
  {
    slug: "opulent-splendor",
    title: "Opulent Splendour",
    occasion: "Styled tables",
    cover: "/media/work/opulent-splendor/cover.webp",
    photos: [
      {
        src: "/media/work/opulent-splendor/01.webp",
        w: 290,
        h: 422
      },
      {
        src: "/media/work/opulent-splendor/02.webp",
        w: 362,
        h: 525
      },
      {
        src: "/media/work/opulent-splendor/03.webp",
        w: 253,
        h: 405
      },
      {
        src: "/media/work/opulent-splendor/04.webp",
        w: 784,
        h: 362
      },
      {
        src: "/media/work/opulent-splendor/05.webp",
        w: 831,
        h: 479
      },
      {
        src: "/media/work/opulent-splendor/06.webp",
        w: 253,
        h: 549
      },
      {
        src: "/media/work/opulent-splendor/07.webp",
        w: 203,
        h: 360
      },
      {
        src: "/media/work/opulent-splendor/08.webp",
        w: 470,
        h: 363
      },
      {
        src: "/media/work/opulent-splendor/09.webp",
        w: 517,
        h: 524
      },
      {
        src: "/media/work/opulent-splendor/10.webp",
        w: 470,
        h: 367
      },
      {
        src: "/media/work/opulent-splendor/11.webp",
        w: 627,
        h: 428
      },
      {
        src: "/media/work/opulent-splendor/12.webp",
        w: 1120,
        h: 517
      }
    ]
  },
  {
    slug: "pink-fantasy",
    title: "Pink Fantasy",
    occasion: "Styled tables",
    cover: "/media/work/pink-fantasy/cover.webp",
    photos: [
      {
        src: "/media/work/pink-fantasy/01.webp",
        w: 332,
        h: 420
      },
      {
        src: "/media/work/pink-fantasy/02.webp",
        w: 529,
        h: 417
      },
      {
        src: "/media/work/pink-fantasy/03.webp",
        w: 527,
        h: 490
      },
      {
        src: "/media/work/pink-fantasy/04.webp",
        w: 566,
        h: 379
      },
      {
        src: "/media/work/pink-fantasy/05.webp",
        w: 517,
        h: 483
      },
      {
        src: "/media/work/pink-fantasy/06.webp",
        w: 756,
        h: 436
      },
      {
        src: "/media/work/pink-fantasy/07.webp",
        w: 789,
        h: 429
      }
    ]
  },
  {
    slug: "pink-kitchen-tea",
    title: "Pink Kitchen Tea",
    occasion: "Showers & picnics",
    cover: "/media/work/pink-kitchen-tea/cover.webp",
    photos: [
      {
        src: "/media/work/pink-kitchen-tea/01.webp",
        w: 640,
        h: 472
      },
      {
        src: "/media/work/pink-kitchen-tea/02.webp",
        w: 803,
        h: 367
      },
      {
        src: "/media/work/pink-kitchen-tea/03.webp",
        w: 504,
        h: 456
      },
      {
        src: "/media/work/pink-kitchen-tea/04.webp",
        w: 852,
        h: 408
      }
    ]
  },
  {
    slug: "royal-elegant",
    title: "Royal Elegant",
    occasion: "Styled tables",
    cover: "/media/work/royal-elegant/cover.webp",
    photos: [
      {
        src: "/media/work/royal-elegant/01.webp",
        w: 498,
        h: 498
      },
      {
        src: "/media/work/royal-elegant/02.webp",
        w: 343,
        h: 315
      }
    ]
  },
  {
    slug: "smithfield-wedding",
    title: "Smithfield Wedding",
    occasion: "Weddings",
    cover: "/media/work/smithfield-wedding/cover.webp",
    photos: [
      {
        src: "/media/work/smithfield-wedding/01.webp",
        w: 756,
        h: 424
      },
      {
        src: "/media/work/smithfield-wedding/02.webp",
        w: 672,
        h: 564
      },
      {
        src: "/media/work/smithfield-wedding/03.webp",
        w: 588,
        h: 398
      },
      {
        src: "/media/work/smithfield-wedding/04.webp",
        w: 529,
        h: 409
      },
      {
        src: "/media/work/smithfield-wedding/05.webp",
        w: 288,
        h: 372
      },
      {
        src: "/media/work/smithfield-wedding/06.webp",
        w: 412,
        h: 497
      },
      {
        src: "/media/work/smithfield-wedding/07.webp",
        w: 529,
        h: 463
      },
      {
        src: "/media/work/smithfield-wedding/08.webp",
        w: 529,
        h: 414
      },
      {
        src: "/media/work/smithfield-wedding/09.webp",
        w: 370,
        h: 370
      },
      {
        src: "/media/work/smithfield-wedding/10.webp",
        w: 425,
        h: 566
      },
      {
        src: "/media/work/smithfield-wedding/11.webp",
        w: 504,
        h: 367
      }
    ]
  },
  {
    slug: "vintage-nude-pompas",
    title: "Vintage Nude Pompas",
    occasion: "Styled tables",
    cover: "/media/work/vintage-nude-pompas/cover.webp",
    photos: [
      {
        src: "/media/work/vintage-nude-pompas/01.webp",
        w: 362,
        h: 362
      },
      {
        src: "/media/work/vintage-nude-pompas/02.webp",
        w: 362,
        h: 362
      },
      {
        src: "/media/work/vintage-nude-pompas/03.webp",
        w: 253,
        h: 501
      },
      {
        src: "/media/work/vintage-nude-pompas/04.webp",
        w: 362,
        h: 362
      },
      {
        src: "/media/work/vintage-nude-pompas/05.webp",
        w: 362,
        h: 362
      }
    ]
  },
  {
    slug: "vintage-white-gold-wedding",
    title: "Vintage White Gold Wedding",
    occasion: "Weddings",
    cover: "/media/work/vintage-white-gold-wedding/cover.webp",
    photos: [
      {
        src: "/media/work/vintage-white-gold-wedding/01.webp",
        w: 378,
        h: 378
      },
      {
        src: "/media/work/vintage-white-gold-wedding/02.webp",
        w: 470,
        h: 470
      }
    ]
  },
  {
    slug: "warm-welcoming-atmosphere-wedding",
    title: "Warm, Welcoming Atmosphere Wedding",
    occasion: "Weddings",
    cover: "/media/work/warm-welcoming-atmosphere-wedding/cover.webp",
    photos: [
      {
        src: "/media/work/warm-welcoming-atmosphere-wedding/02.webp",
        w: 720,
        h: 245
      },
      {
        src: "/media/work/warm-welcoming-atmosphere-wedding/03.webp",
        w: 448,
        h: 539
      },
      {
        src: "/media/work/warm-welcoming-atmosphere-wedding/04.webp",
        w: 479,
        h: 479
      },
      {
        src: "/media/work/warm-welcoming-atmosphere-wedding/05.webp",
        w: 504,
        h: 504
      },
      {
        src: "/media/work/warm-welcoming-atmosphere-wedding/06.webp",
        w: 504,
        h: 504
      },
      {
        src: "/media/work/warm-welcoming-atmosphere-wedding/07.webp",
        w: 320,
        h: 245
      }
    ]
  },
  {
    slug: "white-gold-crystal-feast-wedding",
    title: "White & Gold Crystal Feast Wedding",
    occasion: "Weddings",
    cover: "/media/work/white-gold-crystal-feast-wedding/cover.webp",
    photos: [
      {
        src: "/media/work/white-gold-crystal-feast-wedding/01.webp",
        w: 412,
        h: 549
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/02.webp",
        w: 353,
        h: 422
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/03.webp",
        w: 412,
        h: 398
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/04.webp",
        w: 412,
        h: 549
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/05.webp",
        w: 288,
        h: 384
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/06.webp",
        w: 425,
        h: 536
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/07.webp",
        w: 425,
        h: 515
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/08.webp",
        w: 298,
        h: 396
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/09.webp",
        w: 809,
        h: 402
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/10.webp",
        w: 425,
        h: 449
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/11.webp",
        w: 425,
        h: 456
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/12.webp",
        w: 425,
        h: 523
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/13.webp",
        w: 566,
        h: 351
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/14.webp",
        w: 425,
        h: 566
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/15.webp",
        w: 425,
        h: 508
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/16.webp",
        w: 425,
        h: 566
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/17.webp",
        w: 425,
        h: 436
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/18.webp",
        w: 412,
        h: 549
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/19.webp",
        w: 412,
        h: 549
      },
      {
        src: "/media/work/white-gold-crystal-feast-wedding/20.webp",
        w: 412,
        h: 524
      }
    ]
  }
];

export const cakes: Photo[] = [{src:"/media/cakes/01.webp",w:300,h:300},{src:"/media/cakes/02.webp",w:300,h:300},{src:"/media/cakes/03.webp",w:300,h:300},{src:"/media/cakes/04.webp",w:300,h:300},{src:"/media/cakes/05.webp",w:300,h:300},{src:"/media/cakes/06.webp",w:300,h:300},{src:"/media/cakes/07.webp",w:300,h:300},{src:"/media/cakes/08.webp",w:300,h:300},{src:"/media/cakes/09.webp",w:300,h:300},{src:"/media/cakes/10.webp",w:300,h:300},{src:"/media/cakes/11.webp",w:300,h:300},{src:"/media/cakes/12.webp",w:300,h:300},{src:"/media/cakes/13.webp",w:300,h:300},{src:"/media/cakes/14.webp",w:300,h:300},{src:"/media/cakes/15.webp",w:538,h:538},{src:"/media/cakes/16.webp",w:600,h:600},{src:"/media/cakes/17.webp",w:554,h:554},{src:"/media/cakes/18.webp",w:554,h:554},{src:"/media/cakes/19.webp",w:600,h:600},{src:"/media/cakes/20.webp",w:554,h:554},{src:"/media/cakes/21.webp",w:600,h:600},{src:"/media/cakes/22.webp",w:600,h:600},{src:"/media/cakes/23.webp",w:600,h:600},{src:"/media/cakes/24.webp",w:600,h:600},{src:"/media/cakes/25.webp",w:600,h:600},{src:"/media/cakes/26.webp",w:600,h:600},{src:"/media/cakes/27.webp",w:300,h:300},{src:"/media/cakes/28.webp",w:600,h:600}];
