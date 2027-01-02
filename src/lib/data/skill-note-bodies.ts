export const SKILL_NOTE_BODIES: Record<string, string> = {
  "web-dev-l1": `### What HTML does
HTML (HyperText Markup Language) gives a web page its structure and meaning. Elements such as headings, paragraphs, lists, links and images tell a browser what each piece of content represents. Most elements have an opening tag, content and a closing tag; a few, such as an image, are void elements.

### A simple document
A page normally has a doctype, an html root, a head for page information and a body for visible content. Use headings in a logical order, meaningful link text and labels for form controls. Semantic elements such as main, nav, article and footer make a page easier to understand for people and assistive technologies.

### Practice and check
Create a page with one main heading, two paragraphs, a short list and a link. Open it in a browser and inspect the structure. HTML describes content; it is not the language that controls visual appearance or interactive behaviour.`,
  "web-dev-l2": `### How CSS styles a page
CSS (Cascading Style Sheets) describes how HTML content should look. A rule contains a selector and declarations: a selector chooses elements, while each declaration pairs a property with a value. For example, a rule can set a paragraph's colour, font size and line spacing.

### Selectors and the cascade
Element selectors target a tag, class selectors target a reusable class, and ID selectors target a unique identifier. When rules compete, the cascade considers origin, importance, specificity and source order. Prefer clear class names and avoid repeated conflicting rules. CSS variables help keep a colour or spacing value consistent.

### Layout and responsive design
Flexbox arranges items along one main axis; Grid handles rows and columns. Use flexible widths and media queries so a page remains usable on a phone and a computer. Practise by styling the HTML lesson page, then resize the browser and check that text, buttons and navigation remain readable.`,
  "web-dev-l3": `### JavaScript makes pages interactive
JavaScript is a programming language used in browsers to respond to events, make decisions and update a page. A variable stores a value; strings, numbers, booleans, arrays and objects represent common kinds of data. Functions group instructions so they can be called when needed.

### Events and the page
The Document Object Model (DOM) represents a page as objects. JavaScript can find an element and respond to events such as a button click or form submission. Read a value, validate it, and update the page with a useful message. Prefer textContent for plain text and avoid inserting untrusted input as HTML.

### Test small steps
Build a button that changes a counter. Use the browser console to inspect errors and test boundary cases such as zero or an empty field. Keep HTML for structure, CSS for presentation and JavaScript for behaviour; separating these jobs makes a small project easier to maintain.`,
  "web-dev-l4": `### Preparing a site for publishing
Publishing makes a website available from an internet address. Before upload, check every page, link, image and form, and confirm the layout on both a phone and a wider screen. Use descriptive page titles, compress large images and remove test content or private information.

### Hosting and files
A host stores or serves the public site files. A basic static site can be deployed by uploading its HTML, CSS, JavaScript and media files to a hosting service. Keep the entry page in the expected location and use relative paths that work from the deployed folder. A custom domain points a chosen address to the host after its DNS settings are configured.

### Responsible maintenance
After publishing, open the public address in a private browser window, check for missing files and test the main actions. Keep a backup of the source and record changes. Never put passwords or private API keys in browser code; public files can be inspected by anyone.`,
  "cybersecurity-l1": `### Passwords and passphrases
A password proves that an account user knows a secret. A long, unique passphrase is generally harder to guess than a short predictable word. Do not reuse a password across important accounts: if one service is breached, reused credentials can put other accounts at risk.

### Safer account habits
Use a reputable password manager to create and store different strong passwords. Protect the manager with a strong master password and available multi-factor security. Turn on multi-factor authentication for email, banking and social accounts. Never share a one-time passcode, recovery code or password with someone who contacts you unexpectedly.

### If an account may be exposed
Use the service's official app or typed address, change the affected password, end unfamiliar sessions and review recovery details. Report financial or identity concerns through official channels. Practise by making a simple checklist for protecting a school or personal account.`,
  "cybersecurity-l2": `### How phishing works
Phishing is a deceptive message or website that imitates a trusted person or organisation to steal information, money or access. It may create urgency, promise a reward, ask for a password or OTP, or direct a learner to a fake sign-in page. Messages can arrive by email, SMS, social media or phone call.

### Check before responding
Inspect the sender and the full destination address, but remember that names and logos can be copied. Do not open unexpected attachments or sign in from a message link. Contact the organisation using a number or address from its official website or app. Banks and legitimate support staff do not need your password or OTP.

### Respond safely
Report suspicious messages using the service's report option, then delete them. If you entered a password, change it through the official site and review account sessions. Discuss the warning signs without forwarding the harmful link to classmates.`,
  "cybersecurity-l3": `### Two-factor authentication
Two-factor authentication (2FA) asks for a second proof of identity in addition to a password. It may use an authenticator app, a security key, a device prompt or a one-time code. The goal is to make a stolen password alone insufficient for access.

### Set it up carefully
Enable 2FA from the account's official security settings. Prefer a security key or authenticator app when available; SMS codes can be intercepted in some situations, but are generally better than no second step. Store recovery codes somewhere private and secure. Never read a sign-in code to a caller or enter it on a page reached from an unexpected message.

### What 2FA does not solve
It reduces risk but cannot prevent every scam, malware infection or account-recovery attack. Keep devices updated, use unique passwords and review sign-in alerts. Practise identifying the difference between a code you requested and a code someone else is trying to trick you into sharing.`,
  "cybersecurity-l4": `### Public Wi-Fi and risk
Public Wi-Fi is a shared network in a place such as a café, airport or school. A properly encrypted website protects data in transit, but a fake hotspot, unsafe device or look-alike sign-in page can still expose a user to risk. A network name alone does not prove that a hotspot is genuine.

### Safer connection habits
Use mobile data or a trusted network for sensitive tasks when practical. Confirm the network name with staff, turn off automatic joining, keep file sharing disabled on public networks and use websites that begin with HTTPS. Do not install a certificate or app just because a hotspot login page requests it. A VPN can protect some traffic between the device and VPN provider, but it does not make phishing safe.

### After connecting
Forget networks you no longer need and keep your phone or computer updated. If a browser warns about a certificate or an unusual sign-in page, stop and use another connection.`,
  "ai-l1": `### Meaning of artificial intelligence
Artificial intelligence (AI) is a broad field that builds computer systems able to perform tasks associated with human abilities, such as recognising patterns, generating text or assisting with decisions. Many modern systems learn statistical patterns from examples rather than following only hand-written rules.

### Data, models and output
A model is a mathematical system adjusted using data. During training it learns patterns; during use it receives an input and produces an output such as a prediction or a draft. The output is not proof that the system understands a topic or has checked facts. Training data, design choices and the prompt can all affect results.

### Use AI thoughtfully
AI can help explain a concept or brainstorm, but verify important claims with textbooks, teachers or trusted sources. Do not submit generated work as your own when school rules require original work. Never provide private personal, account or health information to a tool unless its approved use is clear.`,
  "ai-l2": `### Build a useful prompt
A prompt is the instruction or question given to an AI tool. A useful prompt states the task, gives relevant context, identifies the intended audience and describes the desired format. For example, ask for a simple explanation of a science topic for an SS1 learner, followed by one worked example and a short quiz.

### Refine in stages
Start with one clear request. If the answer is too difficult, ask for simpler language; if it is vague, request a specific example. Set boundaries such as a word limit or a list of steps. Avoid including private details that are not needed for the task.

### Judge the response
Check whether the answer followed the request, covered the key facts and used appropriate sources. A polished answer can still be wrong. Compare calculations, dates and unfamiliar claims with reliable references. Keep the final responsibility for schoolwork and decisions with the learner.`,
  "ai-l3": `### Why AI can make mistakes
Generative AI predicts likely output from patterns. It can produce an incorrect statement in confident language, invent a reference, misunderstand a question or use outdated information. These errors are sometimes called hallucinations, but they are ordinary limits of the system, not evidence that it verified a claim.

### A simple verification routine
Break the answer into claims. Check names, figures, quotations and scientific or legal statements against a textbook, official publication or teacher. Recalculate maths independently and open any cited source to confirm that it exists and supports the claim. Ask the tool to show its assumptions, but do not treat that as a substitute for checking.

### Protect people and work
Do not use AI output to make a serious health, safety or financial decision without a qualified source. Follow school rules for disclosure and originality. If you find an error, correct it and explain the reliable evidence.`,
  "ai-l4": `### AI as a work assistant
AI can help organise a task, draft a message, generate practice questions or suggest a project outline. It is most useful when a person provides a clear goal, checks the result and makes the final decisions. Treat the output as a first draft rather than an automatic finished product.

### A practical workflow
Describe the task without private details, request a structured draft, then review it for accuracy, tone and missing information. For a small business, a learner might ask for a customer-service reply or a weekly content plan, then verify every price, product detail and promise before sharing it.

### Good judgement
Do not upload customer records or confidential school work without permission. Check copyright, consent and school policies before publishing generated material. Record what you changed and keep your own skills active by explaining the result in your own words.`,
  "video-editing-l1": `### Plan a clear shot
Good video starts before recording. Decide what the viewer should learn or feel, write a short shot list and choose a location with enough light and little background noise. Clean the phone lens, charge the battery and check available storage.

### Stable framing and light
Hold the phone with both hands, use a tripod when available and avoid unnecessary zoom. Face a soft light source such as a window; direct harsh sun can create strong shadows. Keep the subject away from a bright window behind them unless a silhouette is intended. Record a short test clip and review it with sound.

### Recording choices
Use horizontal framing for many long-form video platforms and vertical framing for short-form phone feeds. Choose the orientation before filming and keep it consistent. Capture a few seconds of quiet room tone to help with editing, and ask permission before recording other people.`,
  "video-editing-l2": `### Build an edit from clips
Video editing selects and arranges recorded clips into a clear sequence. Import and organise footage first, then choose the strongest takes. Put clips in story order on a timeline, trim the beginning and end of each shot, and remove pauses that do not help the message.

### Use transitions and text with care
A straight cut is often easier to follow than a decorative transition. Add titles only when they help identify a topic or speaker; keep text large enough for a phone screen and leave it visible long enough to read. Music should not cover speech, and every track or image must be licensed or otherwise approved for use.

### Review the result
Watch the full edit once for story and once for technical issues such as abrupt cuts, missing audio or text outside the frame. Save a working project and export a copy so the edit can be revised later.`,
  "video-editing-l3": `### Why sound matters
Viewers can tolerate a simple picture more easily than speech they cannot hear. Background noise, wind, echo and low recording levels make a video difficult to understand. Before filming, move away from traffic or machinery, silence notifications and position the microphone close enough to capture the speaker clearly.

### Monitor and edit audio
Record a test and listen with headphones. Keep speech at a steady level and lower music beneath dialogue. Use noise reduction gently: heavy processing can make voices sound unnatural. If one clip is louder than another, adjust the levels between clips rather than turning everything up.

### Consent and accessibility
Ask permission before recording someone and before using their voice publicly. Add accurate captions for viewers who are deaf, hard of hearing or watching without sound. Recheck names and technical words in captions; automated transcription can make mistakes.`,
  "video-editing-l4": `### Export settings
Export converts an edit into a video file that can be shared. Resolution describes the frame dimensions: 1080p is commonly a good quality choice, while 720p creates a smaller file that may upload more easily on limited data. Frame rate should normally match the recording unless a deliberate effect is intended.

### Quality and file size
A higher bitrate usually preserves more detail but creates a larger file. Use a common format supported by the destination platform and watch the exported file from start to finish before sharing. Check that the sound is present, captions are readable and the picture is not cropped.

### Share responsibly
Use a clear file name, correct audience settings and a caption that explains the video. Get permission for people, music and images included. Keep a master copy and a project backup; remove a local copy only after confirming the upload completed.`,
  "graphic-design-l1": `### Four useful design principles
Contrast makes important items stand out; alignment creates an orderly relationship; repetition builds consistency; and proximity shows which items belong together. These principles help a viewer understand a flyer, logo or social post quickly.

### Organise the page
Start by naming the main message and the audience. Give the most important information the strongest visual emphasis, then arrange supporting details in a clear reading order. Leave enough empty space so elements do not compete. Use a grid or alignment guides to keep edges and spacing consistent.

### Improve by testing
Create a rough layout before adding decoration. Step back or view the design at phone size: the key message should still be easy to find. Ask someone in the intended audience what they notice first, then revise based on the answer.`,
  "graphic-design-l2": `### Choosing colour
Colour creates mood, hierarchy and contrast. Begin with a small palette: a main brand colour, a supporting colour and a neutral background. Check that text has enough contrast against its background; colour alone should not be the only way to distinguish a warning or category.

### Choosing type
Use one or two readable type families and a small set of sizes. A strong heading can pair with a plain body font. Reserve decorative type for a short phrase, not long paragraphs. Check that letter shapes remain clear on a low-resolution phone screen.

### Consistency and inclusion
Use the same colours and type styles for repeated elements such as headings and buttons. Preview in grayscale to see whether hierarchy still works without colour. Consider cultural meaning and audience expectations, but test rather than assuming a colour means the same thing to everyone.`,
  "graphic-design-l3": `### Designing with Canva
Canva is a design tool with templates, text, shapes and image elements. A template is a starting point, not a finished design: replace sample copy, colours and images with material appropriate to the intended audience and purpose.

### A reliable workflow
Choose the correct output size, write the key message first, then select a simple layout. Check alignment, readable type, colour contrast and safe margins. Use only photos, fonts and other assets you have permission to use. Keep the source project editable and export a copy in the format needed for print or screen.

### Final review
Open the exported image at its actual size. Correct misspellings, contact details, prices and dates before publishing. If the design advertises an offer, make sure the stated terms are accurate and clear.`,
  "graphic-design-l4": `### Start a design portfolio
A portfolio shows the kind of work a designer can deliver. Select a small group of your strongest pieces and include different formats, such as a flyer, a social post and a simple brand set. For each project, explain the brief, audience, design choices and your contribution.

### Find and serve clients
Ask local organisations or small businesses what communication problem they need solved. Agree on the deliverables, number of revisions, deadline, fee and usage rights in writing before starting. Share a clear contact method and protect customer information.

### Learn from each project
Request permission before displaying client work. Keep drafts and final files organised, ask for specific feedback and update the portfolio as your skill improves. A professional relationship depends on reliable communication and honest claims, not only attractive visuals.`,
  "data-analysis-l1": `### What counts as data
Data are recorded observations, measurements or facts. Examples include daily sales, class test scores, delivery times or rainfall readings. A question should guide what data are collected; gathering information without a purpose can waste effort and create privacy risks.

### Organise and understand it
Record where each value came from, what it measures and its unit. Check for missing entries, duplicates and impossible values. Separate categories from numerical measurements, and protect names or other personal details that are not needed for the analysis.

### From data to a question
Suppose a shop records the number of items sold each day. A useful question might be which product sold most this week. A count or total can help answer it, but it cannot explain why sales changed. Write down what the data can and cannot show before drawing a conclusion.`,
  "data-analysis-l2": `### Spreadsheet structure
A spreadsheet organises information in cells arranged into rows and columns. Put one observation in each row and one clearly named variable in each column. Keep units consistent, use a header row and avoid merging cells inside a dataset because this makes sorting and analysis harder.

### Formulas and functions
A formula begins with an equals sign and can refer to cell addresses. SUM adds values, AVERAGE calculates their arithmetic mean and COUNT counts numeric cells. Copying a formula may change cell references; use an absolute reference when a fixed input must stay constant.

### Check the result
Test formulas on a small example whose answer you can calculate by hand. Watch for text stored as a number, blank cells, incorrect ranges and division by zero. Keep the original data unchanged and do calculations in a separate area or copy.`,
  "data-analysis-l3": `### Match a chart to the question
Charts make patterns easier to see when their design fits the data. A bar chart compares categories, a line chart shows change across ordered time points, and a pie chart can show parts of a whole when there are only a few categories that sum to 100 percent.

### Label and scale honestly
Give the chart a clear title, label both axes and show units. Use a sensible scale and avoid cutting off an axis in a way that exaggerates a small difference. Choose colours with sufficient contrast and do not rely on colour alone to identify series.

### Read before explaining
Look for the largest and smallest values, overall direction and unusual points. A chart shows association or change, but does not by itself prove a cause. State the time period and source so another person can understand what the display represents.`,
  "data-analysis-l4": `### Turn analysis into a clear message
A data story connects a question, evidence and a practical conclusion. Lead with the main finding, support it with one or two clear numbers or charts, and explain what the audience should consider next. Keep background detail available but do not bury the main point.

### Explain limits
Say how the data were collected, how many records were included and what may be missing. A small or biased sample cannot represent everyone. Distinguish an observed relationship from a proven cause, and do not hide results that do not fit the preferred story.

### Report responsibly
Use plain language, define unfamiliar terms and remove personal information. A good report lets another reader check the source, method and calculation. Finish with one recommendation that follows from the evidence and name what further information would improve confidence.`,
  "mobile-dev-l1": `### Parts of a mobile app
A mobile app usually combines screens, application logic and data. The user interface (UI) displays information and controls; logic responds to actions and applies rules; data may live on the device or be requested from a server. A network connection is not always available, so important screens should handle loading and connection failures clearly.

### Follow a user action
When a person taps a button, the app receives an event, checks the input, performs an action and updates what is shown. Keep navigation predictable and make buttons large enough to tap. Ask only for device permissions that the feature actually needs and explain why they are needed.

### Plan before coding
Sketch the main screens and the path between them. Consider small screens, slow connections and accessibility. A simple, focused first version is easier to test than many unfinished features.`,
  "mobile-dev-l2": `### Cross-platform tools
Flutter and React Native are frameworks that let developers build apps for more than one mobile operating system using a shared codebase. They provide interface and development tools, but platform-specific behaviour may still need extra work. A shared codebase does not automatically make every feature identical.

### Choose a tool responsibly
Compare the languages, available libraries, performance needs, accessibility support and the team's experience. Install tools from official sources, read current documentation and check that packages are maintained. Never copy a secret key into code that ships on a phone.

### Test on devices
Screen sizes, keyboard behaviour, permissions and network conditions differ. Use an emulator for quick checks and real devices for important interactions. Record the steps to reproduce a problem and test the app after changing a dependency or target platform.`,
  "mobile-dev-l3": `### Build a first screen
A first app screen should solve one small problem. Choose a clear title, one primary action and a useful response to that action. Arrange content in a vertical flow, keep controls readable and ensure the screen still works when text is larger or the device is narrow.

### Separate data and display
Store changing values in application state rather than hard-coding the same value into several places. When a user taps a button, update the state and show the result. Give controls accessible labels and provide visible feedback when an action is successful or cannot continue.

### Test basic states
Try the initial screen, the changed screen, an empty state and any loading or error state. Ask another person to use the screen without instructions. If they cannot tell what to do next, simplify the wording and visual hierarchy.`,
  "mobile-dev-l4": `### Prepare a mobile release
Publishing an app requires a release build, accurate store listing and compliance with each store's current rules. Test the final package, app name, icon, screenshots, permissions and privacy disclosures. Remove debugging tools, test accounts and sample information that should not reach users.

### Review privacy and quality
Request the minimum device permissions needed, explain data collection clearly and protect user information. Test installation, updates, sign-in, offline states and supported screen sizes. Use a signed release package and protect signing credentials; do not share them in source code or chat.

### Maintain after release
Respond to user feedback, fix serious issues and keep dependencies supported. Store listing requirements and developer account rules can change, so consult the platform's official guidance before each release.`,
  "digital-marketing-l1": `### Identify an audience
Marketing starts with understanding who a product or service is for. Describe a real group by its needs, location, situation and barriers rather than assuming that everyone is a customer. Ask respectful questions and use existing customer feedback only when you have permission.

### Match the offer to a need
List the problem the audience wants solved and how the offer helps. Use clear language that reflects the customer's priorities. Avoid claims you cannot prove, stereotypes or promises that the business cannot fulfil.

### Choose a useful channel
Consider where the audience already looks for information: a local community, search, WhatsApp Business or another suitable channel. Start with one or two channels, record enquiries and sales, and learn before spending heavily on advertising.`,
  "digital-marketing-l2": `### Content that earns trust
Useful marketing content answers a customer's question, demonstrates a product or service, or shows credible experience. A how-to guide, a truthful before-and-after example and a review shared with permission can help people decide whether an offer suits them.

### Plan a simple message
Each post should have one main idea, a clear next step and accurate details. Use photos or video that genuinely represent the work. Label paid partnerships and obtain permission before sharing a customer's name, image or review.

### Review performance
Notice which posts lead to meaningful enquiries, not only likes. Compare similar periods and avoid drawing strong conclusions from a few interactions. Keep what is useful, improve what is unclear and stop content that misleads or annoys the audience.`,
  "digital-marketing-l3": `### WhatsApp Business basics
WhatsApp Business can help a small business present products, answer common questions and organise conversations. A catalogue should use accurate names, current prices, honest descriptions and images that represent the actual item or service.

### Customer communication
Quick replies can save time, but personalise them and respond respectfully. Set expectations about opening hours, delivery, payment and returns. Do not add people to marketing lists or groups without appropriate permission, and provide a clear way to stop promotional messages.

### Protect the account
Use the official app, enable available two-step verification and never share registration codes. Limit access to staff who need it. Keep customer details private and be alert to impersonation or payment messages that ask you to act urgently.`,
  "digital-marketing-l4": `### Measure the right results
Marketing measures should connect to a goal. Reach estimates how many people saw a message; clicks show visits; enquiries and completed sales show stronger intent or outcome. A high number of views does not automatically mean a campaign is profitable.

### Keep simple records
For each channel, record the dates, cost, audience, clicks, enquiries and sales using consistent definitions. Calculate conversion rate as completed actions divided by the relevant number of visitors or leads. Compare similar periods and note other changes that may affect results.

### Decide what to improve
If people see a post but do not click, review the message and next step. If they enquire but do not buy, examine price clarity, delivery or customer support. Protect personal data and avoid collecting information that is not needed.`,
  "fashion-l1": `### Essential tailoring tools
Common tools include a tape measure, fabric scissors, tailor's chalk, pins, needles, thread, seam ripper and an appropriate sewing machine. Use each tool for its intended purpose. Keep sharp tools closed or stored safely and keep the work area clear.

### Organise the work area
Check that the machine is stable, the needle is suitable for the fabric and the light is strong enough to see the seam. Practise on a scrap piece before sewing the garment. Keep fabric, pattern pieces and tools arranged so they do not get mixed up.

### Care and safety
Pass scissors handle-first, do not sew over pins and switch off the machine before changing a needle or clearing a jam. Follow the machine maker's instructions and ask a trained adult for help with repairs.`,
  "fashion-l2": `### Taking accurate measurements
Measurements guide garment fit. Common measurements include bust or chest, waist, hip, shoulder width, arm length and garment length. Use a flexible tape measure, keep it level and comfortably close without pulling tight. The person being measured should stand naturally and wear suitable light clothing.

### Record clearly
Write each value with its name and unit immediately. Confirm the tape's starting point and repeat any measurement that seems unusual. Record whether the measurement is body size or finished garment size; ease is extra room added for movement and style.

### Privacy and fit
Ask permission before taking measurements and keep them private. Compare them with the pattern's size chart rather than assuming a person's usual clothing size is exact. A test garment can reveal fitting changes before cutting expensive fabric.`,
  "fashion-l3": `### What a pattern does
A pattern is a plan for cutting fabric into pieces that fit together as a garment. Patterns include seam allowances, grainlines, notches and labels. Read the instructions before cutting and check whether the pattern already includes seam allowance.

### Drafting from measurements
Use accurate body measurements and a suitable drafting method for the garment. Mark construction lines lightly on paper, label every piece and add seam and hem allowances where required. Keep the grainline parallel to the fabric selvedge unless the design says otherwise.

### Test before final cutting
Check that pieces match at seams and that notches align. Make a sample from inexpensive fabric when learning a new shape. Never cut into a client's fabric before confirming measurements, pattern and approval.`,
  "fashion-l4": `### Professional finishing
Finishing turns a sewn garment into a comfortable, durable product. Press seams as the construction progresses, use a suitable temperature for the fabric and protect delicate materials with a pressing cloth. Finish raw edges so they do not fray, and check hems, fasteners and seam strength.

### Final inspection
Look at the garment from the inside and outside. Check symmetry, fit, loose threads, stains and secure closures. Try it on or use a dress form with permission. Correct problems before packing; a neat presentation supports the quality of the work.

### Care and handover
Label care instructions that suit the fabric, fold or hang the garment appropriately and keep it clean during delivery. Ask the customer to confirm fit and explain any agreed alteration or care limits.`,
  "catering-l1": `### Safe food handling
Food hygiene reduces the risk of illness. Wash hands with clean water and soap before food preparation and after handling raw ingredients, waste or money. Keep fingernails and preparation surfaces clean, cover cuts and tie back hair or use a suitable covering.

### Prevent cross-contamination
Keep raw meat, fish and eggs separate from ready-to-eat food. Use clean utensils and boards, wash and sanitise surfaces appropriately, and store food covered at safe temperatures. Do not use food from damaged packaging or serve food that has been left in unsafe conditions.

### Personal and customer safety
Keep chemicals away from food, control pests and report illness that may affect food handling. Follow local food-safety rules and seek guidance from a qualified food-safety trainer when handling high-risk foods.`,
  "catering-l2": `### Sponge cake ingredients and method
A basic sponge cake commonly uses flour, fat, sugar and eggs. Measure ingredients accurately and bring them to the temperature specified by the recipe. Creaming butter and sugar incorporates air; add eggs gradually, then fold in sifted flour gently to avoid knocking out too much air.

### Baking and checking
Prepare the tin and preheat the oven according to the recipe. Bake at the stated temperature; ovens differ, so use the recipe's time as a guide and check the centre with a clean skewer or another safe doneness test. Allow the cake to cool before removing or decorating.

### Diagnose results
A dense cake can result from overmixing, stale raising agent or incorrect measurements. Record the recipe and changes so the next batch can be compared. Follow food hygiene and protect hands from hot tins.`,
  "catering-l3": `### Small chops for events
Small chops are bite-sized savoury or sweet foods served at gatherings. Popular Nigerian examples include puff-puff, samosa, spring rolls and meat pies. Each product has its own ingredients, preparation method and safe holding needs; plan the menu around the event and the available equipment.

### Prepare consistently
Calculate portions per guest, prepare ingredients in a clean area and use consistent sizes so items cook evenly. Keep raw fillings separate from cooked food and use clean utensils. For fried items, control the heat carefully and never leave hot oil unattended.

### Serve safely
Keep hot food hot and chilled food cold, minimise time at room temperature and protect trays from dust and handling. Ask about dietary needs, label common allergens accurately and plan transport so the food remains safe.`,
  "catering-l4": `### Calculate a fair price
Selling price should cover the full cost of making and delivering an order, plus a reasonable profit. Add ingredient costs, packaging, fuel or electricity, transport, labour and a share of overheads such as equipment. Divide total batch cost by the number of saleable portions to estimate cost per portion.

### Set the offer
Research comparable local prices, but do not copy a competitor without understanding your own costs. State the quantity, size, delivery fee, payment timing and cancellation terms clearly. Keep food quality and safe handling consistent at every price point.

### Review the numbers
Record purchases, waste, sales and profit after each order. If an ingredient price changes, recalculate rather than silently reducing portion size. Keep business money and personal spending separate where possible.`,
  "makeup-l1": `### Prepare skin safely
Skin preparation supports comfortable makeup application. Begin with clean hands and a clean face; use products suited to the person's skin and check for known sensitivities. Moisturiser can help reduce dryness, while primer is optional and should be selected for the desired finish.

### Protect the client
Ask about allergies or irritation and do not apply a product to broken or infected skin. Patch-test according to the product directions when appropriate. Do not share mascara or lip products directly; use disposable applicators and sanitised tools.

### Build a base
Let skin-care products settle before applying foundation. Use a small amount first, blend evenly and add more only if needed. Remove makeup gently after the service and explain product care without making medical claims.`,
  "makeup-l2": `### Choose a foundation shade
Foundation should blend with the person's face and neck rather than appear as a separate layer. Test a few close shades along the jawline in natural or balanced light, then allow the product to settle before comparing.

### Consider finish and skin needs
Coverage, finish and formula affect how a foundation looks and feels. Ask the client about comfort, event length and preferences. Skin tone can vary across the face; use colour correction or concealer only when it serves the desired result, not to change someone's natural identity.

### Apply hygienically
Use clean brushes, sponges or disposable applicators. Blend at the jaw and hairline, check in different light and remove excess product from the neck or clothing. Obtain consent before taking or sharing before-and-after photos.`,
  "makeup-l3": `### Shape and frame the eyes
Brows frame the face. Follow the client's natural growth and requested style rather than forcing a single trend. Fill sparse areas with light strokes and choose a shade that looks natural in the available light.

### Blend eyeshadow
Apply a small amount at a time and blend the edges so there are no harsh patches. Build colour gradually, keeping a lighter shade where brightness is wanted and deeper tones where dimension is desired. Check both eyes from the front and at a comfortable distance.

### Eye-area safety
Use clean tools, avoid applying products inside the eye and stop if irritation occurs. Never share mascara wands or use products past their safe period. Ask permission before touching the client's face and explain each step.`,
  "makeup-l4": `### Clean tools prevent infection
Brushes, sponges and palettes can carry oil, skin cells and microbes between clients. Clean and disinfect tools using products and contact times suitable for the material. Allow tools to dry fully and store them in a clean, covered place.

### Single-use products
Use disposable applicators for mascara and lip products, and never put a used applicator back into shared product. Do not share products that cannot be sanitised safely. Keep clean and used tools in separate containers.

### A hygienic appointment
Wash hands before and after each client, sanitise the work surface and replace any product that is contaminated or past its safe use period. If a client develops irritation, stop the service and recommend appropriate professional advice rather than diagnosing a condition.`,
  "hair-l1": `### Understand hair texture
Hair texture describes characteristics such as curl pattern, strand thickness and density. The 4A–4C labels are a broad curl-pattern guide, not a complete measure of hair health or product needs. Two people with the same curl label can respond differently to products and styling.

### Observe before choosing a style
Ask about the client's routine, scalp comfort, past treatments and preferred maintenance level. Check the hair gently and avoid promising that one product will produce the same result for everyone. Consider length, strength, shrinkage and the time available.

### Protect the hair and scalp
Use gentle handling, avoid excessive heat and tight styles, and stop if the client feels pain or burning. Recommend a qualified health professional for persistent scalp symptoms; a stylist should not diagnose a medical condition.`,
  "hair-l2": `### Neat braiding foundations
Good braids begin with clean sections and a plan for size and direction. Detangle gently, part hair with a suitable comb and keep section sizes consistent. Prepare extensions or natural hair before starting so strands do not tangle during the service.

### Control tension
Keep braids secure but not painful. Excessive tension can stress the hairline and scalp. Ask the client regularly how the style feels, especially around the edges, and loosen or stop if there is discomfort.

### Finish and care
Secure ends without excessive heat or chemicals, clean away loose product and explain gentle maintenance. A neat style should be comfortable as well as attractive. Obtain permission before photographing or sharing the finished style.`,
  "hair-l3": `### Moisture and protection
Natural hair care aims to keep hair and scalp comfortable while limiting breakage. Cleanse when needed, condition appropriately and use a leave-in moisturiser or water-based product if it suits the person. A light oil may help seal moisture, but oil alone does not add water to dry hair.

### Reduce breakage
Detangle gently from the ends toward the roots, use a suitable comb or fingers and avoid pulling through knots. Protective styles can reduce daily handling, but they should not be too tight or kept in so long that the scalp becomes uncomfortable.

### Night care
A satin bonnet, scarf or pillowcase can reduce friction for some hair types. Choose products based on actual hair response, not a single texture label. Persistent irritation or hair loss should be referred to a qualified health professional.`,
  "hair-l4": `### Run an organised salon
A salon needs clear appointments, service descriptions, prices and time estimates. Record bookings in a secure calendar, confirm changes and leave enough time to clean tools and prepare between clients. Keep customer contact details private.

### Deliver reliable service
Ask what result the customer wants, confirm the agreed style and discuss maintenance before starting. Explain any limits honestly and get consent before using chemicals or heat. A clean work area and respectful listening build trust.

### Improve the business
Track income, product costs, appointment time and repeat bookings. Share real examples of work only with permission. Use customer feedback to improve service, and set boundaries for late arrivals, cancellations and safe working hours.`,
  "shoe-making-l1": `### Materials and their uses
Shoemaking can use leather or suitable synthetic uppers, soles, lining, adhesive, thread, fasteners and finishing materials. A last is a foot-shaped form used to shape and assemble a shoe. Select materials for the design, expected use, comfort, durability and available tools.

### Inspect before work
Check material thickness, surface defects and flexibility. Match adhesive and thread to the materials and follow manufacturer instructions. Store adhesives safely with ventilation and away from heat or children. Use eye protection and appropriate ventilation for dusty or chemical work.

### Plan the build
Sketch the design, list materials and estimate sizes before cutting. Keep a sample or record of the chosen material and finish so a replacement pair can be made consistently.`,
  "shoe-making-l2": `### Prepare a cutting pattern
A pattern transfers a shoe design into measured pieces. Draw the upper shape on paper, mark seam lines, notches and material direction, then compare the pieces with the last. Allow for seams and turnings according to the construction method.

### Test the fit of pieces
Make a paper or inexpensive-material mock-up when the design is new. Check that edges meet, left and right pieces are mirrored correctly and the opening is comfortable. Label each piece so it is not confused during assembly.

### Cut accurately and safely
Place the pattern on the material to reduce waste and align any required grain or stretch direction. Use a sharp suitable cutting tool on a protected surface, cutting away from the body. Do not cut valuable material until the pattern and size have been confirmed.`,
  "shoe-making-l3": `### Assemble the upper
The upper is the part covering the top and sides of the foot. Stitch or join its pieces in the planned order, keeping seam allowances even and checking that the pair remains symmetrical. Use thread and a needle suitable for the material.

### Lasting
Lasting shapes the upper over the last and attaches it to the insole or base. Centre the upper, align the toe and heel, and distribute tension gradually so the material does not wrinkle or stretch unevenly. Follow the adhesive instructions and allow the recommended curing time.

### Check the structure
Inspect seams, alignment and the bond before attaching the sole. Wear comfort and safe construction matter more than speed. Use the appropriate hand protection and trained supervision for unfamiliar machinery or adhesives.`,
  "shoe-making-l4": `### Finish a pair professionally
Finishing includes trimming excess material, smoothing edges, checking the sole bond, cleaning the surface and applying a suitable polish or protective treatment. Test finishing products on a small hidden area first because materials react differently.

### Quality and fit checks
Compare the pair side by side for shape, height, colour and stitching. Check that the shoe sits securely on the last and has no sharp edges or loose parts. A fitting test should be comfortable; correct pressure points before delivery.

### Sell transparently
Describe materials, care needs, size and any handmade variation honestly. Calculate material, labour and overhead costs before setting a price. Package the shoes to protect their shape and ask permission before using a customer's photo as promotion.`,
  "phone-repair-l1": `### Safety before repair
Phones contain batteries, delicate connectors and components that can be damaged by static electricity, heat or force. Identify the exact model and symptom, back up data when possible and explain the risks before opening a device.

### Isolate power
Follow the model's service instructions and disconnect the battery as soon as the approved procedure allows. Do not puncture, bend, crush or overheat a lithium battery. If a battery is swollen, hot, leaking or damaged, stop work and use an appropriate trained service and disposal route.

### Protect the device and owner
Use eye protection, an ESD-safe work area and suitable tools. Keep customer data private, obtain permission for diagnostics and never bypass a security lock or access information unrelated to the repair.`,
  "phone-repair-l2": `### Choose the correct tool
Precision screwdrivers fit small fasteners, plastic opening tools help separate cases, tweezers handle small parts and a multimeter measures electrical properties such as voltage and continuity. Use a tool that fits the component to avoid slipping or stripping screws.

### Organise the repair
Work on a clean, well-lit ESD-safe mat. Keep screws in a labelled tray in the order removed and photograph the device between stages when the owner permits it. Consult a reliable service guide for the exact model; similar-looking phones can have different layouts.

### Electrical and heat safety
Disconnect power before measuring or replacing parts. Use heat only within the model's approved procedure and protect nearby components. Do not work on a plugged-in device or use a damaged battery.`,
  "phone-repair-l3": `### Diagnose before replacing a screen
Confirm the phone model, the reported fault and whether the display, touch layer or connector may be involved. Back up data when possible and explain that opening a device can affect water resistance or warranty coverage. Use the appropriate service guide and replacement part.

### Controlled removal
Power down, isolate the battery according to the repair procedure and use controlled heat only where specified. Separate the screen gradually with a suitable tool; never force a stuck panel or insert a tool deeply near hidden cables. Disconnect fragile connectors without pulling their wires.

### Test before closing
Connect the replacement screen and test display, touch response and relevant sensors before final assembly. Replace seals only as specified and explain any remaining limitations to the owner. Stop if the battery is swollen or damaged.`,
  "phone-repair-l4": `### Diagnose a charging fault
A phone that does not charge may have a damaged cable, adapter, dirty port, worn battery, software issue or faulty charging circuit. Ask what changed and test with a known-good, compatible charger before opening the device.

### Inspect safely
Power down before inspecting the port. Use good light and a non-metal tool approved for cleaning; do not insert sharp metal objects or liquids. If the port is damaged, the battery is swollen or the device becomes hot, stop and follow a qualified repair process.

### Verify the repair
After an approved fix, test charging stability with safe equipment and monitor for abnormal heat. Record the diagnosis, parts used and warranty terms. Never promise that a repair will recover data unless recovery was specifically tested and authorised.`,
  "photography-l1": `### Work with light
Light determines brightness, colour and the shape of shadows in a photograph. Soft window light can flatter a portrait because it spreads across the face. Harsh midday sunlight creates stronger contrast; move into shade or use a diffuser when possible.

### Position the subject
Place the subject facing the light or at an angle that gives gentle dimension. Check the background for distractions and avoid bright objects that compete with the main subject. Tap to focus on the important detail and review exposure before taking many images.

### Adapt to the situation
In low light, steady the camera, use a support and avoid digital zoom. Take a test image and inspect it at full size. Ask permission before photographing people, especially children, and before publishing the image.`,
  "photography-l2": `### Compose with intention
Composition is the arrangement of subjects and space inside the frame. The rule of thirds divides the frame into a three-by-three grid; placing a subject near a line or intersection can create balance, but centring can be stronger when symmetry is the goal.

### Guide the viewer
Use leading lines, framing, foreground and background to direct attention. Leave space in the direction a person is looking or moving. Remove distracting edges by changing position rather than relying only on later cropping.

### Make a deliberate choice
Take several compositions and compare which best communicates the subject. Check the horizon, background and crop before sharing. Rules are tools, not laws: break one when the choice clearly supports the story.`,
  "photography-l3": `### Start with the camera you have
A phone camera can create strong images when the lens is clean, light is good and composition is considered. Learn focus and exposure controls first. A dedicated camera adds manual options but does not automatically improve a photograph.

### Exposure controls
ISO describes sensor sensitivity; a higher ISO helps in low light but can add visible noise. Shutter speed controls how long light reaches the sensor and affects motion blur. Aperture affects light and depth of field on cameras that provide an adjustable lens. These settings work together to control exposure.

### Practise and compare
Photograph the same subject with different settings, then note which changes affected brightness, motion and background blur. Keep original files and edit non-destructively where possible. Obtain permission before editing or sharing another person's image.`,
  "photography-l4": `### Offer a clear photography service
Before accepting a booking, ask about the event, date, location, number of hours, deliverables and intended use of the images. Explain the price, deposit, travel costs, delivery time and cancellation terms in writing.

### Prepare for the job
Check equipment, batteries, memory cards, backup options and a shot list. Arrive with enough time to identify light and key moments. Respect privacy and follow venue rules; do not promise a moment or image that cannot be guaranteed.

### Deliver and grow
Back up files promptly, select and edit consistently, then share through a private, agreed method. Ask permission before displaying client images in a portfolio. Track expenses and time so future packages are priced realistically.`,
  "barbing-l1": `### Barbering tools
Clippers remove hair at adjustable lengths, guards set a guide length, trimmers refine edges, scissors shape longer hair and combs control sections. A mirror lets the client review the result. Select tools that are clean, maintained and suited to the requested service.

### Prepare a safe station
Inspect cords, blades and guards before use. Keep the chair and floor free of loose hair, place tools on a clean surface and provide a clean cape or neck strip for each client. Keep sharp items away from the edge of the work area.

### Consult and practise
Ask what cut the client wants, confirm the length and show a reference if helpful. Practise clipper control on a mannequin or under supervision before working independently. Obtain consent before taking photographs.`,
  "barbing-l2": `### Hygiene between clients
Hair, skin cells and moisture can remain on tools after a service. Remove visible debris, then clean and disinfect reusable tools according to the product directions and local hygiene rules. Disinfectant needs the correct concentration and contact time to work.

### Separate clean and used items
Use a clean neck strip and cape for each client, wash hands between services and keep disinfected tools covered. Do not reuse disposable blades or applicators. Clean the chair, workstation and shared surfaces regularly.

### Protect clients and workers
Do not work over an open wound or suspected infection. Use a fresh blade where required and dispose of sharps in an appropriate container. If skin irritation or injury occurs, stop, explain what happened and follow safe first-aid procedures.`,
  "barbing-l3": `### Build a blended fade
A fade gradually changes hair length from shorter near the lower sides and back to longer above. Begin by choosing the desired height and using a longer guard to establish the upper guide. Work with shorter guards below, then blend the visible transition lines using controlled movements.

### Use the mirror and light
Keep the head position steady and check both sides often. Use a mirror to compare symmetry and avoid removing too much hair at once. A trimmer defines edges, but should not irritate skin or create an unintended sharp line.

### Practise safely
Work slowly, clean tools between clients and ask the client to review the shape. A fade takes practice; use a mannequin or qualified supervision while learning.`,
  "barbing-l4": `### Good customer care
Begin by greeting the client and listening to the requested style, length and any concerns. Repeat the plan in your own words before cutting. If a request is unclear, use a reference image with permission and agree on what is achievable.

### Communicate during the service
Explain major steps, check comfort and keep the client covered appropriately. Do not mock a person's appearance or pressure them into an extra service. Show the result in a mirror and invite specific feedback before the final clean-up.

### Build trust over time
Keep appointment and pricing information clear, maintain hygiene and handle complaints respectfully. Ask permission before storing contact information or posting a photo. Reliable service and honest communication encourage repeat visits.`,
};