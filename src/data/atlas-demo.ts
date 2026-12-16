// Sample call scenarios for the interactive Atlas product demo.
// Source: Atlas marketing site's live-call scenarios (sample content, not real customers).

export type AtlasScenarioId = 'hvac' | 'plumbing' | 'electrical';

export interface AtlasTurn {
  speaker: 'caller' | 'atlas';
  text: string;
  source?: string;
}

export interface AtlasScenario {
  id: AtlasScenarioId;
  label: string;
  shortLabel: string;
  business: string;
  agentName: string;
  voiceLabel: string;
  callerName: string;
  callerInitials: string;
  callerPhone: string;
  callTime: string;
  duration: string;
  turns: AtlasTurn[];
  contextCard: {
    eyebrow: string;
    title: string;
    highlightBefore: string;
    highlight: string;
    highlightAfter: string;
    revealAtStep: number;
    tone: 'brand' | 'signal';
  };
  outcomeCard: {
    eyebrow: string;
    title: string;
    detail: string;
    subDetail: string;
    badge: string;
    tone: 'success' | 'signal';
  };
}

export const atlasScenarios: AtlasScenario[] = [
  {
    id: 'hvac',
    label: 'HVAC booking',
    shortLabel: 'HVAC',
    business: 'Apex Heating & Air',
    agentName: 'Ava',
    voiceLabel: 'Cindy · Ultra voice',
    callerName: 'Rachel Ortiz',
    callerInitials: 'RO',
    callerPhone: '(512) 555-0142',
    callTime: '11:42 AM',
    duration: '0:36',
    turns: [
      {
        speaker: 'caller',
        text: "Hey, yeah, our AC just stopped blowing cold air and it's already like 82 in here. Do you guys have anyone who could get out today, and what's your service call fee?",
      },
      {
        speaker: 'atlas',
        text: "Our diagnostic visit is $89, and we waive it if you go ahead with the repair. I've got a tech open at 2:30 or 4:15 — want me to grab one of those?",
        source: 'rates-and-policies.pdf',
      },
      {
        speaker: 'caller',
        text: '2:30, please. Earlier the better.',
      },
      {
        speaker: 'atlas',
        text: 'Got you down for 2:30. I just sent the calendar invite to your email and alerted dispatch.',
      },
    ],
    contextCard: {
      eyebrow: 'Answered from document',
      title: 'rates-and-policies.pdf · p. 1',
      highlightBefore: 'AC diagnostic: ',
      highlight: '$89 dispatch fee, waived with repair',
      highlightAfter: '. Same-day no-cool slots prioritized.',
      revealAtStep: 2,
      tone: 'brand',
    },
    outcomeCard: {
      eyebrow: 'Google Calendar',
      title: 'Booked · Today 2:30 PM',
      detail: 'AC diagnostic · Rachel Ortiz',
      subDetail: 'Calendar invite sent · dispatch notified by email',
      badge: 'Confirmed',
      tone: 'success',
    },
  },
  {
    id: 'plumbing',
    label: 'Urgent leak',
    shortLabel: 'Plumbing',
    business: 'Marlowe Plumbing',
    agentName: 'Howard',
    voiceLabel: 'Howard · Ultra voice',
    callerName: 'Jordan Lee',
    callerInitials: 'JL',
    callerPhone: '(312) 555-0176',
    callTime: '11:47 PM',
    duration: '0:19',
    turns: [
      {
        speaker: 'caller',
        text: "Hey, sorry to call so late — I've got water coming through my kitchen ceiling from the bathroom upstairs. I shut the valve off under the sink, still dripping pretty bad. Can somebody come out tonight?",
      },
      {
        speaker: 'atlas',
        text: "That's an active leak — let me get our on-call plumber on the line right now. Hang tight one second.",
        source: 'Live transfer rule · Active leak',
      },
    ],
    contextCard: {
      eyebrow: 'Transfer rule matched',
      title: 'Emergency dispatch rule',
      highlightBefore: 'Matched rule: ',
      highlight: 'Active water leak, burst pipe, or flooding',
      highlightAfter: '. Transfers live 24/7.',
      revealAtStep: 2,
      tone: 'signal',
    },
    outcomeCard: {
      eyebrow: 'Live call transfer',
      title: 'Connected to On-Call Plumber',
      detail: 'Bridged live · (312) 555-0199',
      subDetail: 'Full transcript saved to Inbox automatically',
      badge: 'Transferred live',
      tone: 'signal',
    },
  },
  {
    id: 'electrical',
    label: 'Estimate move',
    shortLabel: 'Electrical',
    business: 'Ridgeway Electrical',
    agentName: 'Emma',
    voiceLabel: 'Emma · Ultra voice',
    callerName: 'Sam Okafor',
    callerInitials: 'SO',
    callerPhone: '(415) 555-0194',
    callTime: '6:08 PM',
    duration: '0:29',
    turns: [
      {
        speaker: 'caller',
        text: "Hi, yeah, I'm on the schedule Tuesday morning to get an EV charger quote, something came up at work — any chance we can push that to Thursday afternoon instead?",
      },
      {
        speaker: 'atlas',
        text: "No problem, I see your Tuesday 9 AM estimate here. I've got 1:30 or 3:45 open Thursday — either of those work?",
        source: 'Google Calendar · Dispatch',
      },
      {
        speaker: 'caller',
        text: "Let's do 3:45.",
      },
      {
        speaker: 'atlas',
        text: 'Done — moved you to Thursday at 3:45 and sent the updated calendar invite.',
      },
    ],
    contextCard: {
      eyebrow: 'Live calendar check',
      title: 'Google Calendar · Thursday',
      highlightBefore: 'Existing Tue 9:00 AM found. Open slots: ',
      highlight: '1:30 PM, 3:45 PM',
      highlightAfter: ' (60 min EV charger estimate).',
      revealAtStep: 2,
      tone: 'brand',
    },
    outcomeCard: {
      eyebrow: 'Google Calendar',
      title: 'Rescheduled · Thu 3:45 PM',
      detail: 'EV charger estimate · Sam Okafor',
      subDetail: 'Tuesday slot freed · updated invite emailed',
      badge: 'Updated',
      tone: 'success',
    },
  },
];
