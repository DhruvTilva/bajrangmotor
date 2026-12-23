// Free car tools: static pages, all maths runs in the visitor's browser (src/tools.js).
// The page text here is what search engines read; the form labels are here too so
// the page works and makes sense before (and without) JavaScript.
export const toolsPublished = '2026-12-21';

export const toolsHub = {
  en: {
    title: 'Free Car Tools: Tyre Age, Size & Service Due | Bajrang Motors',
    description: 'Free, simple car tools from Bajrang Motors, Rajula: check how old your tyres are, understand your tyre size, and work out when your next service is due.',
    kicker: 'Free tools · Bajrang Motors, Rajula',
    h1: 'Free car tools, simple and quick',
    lead: 'Three small tools that answer common questions in seconds. Nothing to install, no sign-up, and nothing you type leaves your phone.',
    short: 'Free car tools',
    open: 'Open tool',
  },
  gu: {
    title: 'મફત કાર ટૂલ્સ: ટાયરની ઉંમર, ટાયર સાઈઝ, સર્વિસ રિમાઈન્ડર | બજરંગ મોટર્સ',
    description: 'બજરંગ મોટર્સ, રાજુલાના મફત, સરળ કાર ટૂલ્સ: ટાયર કેટલા જૂના છે, ટાયર સાઈઝનો અર્થ, અને આગલી સર્વિસ ક્યારે છે તે જાણો.',
    kicker: 'મફત ટૂલ્સ · બજરંગ મોટર્સ, રાજુલા',
    h1: 'મફત કાર ટૂલ્સ, સરળ અને ઝડપી',
    lead: 'ત્રણ નાના ટૂલ્સ જે સામાન્ય સવાલોના જવાબ સેકન્ડોમાં આપે છે. કંઈ ઈન્સ્ટોલ નહીં, સાઈન-અપ નહીં, અને તમે જે લખો તે તમારા ફોનમાં જ રહે છે.',
    short: 'મફત કાર ટૂલ્સ',
    open: 'ટૂલ ખોલો',
  },
};

