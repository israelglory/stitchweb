export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  screenshotDimensions: string;
  screenshotLabel: string;
  screenshotSrc?: string;
}

export interface PrivacyPoint {
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SupportTopic {
  title: string;
  solution: string;
}

export const siteConfig = {
  name: 'Stitch',
  fullName: 'Stitch: AI Video Editor',
  tagline: 'Your clips in. A finished edit out.',
  url: 'https://stitch.gloryolaifa.xyz',
  appStoreUrl: 'https://apps.apple.com/us/app/stitch-free-video-editor/id6818655991',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=xyz.olaifaglory.stitch',
  appId: '6818655991',
  pricingLine: 'Free on iOS & Android',
  supportEmail: 'gloryolaifa@gmail.com',
  developerName: 'Glory Olaifa',
  developerLocation: 'Nigeria',
  copyrightYear: '2026',
  minIosVersion: 'iOS 16.0 / Android 8.0',
  captionsModelHost: 'huggingface.co',
  soundLibraryHost: 'archive.org',

  hero: {
    headline: 'Your clips in. A finished edit out.',
    subhead: 'Stitch is an AI video editor. Pick your clips, and the AI cuts them to the beat, adds music, titles, and captions, and hands you a video ready to post. Then make it yours with a full editor.',
    pricing: 'Free on iOS & Android',
    screenshotDimensions: '1170 × 2532 px',
    screenshotLabel: 'Stitch AI Edit & Editor',
    screenshotSrc: '/screenshots/hero-editor.png'
  },

  features: [
    {
      id: 'ai-edit',
      title: 'An edit in minutes, not hours.',
      description: 'Choose up to 30 clips and a template. The AI watches your footage, keeps the best moments, cuts to the music, places titles where faces are not, and adds captions, transitions, and effects. Not quite right? Tell it, by typing or speaking: "faster", "less text", "start with the beach shot". Every version is kept, so you can compare and go back.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'AI Edit: template, clips, and the finished edit'
    },
    {
      id: 'match',
      title: 'Love how a video was edited? Match it.',
      description: 'Pick any video from your phone. Stitch studies its cuts, pacing, camera moves, colour, and text style, and edits your clips the same way. Save the result as My Style and use it again with one tap.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'Match a video and My Style'
    },
    {
      id: 'captions',
      title: 'Captions that keep people watching.',
      description: 'Accurate captions in 40 languages, made on your phone. Key word captions build up word by word with a bold colour and emoji on the words that matter. Fix any word in a tap, or translate every caption with AI.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'Key Word Captions',
      screenshotSrc: '/screenshots/captions.png'
    },
    {
      id: 'talking',
      title: 'Made for talking videos.',
      description: 'Cut pauses and "ums" from a talking clip in one tap. Clean up voices recorded on a phone, lower the music whenever someone speaks, keep the speaker in frame as you change shape, and put titles behind the person, like a pro edit.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'Cut Pauses, Clean Voice & Text Behind Person'
    },
    {
      id: 'effects',
      title: 'Effects, transitions, and green screen.',
      description: '24 effects from VHS and glitch to glow and neon, 50 transitions, and colour looks for every clip. Remove a green screen, or the whole background, from an overlay. Blend layers, mask them into shapes, and build split screens and grids.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'Effects, Green Screen & Overlays'
    },
    {
      id: 'motion',
      title: 'Speed, motion, and beats.',
      description: 'Speed ramps, smooth slow motion, and reverse. Stabilize a shaky handheld clip. Stitch marks the beats in your music and cuts your clips to them. Keyframes for anything that moves.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'Speed Ramps, Stabilize & Beats'
    },
    {
      id: 'text-sound',
      title: 'Titles, stickers, and sound.',
      description: 'Title presets that look designed in one tap, dozens of fonts, GIF and emoji stickers, and title cards. Read any text aloud in your phone\'s own voices, change a voice to deep, robot, or chipmunk, and add music and sound effects from a free library.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'Title Presets, Stickers & Voice Changer'
    },
    {
      id: 'export',
      title: 'One edit, every platform.',
      description: 'Export up to 4K at 24, 30, or 60 fps, with even loudness the way platforms play it. Make 9:16, 16:9, 1:1, and 4:5 versions in one go, with your brand colours and logo end card, and a cover image the AI picks for you.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'Export Every Shape',
      screenshotSrc: '/screenshots/export.png'
    },
    {
      id: 'projects',
      title: 'Your projects, on your phone.',
      description: 'Every project lives on your device, with no account and no cloud to wait for. Save a copy as one file to back it up or carry it to another phone.',
      screenshotDimensions: '1170 × 2532 px',
      screenshotLabel: 'Projects',
      screenshotSrc: '/screenshots/projects-dashboard.png'
    }
  ] as FeatureItem[],

  privacySection: {
    heading: 'Powered by AI. Your videos stay yours.',
    intro: 'Most editors upload your footage. Stitch edits on your phone, and the AI only needs a few stills to plan your edit.',
    points: [
      {
        title: 'No account.',
        detail: 'Open the app and start editing.'
      },
      {
        title: 'Your videos stay on your phone.',
        detail: 'Editing, effects, captions, and export all happen on your device. Your video files are never uploaded.'
      },
      {
        title: 'The AI sees stills, not videos.',
        detail: 'For an AI edit, Stitch sends small still frames and the words spoken, only after you agree. Frames are deleted after 24 hours.'
      },
      {
        title: 'Free, with ads.',
        detail: 'Ads from Google keep Stitch free. Where the law requires it, you choose how your data is used for ads first.'
      }
    ] as PrivacyPoint[]
  },

  faq: [
    {
      question: 'What does the AI do?',
      answer: 'It makes the first edit for you. Pick your clips and a template, or a video to match, and the AI chooses the best moments, sets the order and timing, cuts to the music, and adds titles, captions, transitions, and effects. You can ask for changes in your own words, and change anything by hand in the editor.'
    },
    {
      question: 'Do you see my videos?',
      answer: 'No. Your video files never leave your phone. When you make an AI edit, Stitch sends small still frames and the words spoken in your clips to our server and an AI service, to plan the edit. The frames are deleted after 24 hours and the edit details after 30 days.'
    },
    {
      question: 'Do I need an internet connection?',
      answer: 'Editing, effects, captions, and export work offline. You need a connection for AI edits, AI caption translation, the online sound library, and to download the caption model once.'
    },
    {
      question: 'Which languages do captions support?',
      answer: '40 languages, including English, French, Spanish, Portuguese, Arabic, Hindi, Chinese, Japanese, Yoruba, Hausa, and Swahili, or let Stitch detect the language for you.'
    },
    {
      question: 'Where are my projects stored?',
      answer: 'On your phone, inside the app. Use Save a copy to keep a project as one file you can back up or open on another phone. Deleting the app deletes the projects you have not saved a copy of.'
    },
    {
      question: 'Which devices are supported?',
      answer: 'iPhones and iPads with iOS 16.0 or later, and Android phones with Android 8.0 or later. 4K export depends on your device.'
    },
    {
      question: 'Is it free?',
      answer: 'Yes. Stitch is free to download and use on iOS and Android, and shows ads.'
    }
  ] as FaqItem[],

  finalCta: {
    headline: 'Your next video is one tap away.'
  },

  supportTopics: [
    {
      title: 'An AI edit failed or is taking a while',
      solution: 'AI edits need an internet connection. Most finish in a few minutes, and you can leave the screen while one runs: the projects screen shows when it is ready. If it stops, the projects screen says so: tap Retry. A video to match must be between 3 seconds and 10 minutes long, and an edit can use up to 30 clips.'
    },
    {
      title: 'The caption model will not download',
      solution: 'The caption model is a one-time 574 MB download. Make sure you are online and have at least 1 GB free. On mobile data, Stitch asks before it starts. If the download stops, tap Download again and it carries on where it left off.'
    },
    {
      title: 'Export failed or stopped',
      solution: 'Free up storage on your device: exporting needs room for the finished video and a working copy. If it still fails, export at 1080p instead of 4K.'
    },
    {
      title: 'Stitch cannot see my videos',
      solution: 'On iPhone, open Settings > Privacy & Security > Photos > Stitch and choose Full Access, or add the videos you want. On Android, open Settings > Apps > Stitch > Permissions > Photos and videos and allow access.'
    },
    {
      title: 'A project says media is missing',
      solution: 'A clip was moved or deleted from your phone. Tap the missing clip and choose Relink to point Stitch to the file. If the file is gone, restore it to your library first.'
    },
    {
      title: 'Moving projects to a new phone',
      solution: 'On the projects screen, choose Save a copy on a project. It becomes one file with its videos, which you can keep in Files or a drive, or send to your new phone. There, tap Open a copy.'
    },
    {
      title: 'Changing how ads use my data',
      solution: 'Open Settings > Ad privacy choices in Stitch. On iPhone you can also turn tracking off in Settings > Privacy & Security > Tracking.'
    },
    {
      title: 'Deleting all app data',
      solution: 'Your projects and media are stored only on your device, so uninstalling Stitch removes them. To have the data from AI edits, analytics, or crash reports deleted sooner, email us.'
    }
  ] as SupportTopic[]
};
