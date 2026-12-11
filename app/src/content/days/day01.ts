import type { Day } from '../types.ts';
import {
  ayahChosen,
  closingGap,
  foundationsStep,
  hadithProposed,
  newWordsStep,
  prayStep,
  sourcesGap,
} from './common.ts';

/**
 * Day 1, in the order Kareem gave on 2026-12-07 (07-decisions §3):
 * prayer times → wudu → attire → where you can pray → Qibla → number of
 * rakaat → the stations → notes about the stations → exemptions → the rest.
 *
 * It opens with the full Salah ("The day opens with the whole prayer, so the
 * learner has seen it", 07 §4). Day 1 is the exception to "a day opens with
 * Foundations": the Ayah, Foundations and Hadith slots sit in "the rest".
 *
 * Step titles are his own headings (pp.8–11). Steps without a heading of his
 * have no title.
 */
export const day01: Day = {
  day: 1,
  steps: [
    // ── The whole prayer first ─────────────────────────────────────────
    {
      id: 'full-salah',
      tag: 'salah',
      blocks: [
        {
          id: 'full-salah-hint',
          type: 'text',
          status: 'hint',
          src: 'p.12',
          text: 'The app will show the full Salah in the beginning to show what the finished product is, what to look forward to. It then progresses over a number of days. The learner clicks on from one level to the next.',
        },
        { id: 'full-salah-view', type: 'salah', status: 'kg', mode: 'complete' },
      ],
    },

    // ── Prayer times ───────────────────────────────────────────────────
    {
      id: 'prayer-times',
      tag: 'salah',
      title: 'Prayer times',
      blocks: [
        {
          id: 'prayer-times-five',
          type: 'text',
          status: 'hint',
          src: 'p.8',
          text: '5 Salah. Brief description of each including which is recited out loud and which in person. Essentially out loud when it’s dark. In person when it’s day. Select a better word than in person when indicating سرية. Explain that the loud/silent applies only to the recitation of Fatihah and surah in the first two rakaa. I think this last piece of information is a bit advanced for right now. Move it a bit later. Give me suggestions.',
          note: 'Decided on 2026-12-07: the two words are “aloud” and “quietly”; which prayer is which stays here on Day 1; the first-two-rakaa detail goes to Day 10, with a one-line reminder on Day 9.',
        },
        {
          id: 'prayer-times-app',
          type: 'text',
          status: 'hint',
          src: 'p.8',
          text: 'Use app to find your prayer times.',
        },
        {
          id: 'prayer-times-tool',
          type: 'tool',
          status: 'gap',
          tool: 'prayer-times',
          label: 'Prayer times for your location',
        },
        {
          id: 'prayer-times-iqama',
          type: 'text',
          status: 'published',
          approved: '2026-12-08',
          src: 'p.8',
          text: 'The Azan is the call that announces that the time of a prayer has begun. The Iqama is the second call, made when the prayer is about to start. The time between the two is not fixed. Each Masjid or person decides when to pray. The local Masjid app, if available, shows Iqama times. Our app only shows Azan times.',
          from: 'Explain difference between Azan time and local Iqama time. Each Masjid or person decides when to pray. The local Masjid app, if available, shows Iqama times. Our app only shows Azan times.',
          note: 'Written up from your note; you approved it on 2026-12-08. The first three sentences were drafted for you; the last three are yours, unchanged.',
        },
        {
          id: 'prayer-times-masjid',
          type: 'text',
          status: 'published',
          approved: '2026-12-08',
          src: 'p.8',
          text: 'Find your local Masjid, and pray there in congregation (Jama’a) when you can. It’s easier to learn. You can belong to a community. The reward is 27 degrees more for praying in congregation vs praying alone.',
          from: 'Encourage the New Muslim to find their local Masjid and pray in congregation (Jama’a). It’s easier to learn. You can belong to a community. The reward is 27 degrees more for praying in congregation vs praying alone.',
          note: 'Written up from your note; you approved it on 2026-12-08. The first sentence is your instruction turned towards the learner; the other three are yours, with “27 degrees” as you decided (your plan has “27 times more”).',
        },
      ],
    },

    // ── Wudu ───────────────────────────────────────────────────────────
    {
      id: 'wudu',
      tag: 'salah',
      title: 'Wudu',
      blocks: [
        {
          id: 'wudu-intro',
          type: 'text',
          status: 'kg',
          src: 'p.10',
          text: 'Before you can pray, you have to be in a state of “wudu”. Wudu means washing in the Arabic language. In Islamic context, it means washing certain parts of your body in preparation for Salah. It is 10 steps.',
        },
        {
          id: 'wudu-steps',
          type: 'list',
          status: 'kg',
          ordered: true,
          src: 'p.10',
          items: [
            { text: 'Wash your two hands to the wrists three times.', picture: 'Wudu, step 1' },
            { text: 'Rinse your mouth and spit three times.', picture: 'Wudu, step 2' },
            {
              text: 'Sniff water into your nose and blow it out three times. {{(Give a tip that sniffing water too hard can burn).}}',
              picture: 'Wudu, step 3',
            },
            {
              text: 'Wash your face three times. Go from hairline to chin and from ear to ear. If you have a receding hairline, start from where it used to be.',
              picture: 'Wudu, step 4',
            },
            {
              text: 'Wash your right hand from finger tips through the elbow three times. Make sure the elbow is covered with water.',
              picture: 'Wudu, step 5',
            },
            { text: 'Wash your left hand from finger tips through the elbow three times.', picture: 'Wudu, step 6' },
            { text: 'Wipe over your head back and forth with a wet hand once.', picture: 'Wudu, step 7' },
            { text: 'Wipe both your ears with a wet hand once.', picture: 'Wudu, step 8' },
            {
              text: 'Wash your right foot from toes through the ankle bones three times. Make sure the two ankle bones of each foot are wet.',
              picture: 'Wudu, step 9',
            },
            { text: 'Wash your left foot from toes through the ankle bones three times.', picture: 'Wudu, step 10' },
          ],
        },
        {
          id: 'wudu-tip',
          type: 'text',
          status: 'kg',
          src: 'p.10',
          text: 'Be mindful that forceful sniffing of water in your nose can burn. Take it easy until you get used to it. You will find that sniffing water actually helps clear your nose!',
        },
      ],
    },
    {
      id: 'wudu-state',
      tag: 'salah',
      title: 'Wudu',
      blocks: [
        {
          id: 'wudu-state-text',
          type: 'text',
          status: 'kg',
          src: 'p.11',
          text: 'You are now in a state of wudu and are ready to pray. You can use the same wudu to pray more than one Salah as long as you don’t break your wudu with one of these:',
        },
        {
          id: 'wudu-breakers',
          type: 'list',
          status: 'kg',
          ordered: true,
          src: 'p.11',
          items: [{ text: 'Passing urine, stool, or gas.' }, { text: 'Deep sleep (not light dozing off).' }],
        },
        {
          id: 'wudu-shower',
          type: 'text',
          status: 'kg',
          src: 'p.11',
          text: 'Sexual intercourse or ejaculation requires a shower as well as wudu.',
        },
        {
          id: 'wudu-special',
          type: 'special',
          status: 'kg',
          blocks: [
            {
              id: 'tayammum',
              type: 'text',
              status: 'kg',
              src: 'p.11',
              text: "If you can't find water, or the water you have is only enough to drink, you can use sand/dirt instead. This is called tayammum. Hit the earth with your two palms then wipe over your face and hands. That's it. The same things which break your state of wudu invalidate your tayammum. In addition, tayammum becomes invalid as soon as water becomes available.",
              note: 'Changed on 2026-12-08, as you decided (“Face and hands.”): “and hands” is added. Your plan has “…then wipe over your face. That’s it.” (p.11).',
            },
            {
              id: 'socks',
              type: 'text',
              status: 'kg',
              src: 'p.11',
              text: 'If you wear your socks in a state of wudu, you are allowed to replace steps 9 and 10 with one wipe over each sock with a wet hand. That is, wiping once over the sock replaces washing the foot three times. You are allowed to wipe for 24 hours. Many Muslims, wear their socks in the morning in a state of wudu then go to work. At work, they wipe over their socks.',
              note: 'Decided on 2026-12-07: one day for now; the traveller’s three days are taught when travel is covered.',
            },
            {
              id: 'hijab',
              type: 'text',
              status: 'kg',
              src: 'p.11',
              text: 'For women wearing the hijab, the head cover/veil, wiping over the veil once is allowed instead of step number 7 if removing the hijab is difficult outside the home.',
            },
          ],
        },
      ],
    },

    // ── Attire ─────────────────────────────────────────────────────────
    {
      id: 'attire',
      tag: 'salah',
      title: 'Attire',
      blocks: [
        {
          id: 'attire-text',
          type: 'text',
          status: 'kg',
          src: 'p.13',
          text: 'To pray, a man should be covered from the two shoulders to the knees. Shorts above the knee are not suitable for Salah. A woman should only show her face and two hands.',
          note: 'Printed under the Day 2 heading on p.13. Decided on 2026-12-07: Attire is on Day 1.',
        },
        { id: 'attire-man', type: 'picture', status: 'gap', label: 'The attire for a man' },
        { id: 'attire-woman', type: 'picture', status: 'gap', label: 'The attire for a woman' },
      ],
    },

    // ── Where you can pray ─────────────────────────────────────────────
    {
      id: 'where',
      tag: 'salah',
      title: 'Where you can pray',
      blocks: [
        {
          id: 'where-text',
          type: 'text',
          status: 'kg',
          src: 'p.11',
          text: 'You can pray anywhere which is clean. The prophet Muhammad, peace be upon him, said: “The Earth has been made a Masjid for me.” Masjid literally means a place for sujood. Any place which is free of impurity such as urine or stool is ok. You can pray at home, in your office, at the park, at the airport, by the side of the road, etc. Be mindful of your safety, the safety of others, follow local rules, and use common sense if you will pray in public venues.',
        },
      ],
    },

    // ── Qibla ──────────────────────────────────────────────────────────
    {
      id: 'qibla',
      tag: 'salah',
      title: 'Qibla',
      blocks: [
        { id: 'qibla-tool', type: 'tool', status: 'gap', tool: 'qibla', label: 'The Qibla compass' },
        {
          id: 'qibla-note',
          type: 'note',
          text: 'Your ruling of 2026-12-08: this line of your plan (p.8) does not apply, because the Qibla compass will be built in the app. It is no longer part of the lesson:',
          quote: { text: 'Use an app to find the Qibla. If you are in the US, face the NorthEast.', origin: 'plan', src: 'p.8' },
        },
        { id: 'qibla-picture', type: 'picture', status: 'gap', label: 'Qibla facing, compass', figure: true },
      ],
    },

    // ── Number of rakaa ────────────────────────────────────────────────
    {
      id: 'rakaa',
      tag: 'salah',
      title: 'Number of rakaa',
      blocks: [
        {
          id: 'rakaa-text',
          type: 'text',
          status: 'hint',
          src: 'p.8',
          text: 'Tell the number of rakaa in each of the 5 Salah. Simple illustration.',
        },
        {
          id: 'rakaa-illustration',
          type: 'tool',
          status: 'gap',
          tool: 'illustration',
          label: 'A simple illustration of the number of rakaa in each of the 5 Salah',
        },
      ],
    },

    // ── The stations: one step for each of his fourteen items (p.9) ────
    {
      id: 'station-1',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-1', type: 'station', status: 'kg', station: 'takbeer' }],
    },
    {
      id: 'station-2',
      tag: 'salah',
      title: 'Stations',
      blocks: [
        { id: 'station-2', type: 'station', status: 'kg', station: 'standing' },
        {
          id: 'station-2-eyes',
          type: 'text',
          status: 'hint',
          src: 'p.9',
          text: "Indicate eyes looking where sujood would be. (We haven't introduced sujood yet. Should we postpone this to later? Where?)",
          note: 'Decided on 2026-12-07: keep it on Day 1 and use the word sujood. The day opens with the whole prayer, so the learner has seen it.',
        },
      ],
    },
    {
      id: 'station-3',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-3', type: 'station', status: 'kg', station: 'rukoo' }],
    },
    {
      id: 'station-4',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-4', type: 'station', status: 'kg', station: 'rising' }],
    },
    {
      id: 'station-5',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-5', type: 'station', status: 'kg', station: 'sujood' }],
    },
    {
      id: 'station-6',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-6', type: 'station', status: 'kg', station: 'sitting' }],
    },
    {
      id: 'station-7',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-7', type: 'station', status: 'kg', station: 'sujood-2' }],
    },
    {
      id: 'station-8',
      tag: 'salah',
      title: 'Stations',
      blocks: [
        {
          id: 'one-rakaa',
          type: 'text',
          status: 'hint',
          src: 'p.9',
          text: 'Declare this is one rakaa. This is not a station.',
        },
      ],
    },
    {
      id: 'station-9',
      tag: 'salah',
      title: 'Stations',
      blocks: [
        {
          id: 'second-rakaa',
          type: 'text',
          status: 'hint',
          src: 'p.9',
          text: 'Say repeat second rakaa. Quickly move through the stations, or show them all as a sequence in one line next to each other.',
          note: 'Decided on 2026-12-07: the second rakaa as a filmstrip. The row below is that filmstrip, empty of pictures for now.',
        },
        {
          id: 'second-rakaa-strip',
          type: 'filmstrip',
          status: 'kg',
          stations: ['standing', 'rukoo', 'rising', 'sujood', 'sitting', 'sujood-2'],
        },
      ],
    },
    {
      id: 'station-10',
      tag: 'salah',
      title: 'Stations',
      blocks: [
        { id: 'station-10', type: 'station', status: 'kg', station: 'tashahhud' },
        {
          id: 'station-10-views',
          type: 'text',
          status: 'hint',
          src: 'p.9',
          text: 'Show two views side by side. One from behind, showing foot position in جلسة الافتراش (since this is the first tashahhud). Second view from the front side showing the right index pointing forward. Left hand open over thigh/knee.',
          note: 'Decided on 2026-12-07: two views, as you described.',
        },
        {
          id: 'station-10-behind',
          type: 'picture',
          status: 'gap',
          label: 'Sit for tashahhud: the view from behind (the feet)',
          figure: true,
        },
        {
          id: 'station-10-front',
          type: 'picture',
          status: 'gap',
          label: 'Sit for tashahhud: the view from the front side (the hands)',
          figure: true,
        },
      ],
    },
    {
      id: 'station-11',
      tag: 'salah',
      title: 'Stations',
      blocks: [
        {
          id: 'more-rakaa',
          type: 'text',
          status: 'hint',
          src: 'p.9',
          text: 'Declare (addressing you, Claude) if there is a third or fourth rakaa, get up and repeat. Quickly go through them again. (Should we create 5 buttons to choose from for each of the 5 Salah on top instead? No guessing 2, 3 or 4. You just pick Maghrib and it tells you 3. The advantage of the free model is it teaches the concept better. If 2 stop here, if 3 get up for 1 more, etc. What do you think? This is another branching decision point)',
          note: 'Decided on 2026-12-07: both, in two places. The free model here in the lesson; the five prayer buttons in Pray.',
        },
      ],
    },
    {
      id: 'station-12',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-12', type: 'station', status: 'kg', station: 'final-tashahhud' }],
    },
    {
      id: 'station-13',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-13', type: 'station', status: 'kg', station: 'tasleem-right' }],
    },
    {
      id: 'station-14',
      tag: 'salah',
      title: 'Stations',
      blocks: [{ id: 'station-14', type: 'station', status: 'kg', station: 'tasleem-left' }],
    },

    // ── The words of Day 1 ─────────────────────────────────────────────
    {
      id: 'words',
      tag: 'salah',
      blocks: [
        {
          id: 'words-hint',
          type: 'text',
          status: 'hint',
          src: 'p.12',
          text: 'The content above is essentially level/day 1. The stations. Wudu. Attire. The only words to memorize for day 1 are Allahu akbar for Takbeerat-ul-Ihram, Al-hamdulellah as a space holder (it needs to be clear that it is a space holder), As-salamu alikom wa rahmatullah (for tasleem).',
          note: 'Four spellings in this note follow your rulings of 2026-12-08: “Takbeerat-ul-Ihram” (it had “Takbirat-ul Ihram”), “Al-hamdulellah” (it had “Al hamdulellah”), “As-salamu” (it had “Assalamu”) and “wa” (it had “w”).',
        },
        { id: 'words-takbeer', type: 'phrase', status: 'kg', phrases: ['takbeer'], fills: 'takbeer' },
        { id: 'words-placeholder', type: 'phrase', status: 'kg', phrases: ['hamd'] },
        { id: 'words-tasleem', type: 'phrase', status: 'kg', phrases: ['tasleem'], fills: 'tasleem' },
        {
          id: 'moving-takbeer',
          type: 'gap',
          status: 'gap',
          label: 'The takbeer when moving from one position to the next',
          detail: 'Not in your plan. Decided on 2026-12-07: it is taught here on Day 1; there are no new words to learn. The wording is still to come.',
        },
      ],
    },

    // ── Notes about the stations ───────────────────────────────────────
    {
      id: 'station-notes',
      tag: 'salah',
      title: 'Notes about the stations',
      blocks: [
        {
          id: 'notes-sitting',
          type: 'text',
          status: 'kg',
          src: 'p.10',
          text: "The sitting position between the two sajda and when you sit for tashahhud can take time to get used to. If you have a knee injury which can get worse with this position, don't injure yourself. Find a comfortable position. For most people without leg or knee injury, it just takes time to get used to the sitting position.",
        },
        {
          id: 'notes-special',
          type: 'special',
          status: 'kg',
          note: 'The split is a reading of your text: the first paragraph stays in view; the paragraph that ends “These concessions…” goes behind the card. Say if the knee injury belongs behind the card too.',
          blocks: [
            {
              id: 'notes-concessions',
              type: 'text',
              status: 'kg',
              src: 'p.10',
              text: "If you can't stand for Salah, sit on a chair if you need to. If you are bound to a bed because of illness, you can still pray. Move your head or your eyes to the extent that you can to substitute the full movement. If it's only sujood you can't do, do everything else fully but sit for sujood, etc. These concessions allow just about anyone who is conscious to pray.",
            },
          ],
        },
      ],
    },

    // ── Exemptions ─────────────────────────────────────────────────────
    {
      id: 'exemptions',
      tag: 'salah',
      blocks: [
        {
          id: 'exemption',
          type: 'text',
          status: 'hint',
          src: 'p.12',
          text: 'Add that a Muslim woman on her menstrual cycle or right after childbirth until postpartum bleeding stops is exempt from Salah.',
        },
      ],
    },

    // ── The rest, in the working order of the tags ─────────────────────
    ayahChosen(39, 53, 'p.20; confirmed 2026-12-10'),
    foundationsStep(
      'The five pillars of Islam, in one picture',
      '“Islam is built on five”, in the wording of al-Tirmidhi 2609: fasting before Hajj, and the picture follows the same order. The same hadith is in al-Bukhari 8 and Muslim 16.',
    ),
    prayStep(),
    hadithProposed(
      '“The religion is ease… aim for what is right, come close, and be of good cheer”',
      'al-Bukhari 39',
      'From your notes 3, which you asked to use on another day than Day 5. It suits the first day of a course taken at the learner’s own pace.',
    ),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-time',
          type: 'text',
          status: 'kg',
          src: 'p.12',
          text: 'Fix a time for learning. Tasks with dedicated times are more likely to be completed. Click here to set a daily reminder at the time you wish.',
        },
        { id: 'assignment-reminder', type: 'tool', status: 'gap', tool: 'reminder', label: 'Set a daily reminder' },
        {
          id: 'assignment-ghusl',
          type: 'text',
          status: 'kg',
          src: 'p.12',
          text: 'Also, if you haven’t already, take a shower with the intention of purification after having said the shahada. This is called “Ghusl”.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [closingGap()],
};