export const tools = [
  {
    slug: 'tyre-age-checker',
    og: '/og/tool-tyre-age-checker.jpg',
    related: ['tyres', 'wheel-balancing'],
    en: {
      title: 'Tyre Age Checker: How Old Are My Tyres? (DOT Code) | Bajrang Motors',
      description: 'Type the 4-digit DOT code from your tyre and see when it was made and how old it is. Free tyre age checker from Bajrang Motors, Rajula.',
      h1: 'Tyre age checker',
      short: 'Tyre age checker',
      card: 'Find the 4-digit code on your tyre and see exactly how old it is.',
      lead: 'Tyres age even when they look new. Type the 4-digit date code from the side of your tyre to see when it was made.',
      form: { code: '4-digit date code', hint: 'Example: 2321 = week 23 of 2021', submit: 'Check age' },
      body: [
        { h2: 'Where to find the code', p: ['Look on the side wall of the tyre for the letters “DOT”. At the end of that line is a 4-digit number, often inside an oval. The first two digits are the week, the last two are the year. So 2321 means the 23rd week of 2021. The code may be on one side only, so check both sides.'] },
        { h2: 'How old is too old?', list: ['Under 5 years: fine, if the tread and rubber are good.', '5 years or more: get the tyre checked every year.', '6 years or more: many car makers advise replacing it, even if the tread looks fine, and tyre makers set 10 years as the outer limit. Old rubber hardens and can crack.', 'Heat and sun, like a Gujarat summer, age tyres faster.'] },
        { note: 'Also check the spare: it is often the oldest tyre on the car.' },
      ],
      faq: [
        { q: 'My tyre has a 3-digit code. What does it mean?', a: 'Tyres made before 2000 used a 3-digit code. Such a tyre is far too old to drive on and should be replaced.' },
        { q: 'Is a new-looking old tyre safe?', a: 'Not always. Rubber hardens with age, so grip drops and cracks can form inside. Have tyres over 5 years old checked every year.' },
      ],
    },
    gu: {
      title: 'ટાયરની ઉંમર ચેક કરો (DOT કોડ) | બજરંગ મોટર્સ, રાજુલા',
      description: 'ટાયર પરનો 4 આંકડાનો DOT કોડ લખો અને જાણો કે તે ક્યારે બન્યું અને કેટલું જૂનું છે. બજરંગ મોટર્સ, રાજુલાનું મફત ટૂલ.',
      h1: 'ટાયરની ઉંમર ચેક કરો',
      short: 'ટાયરની ઉંમર',
      card: 'ટાયર પરનો 4 આંકડાનો કોડ શોધો અને જાણો કે તે કેટલું જૂનું છે.',
      lead: 'ટાયર નવા દેખાય તો પણ જૂના થાય છે. ટાયરની બાજુ પરનો 4 આંકડાનો કોડ લખો અને જાણો કે તે ક્યારે બન્યું.',
      form: { code: '4 આંકડાનો તારીખ કોડ', hint: 'ઉદાહરણ: 2321 = 2021નું 23મું અઠવાડિયું', submit: 'ઉંમર જુઓ' },
      body: [
        { h2: 'કોડ ક્યાં મળે?', p: ['ટાયરની બાજુ પર “DOT” અક્ષર શોધો. તે લાઈનના છેડે 4 આંકડાનો નંબર હોય છે, ઘણી વાર ગોળ ખાનામાં. પહેલા બે આંકડા અઠવાડિયું, છેલ્લા બે વર્ષ. એટલે 2321 એટલે 2021નું 23મું અઠવાડિયું. કોડ એક જ બાજુ હોઈ શકે, એટલે બંને બાજુ જુઓ.'] },
        { h2: 'કેટલું જૂનું ટાયર વધારે જૂનું?', list: ['5 વર્ષથી ઓછું: ગ્રીપ અને રબર સારા હોય તો બરાબર.', '5 વર્ષ કે વધુ: દર વર્ષે ટાયર ચેક કરાવો.', '6 વર્ષ કે વધુ: ઘણી ગાડી કંપનીઓ બદલવાની સલાહ આપે છે, ગ્રીપ સારી દેખાય તો પણ, અને ટાયર કંપનીઓ 10 વર્ષને છેલ્લી મર્યાદા ગણે છે. જૂનું રબર કડક થાય છે અને તિરાડ પડી શકે.', 'ગરમી અને તડકો, જેમ કે ગુજરાતનો ઉનાળો, ટાયરને ઝડપથી જૂના કરે છે.'] },
        { note: 'સ્ટેપની પણ ચેક કરો: ઘણી વાર ગાડીનું સૌથી જૂનું ટાયર એ જ હોય છે.' },
      ],
      faq: [
        { q: 'મારા ટાયર પર 3 આંકડાનો કોડ છે. તેનો અર્થ શું?', a: '2000 પહેલા બનેલા ટાયર પર 3 આંકડાનો કોડ હતો. આવું ટાયર ચલાવવા માટે ખૂબ જૂનું છે અને બદલવું જોઈએ.' },
        { q: 'નવું દેખાતું જૂનું ટાયર સુરક્ષિત છે?', a: 'હંમેશા નહીં. ઉંમર સાથે રબર કડક થાય છે, ગ્રીપ ઘટે છે અને અંદર તિરાડ પડી શકે. 5 વર્ષથી જૂના ટાયર દર વર્ષે ચેક કરાવો.' },
      ],
    },
  },
  {
    slug: 'tyre-size-calculator',
    og: '/og/tool-tyre-size-calculator.jpg',
    related: ['tyres', 'wheel-alignment'],
    en: {
      title: 'Tyre Size Calculator: What Does 185/65 R15 Mean? | Bajrang Motors',
      description: 'Type your tyre size (like 185/65 R15 88H) and see what every part means: width, sidewall, rim, load and speed rating, plus a size comparison.',
      h1: 'Tyre size explained',
      short: 'Tyre size calculator',
      card: 'Type a size like 185/65 R15 and see what each number means.',
      lead: 'The numbers on your tyre tell you its width, height, rim size, how much weight it can carry and how fast it can safely go. Type yours to decode it.',
      form: { size: 'Your tyre size', hint: 'Example: 185/65 R15 88H', compare: 'Compare with another size (optional)', compareHint: 'Example: 195/55 R16', submit: 'Explain my size' },
      body: [
        { h2: 'Reading a tyre size', list: ['185: tyre width in millimetres.', '65: sidewall height as a percentage of the width (65% of 185 mm).', 'R: radial construction (almost all car tyres).', '15: rim (wheel) diameter in inches.', '88: load index: the most weight one tyre can carry (88 = 560 kg).', 'H: speed rating: the highest safe speed (H = 210 km/h).'] },
        { h2: 'Changing to a different size', p: ['A different size changes the overall wheel diameter, which affects the speedometer, ABS and ground clearance. Fitters usually keep the new size within about 3% of the original diameter, and never use a lower load index or speed rating than the car maker specifies. Your car’s correct sizes are on a sticker inside the driver’s door or in the owner’s manual.'] },
      ],
      faq: [
        { q: 'Can I put wider tyres on my car?', a: 'Often yes, within limits: the tyre must fit the rim and not rub, and the overall diameter should stay close to the original. Ask us and we will check it on your car.' },
        { q: 'Where do I find my car’s correct tyre size?', a: 'On the sticker inside the driver’s door frame, in the owner’s manual, or on the tyres already fitted if they are the original size.' },
      ],
    },
    gu: {
      title: 'ટાયર સાઈઝ કેલ્ક્યુલેટર: 185/65 R15 નો અર્થ શું? | બજરંગ મોટર્સ',
      description: 'તમારી ટાયર સાઈઝ લખો (જેમ કે 185/65 R15 88H) અને દરેક ભાગનો અર્થ જુઓ: પહોળાઈ, સાઈડવોલ, રીમ, લોડ અને સ્પીડ રેટીંગ, અને સાઈઝની સરખામણી.',
      h1: 'ટાયર સાઈઝ સમજો',
      short: 'ટાયર સાઈઝ',
      card: '185/65 R15 જેવી સાઈઝ લખો અને દરેક નંબરનો અર્થ જુઓ.',
      lead: 'ટાયર પરના નંબર તેની પહોળાઈ, ઊંચાઈ, રીમ સાઈઝ, કેટલું વજન ઊંચકી શકે અને કેટલી સ્પીડે સુરક્ષિત ચાલે તે કહે છે. તમારી સાઈઝ લખો.',
      form: { size: 'તમારી ટાયર સાઈઝ', hint: 'ઉદાહરણ: 185/65 R15 88H', compare: 'બીજી સાઈઝ સાથે સરખાવો (મરજિયાત)', compareHint: 'ઉદાહરણ: 195/55 R16', submit: 'સાઈઝ સમજાવો' },
      body: [
        { h2: 'ટાયર સાઈઝ કેવી રીતે વાંચવી', list: ['185: ટાયરની પહોળાઈ, મિલીમીટરમાં.', '65: સાઈડવોલની ઊંચાઈ, પહોળાઈના ટકામાં (185 mm ના 65%).', 'R: રેડિયલ બનાવટ (લગભગ બધા કાર ટાયર).', '15: રીમ (વ્હીલ) નો વ્યાસ, ઈંચમાં.', '88: લોડ ઈન્ડેક્સ: એક ટાયર વધુમાં વધુ કેટલું વજન ઊંચકે (88 = 560 કિલો).', 'H: સ્પીડ રેટીંગ: સૌથી વધુ સુરક્ષિત સ્પીડ (H = 210 કિમી/કલાક).'] },
        { h2: 'બીજી સાઈઝ નાખવી હોય તો', p: ['બીજી સાઈઝથી વ્હીલનો કુલ વ્યાસ બદલાય છે, જે સ્પીડોમીટર, ABS અને ગ્રાઉન્ડ ક્લીયરન્સને અસર કરે છે. ફીટર સામાન્ય રીતે નવી સાઈઝ મૂળ વ્યાસના લગભગ 3% અંદર રાખે છે, અને કંપનીએ કહ્યા કરતાં ઓછો લોડ ઈન્ડેક્સ કે સ્પીડ રેટીંગ ક્યારેય નહીં. તમારી ગાડીની સાચી સાઈઝ ડ્રાઈવરના દરવાજાની અંદરના સ્ટીકર પર કે મેન્યુઅલમાં હોય છે.'] },
      ],
      faq: [
        { q: 'હું મારી ગાડીમાં પહોળા ટાયર નાખી શકું?', a: 'ઘણી વાર હા, મર્યાદામાં: ટાયર રીમમાં બેસવું જોઈએ અને ઘસાવું ન જોઈએ, અને કુલ વ્યાસ મૂળની નજીક રહેવો જોઈએ. અમને પૂછો, અમે તમારી ગાડી પર ચેક કરી આપીશું.' },
        { q: 'મારી ગાડીની સાચી ટાયર સાઈઝ ક્યાં મળે?', a: 'ડ્રાઈવરના દરવાજાની ફ્રેમ પરના સ્ટીકર પર, મેન્યુઅલમાં, કે મૂળ સાઈઝના હોય તો હાલના ટાયર પર.' },
      ],
    },
  },
  {
    slug: 'service-reminder',
    og: '/og/tool-service-reminder.jpg',
    related: ['oil-change', 'car-repair'],
    en: {
      title: 'Car Service Reminder: When Is My Next Service Due? | Bajrang Motors',
      description: 'Enter your last service date and km to see when your next car service is due, and add a reminder to your phone calendar. Free tool, Bajrang Motors, Rajula.',
      h1: 'Next service reminder',
      short: 'Service reminder',
      card: 'Enter your last service and see when the next one is due, by km and by date.',
      lead: 'Enter when your car was last serviced. The tool shows when the next service is due, by kilometres and by date, whichever comes first, and can add a reminder to your phone.',
      form: { lastDate: 'Last service date', lastKm: 'Odometer at last service (km)', nowKm: 'Odometer today (km)', perMonth: 'You drive about (km per month)', intervalKm: 'Service every (km)', intervalMonths: 'or every (months)', hint: 'Not sure? Most petrol and diesel cars: every 10,000 km or 12 months. Check your service book.', submit: 'Show next service', remember: 'Remember on this phone' },
      body: [
        { h2: 'Why both km and months?', p: ['Engine oil wears out with use and also with time, so car makers give two limits: a distance and a time. The service is due at whichever comes first. A car that is driven little still needs a yearly service.'] },
        { h2: 'Service sooner if', list: ['You drive mostly short trips or in slow traffic.', 'Roads are dusty, or you often carry heavy loads.', 'The car is old or uses oil between services.', 'A warning light comes on: do not wait for the date.'] },
        { note: 'This is a reminder, not a diagnosis. Your car’s service book has the exact intervals for your model.' },
      ],
      faq: [
        { q: 'What is checked in a regular service?', a: 'Usually engine oil and oil filter, air filter, AC filter, brakes, fluids, battery, tyres and lights. See our oil and filter change page for details.' },
        { q: 'Is my data saved anywhere?', a: 'No. The tool runs only on your phone. If you tick “Remember on this phone”, the numbers are stored in your own browser and nowhere else.' },
      ],
    },
    gu: {
      title: 'કાર સર્વિસ રિમાઈન્ડર: આગલી સર્વિસ ક્યારે? | બજરંગ મોટર્સ, રાજુલા',
      description: 'છેલ્લી સર્વિસની તારીખ અને કિમી લખો અને જાણો કે આગલી કાર સર્વિસ ક્યારે છે, અને ફોનના કેલેન્ડરમાં રિમાઈન્ડર ઉમેરો. બજરંગ મોટર્સ, રાજુલાનું મફત ટૂલ.',
      h1: 'આગલી સર્વિસ રિમાઈન્ડર',
      short: 'સર્વિસ રિમાઈન્ડર',
      card: 'છેલ્લી સર્વિસ લખો અને જુઓ કે આગલી ક્યારે છે, કિમી અને તારીખ બંને રીતે.',
      lead: 'તમારી ગાડીની છેલ્લી સર્વિસ ક્યારે થઈ તે લખો. ટૂલ બતાવશે કે આગલી સર્વિસ ક્યારે છે, કિમી અને તારીખ બંને, જે પહેલું આવે તે, અને ફોનમાં રિમાઈન્ડર ઉમેરી શકે.',
      form: { lastDate: 'છેલ્લી સર્વિસની તારીખ', lastKm: 'છેલ્લી સર્વિસ વખતે મીટર (કિમી)', nowKm: 'આજે મીટર (કિમી)', perMonth: 'તમે મહિને લગભગ (કિમી) ચલાવો', intervalKm: 'સર્વિસ દર (કિમી)', intervalMonths: 'અથવા દર (મહિના)', hint: 'ખબર નથી? મોટાભાગની પેટ્રોલ અને ડીઝલ ગાડી: દર 10,000 કિમી કે 12 મહિને. સર્વિસ બુક જુઓ.', submit: 'આગલી સર્વિસ જુઓ', remember: 'આ ફોનમાં યાદ રાખો' },
      body: [
        { h2: 'કિમી અને મહિના બંને કેમ?', p: ['એન્જિન ઓઈલ વાપરવાથી અને સમય જતાં બંને રીતે ખરાબ થાય છે, એટલે કંપનીઓ બે મર્યાદા આપે છે: અંતર અને સમય. જે પહેલું આવે ત્યારે સર્વિસ કરાવવી. ઓછી ચાલતી ગાડીને પણ વર્ષે એક સર્વિસ જોઈએ.'] },
        { h2: 'વહેલી સર્વિસ કરાવો જો', list: ['મોટાભાગે નાની મુસાફરી કે ધીમા ટ્રાફિકમાં ચલાવો છો.', 'રસ્તા ધૂળવાળા છે, કે ઘણી વાર ભારે વજન ભરો છો.', 'ગાડી જૂની છે કે બે સર્વિસ વચ્ચે ઓઈલ ઘટે છે.', 'કોઈ વોર્નીંગ લાઈટ આવે: તારીખની રાહ ન જુઓ.'] },
        { note: 'આ રિમાઈન્ડર છે, તપાસ નહીં. તમારા મોડેલની ચોક્કસ સર્વિસ ગાડીની સર્વિસ બુકમાં હોય છે.' },
      ],
      faq: [
        { q: 'નિયમિત સર્વિસમાં શું ચેક થાય?', a: 'સામાન્ય રીતે એન્જિન ઓઈલ અને ઓઈલ ફિલ્ટર, એર ફિલ્ટર, AC ફિલ્ટર, બ્રેક, પ્રવાહી, બેટરી, ટાયર અને લાઈટ. વધુ માટે અમારું ઓઈલ અને ફિલ્ટર પેજ જુઓ.' },
        { q: 'મારો ડેટા ક્યાંય સેવ થાય છે?', a: 'ના. ટૂલ ફક્ત તમારા ફોનમાં ચાલે છે. “આ ફોનમાં યાદ રાખો” પસંદ કરો, તો નંબર તમારા પોતાના બ્રાઉઝરમાં જ રહે છે, બીજે ક્યાંય નહીં.' },
      ],
    },
  },
];
