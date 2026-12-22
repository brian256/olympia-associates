// The questions on the intake form, in order. Edit the plain text here.
// Within a part, questions show in the order the lists are written.
//   fields   write-in lines: [id, label, hint]. Keep each id unique.
//   long     the same, with a larger box.
//   choices  pick one: [id, label, [options]]
//   checks   tick any: [id, label, [options]]
//   needs    the part appears only when that job is ticked in "What you need".
//   chris    the part appears only on Chris's own copy, intake/?for=chris
// This repository is public: never put a client's answers in this file.
const INTAKE = {
  version: '1.0',
  parts: [
    {
      title: 'About you',
      fields: [
        ['name', 'Your name'],
        ['reach', 'WhatsApp number or email'],
        ['city', 'City and country you live in'],
        ['when', 'Best days and times to call you'],
      ],
      choices: [['how', 'Best way to reach you', ['WhatsApp', 'Phone', 'Email', 'Video call']]],
    },
    {
      title: 'What you need',
      note: 'Tick everything that applies. The questions below change to match.',
      checks: [['jobs', '', ['Look after a property', 'Handle a payment or purchase', 'Help with a family or private matter']]],
      long: [['worry', 'What worries you most right now?', 'A sentence or two is plenty.']],
    },
    { title: 'Your properties', needs: 'Look after a property', properties: true },
    {
      title: 'Payments and purchases',
      needs: 'Handle a payment or purchase',
      note: 'Please leave out account numbers, PINs and passwords. We’ll sort those out safely once we’ve agreed the work.',
      checks: [['payfor', 'What needs paying or buying?', ['School fees', 'Hospital or medicine', 'Building or repairs', 'Rates, rent or utilities', 'Land or a house (payment only)', 'A vehicle or equipment', 'Something else']]],
      choices: [
        ['payoften', 'How often?', ['Once', 'In stages', 'Every month', 'Every term', 'Not sure']],
        ['paynow', 'Who handles it now?', ['I do, from abroad', 'A relative', 'A caretaker or agent', 'Nobody']],
        ['paypaper', 'Is there an invoice or quotation?', ['Yes', 'Not yet', 'Not sure']],
      ],
      fields: [['payamount', 'Rough amount and currency'], ['paydate', 'Needed by']],
    },
    {
      title: 'Family or private matter',
      needs: 'Help with a family or private matter',
      note: 'Keep it general if you prefer. We can cover the rest on a call.',
      checks: [['matter', 'What would you like me to do?', ['Stand in at a meeting', 'Check on a parent or relative', 'Follow up at an office', 'Follow up with a lawyer', 'Collect or deliver something', 'Something else']]],
      choices: [['dispute', 'Is anyone in dispute about it?', ['No', 'Yes', 'It’s in court', 'I’d rather say on a call']]],
      fields: [['matterwhere', 'Where would I need to go?'], ['matterdate', 'Is there a date I should know?']],
    },
    {
      title: 'Who may know',
      note: 'I won’t speak to anyone about your business until we’ve agreed this part.',
      choices: [
        ['family', 'Does your family know you’re asking me?', ['Yes', 'Some of them', 'No']],
        ['message', 'When I message you, should I', ['Write freely', 'Keep it vague', 'Call instead']],
      ],
      fields: [['mayknow', 'People I may speak to', 'Name and relationship'], ['notknow', 'People who must not find out', 'Name or relationship']],
      long: [['ifasked', 'If someone asks what I’m doing there, what should I say?']],
    },
    {
      title: 'Approvals and emergencies',
      note: 'I spend nothing without your written yes. The one exception is an emergency limit, if you choose to set one. In any emergency, the police come first, on 999.',
      choices: [
        ['approver', 'Who approves spending?', ['Only me', 'Me and one other person', 'Someone else']],
        ['access', 'When do you need to reach me?', ['5 am to 9 pm is fine', 'Round the clock (paid)']],
      ],
      fields: [['limit', 'Emergency limit in UGX', 'Leave blank for none'], ['backup', 'Someone to call if I can’t reach you', 'Name and relationship']],
    },
    {
      title: 'How you’d like to start',
      choices: [
        ['first', 'First job', ['One visit or errand', 'One payment', 'Regular care', 'Just a call for now']],
        ['often', 'After that', ['Only when I ask', 'Every week', 'Every two weeks', 'Every month', 'Not sure yet']],
        ['report', 'Send my reports by', ['WhatsApp', 'Email', 'Both']],
      ],
      checks: [['proof', 'What would help you trust the work?', ['Dated photos', 'Video walk-through', 'Receipts', 'A call after each visit', 'Speaking to a referee first']]],
      fields: [['start', 'When should I start?']],
      long: [['other', 'Anything else, in your own words']],
    },
    {
      title: 'Checks before saying yes',
      chris: true,
      note: 'For Chris, on or after the first call.',
      checks: [['checks', 'Done', ['Copy of the client’s ID received and filed privately', 'ID checked and confirmed as genuine', 'ID details added to the work order or agreement', 'Seen proof they own or may decide on this', 'Asked about disputes and court cases', 'No personal or family link to the people involved', 'Agreed who may and must not know', 'Explained how AI tools are used, and got a yes or no']]],
      choices: [['expert', 'Needs an expert first', ['No', 'Advocate', 'Surveyor', 'Valuer', 'Other']]],
      long: [['concerns', 'Anything that doesn’t sit right']],
    },
    {
      title: 'Summary for the paperwork',
      chris: true,
      choices: [
        ['decision', 'Decision', ['Take it on', 'One trial job first', 'Need more facts', 'Say no']],
        ['paper', 'Send them a', ['Work order (one-off job)', 'Agreement (repeating work)', 'Both']],
        ['service', 'Service', ['Estate management', 'Financial agent', 'Liaison or private errand', 'More than one']],
      ],
      fields: [['quote', 'Fee quoted'], ['expenses', 'Expenses, up to'], ['firstdate', 'First visit or job on'], ['follow', 'Follow up by']],
      long: [['open', 'Questions still open']],
    },
  ],

  // One card is shown for each property.
  property: {
    fields: [['area', 'Area and nearest landmark'], ['size', 'Rough size', 'Rooms, decimals or acres']],
    choices: [
      ['kind', 'It’s a', ['House', 'Rental units', 'Farm', 'Empty plot', 'Building site']],
      ['who', 'Who is there now?', ['Nobody', 'Family', 'Tenants', 'Caretaker']],
      ['title', 'Whose name is it in?', ['Mine', 'A relative’s', 'Shared', 'Not sure']],
      ['seen', 'Last checked by someone you trust', ['This month', 'This year', 'Longer ago', 'Never']],
    ],
    checks: [['look', 'What should I look at?', ['Boundary and mark stones', 'Gate, locks and keys', 'Roof, walls and damp', 'Water and power', 'Tenants and rent', 'Caretaker’s work', 'Crops or animals', 'Building progress', 'Someone else using it']]],
    long: [['notes', 'What should I know about it?']],
  },
};
