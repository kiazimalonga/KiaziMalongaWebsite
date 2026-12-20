export interface ArticleItem {
  type: 'article';
  url: string;
  title: string;
  publication: string;
}

export interface YouTubeItem {
  type: 'youtube';
  url: string;
  title: string;
}

export type PressItem = ArticleItem | YouTubeItem;

export interface MasonrySlot {
  item: PressItem;
  /** Flex weight on md+ vertical column */
  desktopFlexClass: string;
  /** Card size on mobile single-row horizontal scroller */
  mobileSizeClass: string;
}

export interface MasonryColumn {
  id: string;
  desktopWidthClass: string;
  slots: MasonrySlot[];
}

export const MASONRY_COLUMNS: MasonryColumn[] = [
  {
    id: 'col-1',
    desktopWidthClass: 'md:w-[370px] lg:w-[410px]',
    slots: [
      {
        item: {
          type: 'article',
          url: 'https://coolhappygeniusheroes.com/2026/12/11/on-kongo-lema-kiazi-malonga-and-hyacinte-massamba-turn-a-lifelong-musical-connection-into-a-celebration-of-culture/',
          title: 'On Kongo Lema, Kiazi Malonga and Hyacinte Massamba Turn a Lifelong Musical Connection Into a Celebration of Culture',
          publication: 'Cool Happy Genius Heroes'
        },
        desktopFlexClass: 'md:flex-[1.35]',
        mobileSizeClass: 'w-[78vw] max-w-[310px] h-[220px]'
      },
      {
        item: {
          type: 'article',
          url: 'https://ethnocloud.com/Amy_Simpson/?blog=3094',
          title: "Kiazi Malonga and Hyacinte Massamba Releases Album Kongo Lema Today via Redtone Records",
          publication: 'EthnoCloud'
        },
        desktopFlexClass: 'md:flex-1',
        mobileSizeClass: 'w-[74vw] max-w-[290px] h-[196px]'
      }
    ]
  },
  {
    id: 'col-2',
    desktopWidthClass: 'md:w-[340px] lg:w-[380px]',
    slots: [
      {
        item: {
          type: 'article',
          url: 'https://www.indiemusicdiscovery.com/kiazi-malonga-and-hyacinte-massamba-explore-the-power-of-cultural-preservation-on-kongo-lema/',
          title: 'Kiazi Malonga and Hyacinte Massamba Explore the Power of Cultural Preservation on Kongo Lema',
          publication: 'Indie Music Discovery'
        },
        desktopFlexClass: 'md:flex-1',
        mobileSizeClass: 'w-[78vw] max-w-[310px] h-[212px]'
      },
      {
        item: {
          type: 'youtube',
          url: 'https://www.youtube.com/watch?v=riT8aFb_Vas',
          title: 'Kiazi Malonga Press Video 1'
        },
        desktopFlexClass: 'md:flex-[1.35]',
        mobileSizeClass: 'w-[82vw] max-w-[340px] aspect-video'
      }
    ]
  },
  {
    id: 'col-3',
    desktopWidthClass: 'md:w-[360px] lg:w-[400px]',
    slots: [
      {
        item: {
          type: 'youtube',
          url: 'https://www.youtube.com/watch?v=OCf4RRn2GjA',
          title: 'Kiazi Malonga Press Video 2'
        },
        desktopFlexClass: 'md:flex-[1.35]',
        mobileSizeClass: 'w-[82vw] max-w-[340px] aspect-video'
      },
      {
        item: {
          type: 'article',
          url: 'https://earmilk.com/2026/10/23/kiazi-malonga-on-kongo-lema-preserving-congolese-musical-traditions-and-honoring-the-past-interview/',
          title: 'Kiazi Malonga on Kongo Lema, Preserving Congolese Musical Traditions, and Honoring the Past [Interview]',
          publication: 'EARMILK'
        },
        desktopFlexClass: 'md:flex-1',
        mobileSizeClass: 'w-[76vw] max-w-[300px] h-[210px]'
      }
    ]
  },
  {
    id: 'col-4',
    desktopWidthClass: 'md:w-[310px] lg:w-[350px]',
    slots: [
      {
        item: {
          type: 'article',
          url: 'https://rockandrollglobe.com/african/congolese-percussionists-kiazi-malonga-and-hyacinte-massamba-share-mwana-wa-banimba/',
          title: 'Congolese Percussionists Kiazi Malonga and Hyacinte Massamba Share \‘Mwana Wa Banimba\’',
          publication: 'Rock and Roll Globe'
        },
        desktopFlexClass: 'md:flex-1',
        mobileSizeClass: 'w-[78vw] max-w-[310px] h-[214px]'
      },
      {
        item: {
          type: 'article',
          url: 'https://www.kqed.org/arts/13971034/kiazi-malonga-fatherhood-oakland',
          title: 'Drumming Up Something For the Fathers',
          publication: 'KQED'
        },
        desktopFlexClass: 'md:flex-[1.3]',
        mobileSizeClass: 'w-[74vw] max-w-[290px] h-[196px]'
      }
    ]
  },
  {
    id: 'col-5',
    desktopWidthClass: 'md:w-[360px] lg:w-[400px]',
    slots: [
      {
        item: {
          type: 'youtube',
          url: 'https://www.youtube.com/watch?v=2CL-nMWcZS4',
          title: 'Kiazi Malonga Press Video 3'
        },
        desktopFlexClass: 'md:flex-[1.35]',
        mobileSizeClass: 'w-[82vw] max-w-[340px] aspect-video'
      },
      {
        item: {
          type: 'article',
          url: 'https://www.kqed.org/news/11978844/kiazi-malonga-pelisa-kongo',
          title: 'Kiazi Malonga Pelisa Kongo',
          publication: 'KQED'
        },
        desktopFlexClass: 'md:flex-1',
        mobileSizeClass: 'w-[76vw] max-w-[300px] h-[196px]'
      }
    ]
  },
  {
    id: 'col-6',
    desktopWidthClass: 'md:w-[320px] lg:w-[360px]',
    slots: [
      {
        item: {
          type: 'article',
          url: 'https://www.sfweekly.com/music/kiazi-malonga-keeps-tradition-alive/article_62c46670-2bde-5057-89e3-3953fbcf441f.html',
          title: 'Kiazi Malonga Keeps Tradition Alive',
          publication: 'SF Weekly'
        },
        desktopFlexClass: 'md:flex-[1.28]',
        mobileSizeClass: 'w-[78vw] max-w-[310px] h-[210px]'
      },
      {
        item: {
          type: 'article',
          url: 'https://www.sfchronicle.com/entertainment/music/article/redtone-records-palo-alto-18666010.php',
          title: 'Based in tradition and backed by science, Redtone Records supports \‘the well-being of Black folk\’',
          publication: 'SF Chronicle'
        },
        desktopFlexClass: 'md:flex-1',
        mobileSizeClass: 'w-[74vw] max-w-[290px] h-[194px]'
      }
    ]
  },
  {
    id: 'col-7',
    desktopWidthClass: 'md:w-[360px] lg:w-[400px]',
    slots: [
      {
        item: {
          type: 'article',
          url: 'https://www.thehypemagazine.com/2021/02/27/kiazi-malonga-captures-the-unique-sounds-of-the-congo-with-debut-album/',
          title: 'Kiazi Malonga Captures the Unique Sounds of the Congo with Debut Album',
          publication: 'The Hype Magazine'
        },
        desktopFlexClass: 'md:flex-1',
        mobileSizeClass: 'w-[78vw] max-w-[305px] h-[206px]'
      },
      {
        item: {
          type: 'youtube',
          url: 'https://www.youtube.com/watch?v=hHTInVl5H1s',
          title: 'Kiazi Malonga Press Video 4'
        },
        desktopFlexClass: 'md:flex-[1.35]',
        mobileSizeClass: 'w-[82vw] max-w-[340px] aspect-video'
      }
    ]
  },
  {
    id: 'col-8',
    desktopWidthClass: 'md:w-[290px] lg:w-[320px]',
    slots: [
      {
        item: {
          type: 'article',
          url: 'https://eastbayexpress.com/kiazi-malonga-shares-music-of-the-congo/',
          title: 'Kiazi Malonga Shares Music of the Congo',
          publication: 'East Bay Express'
        },
        desktopFlexClass: 'md:flex-1',
        mobileSizeClass: 'w-[78vw] max-w-[310px] h-[220px]'
      }
    ]
  }
];
