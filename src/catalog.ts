export const vision = {
  slug:'galaxy-s27-vision',
  image:'vision-front-back',
  name:'Galaxy S27 Vision',
  line:'A flagship built around the shutter.',
  finish:'Titanium Bronze',
  tone:'#bb885f',
  display:'6.8″ QHD+',
  camera:'200 MP main',
  zoom:'5× optical',
  battery:'5,300 mAh',
  weight:'219 g',
  depth:'8.8 mm',
  storage:['512 GB','1 TB'],
  pen:'—',
  chip:'Galaxy X1 Pro',
  price:1399,
};

export const heritage = {
  slug:'galaxy-heritage',
  image:'heritage-studio',
  name:'Galaxy Heritage',
  line:'A book-fold phone with a third display.',
  finish:'Jade Titanium',
  tone:'#8daca0',
  display:'8.1″ inner OLED',
  camera:'50 MP main',
  zoom:'3× optical',
  battery:'5,200 mAh',
  weight:'237 g',
  depth:'12.1 mm folded',
  storage:['512 GB','1 TB'],
  pen:'—',
  chip:'Galaxy X1 Pro',
  price:1799,
};

export const heritageDisplays = [
  {name:'Cover', size:'6.2″', image:heritage.slug, alt:'Closed Galaxy Heritage with its jade cover display facing forward', copy:'Check a message or start a note with one hand. Unfold to keep working on the larger canvas.'},
  {name:'Canvas', size:'8.1″', image:'heritage-canvas', alt:'Unfolded Galaxy Heritage with a continuous inner display across the hinge', copy:'Open a second app alongside the first. App Pair keeps your note visible as you reference another pane.'},
  {name:'Glance', size:'2.4″', image:'heritage-rear', alt:'Close-up of the small rear Glance display beneath the camera lenses', copy:'Put the phone face down and see media controls or the next event on a small, separate rear screen.'},
] as const;

// Use the same signature render in every model preview.
export const edge = {slug:'galaxy-s27-edge', image:'galaxy-s27-edge', name:'Galaxy S27 Edge', line:'A flagship drawn thinner.', finish:'Dusk Blue', tone:'#8d9fbc', display:'6.7″ QHD+', camera:'200 MP main', zoom:'2× sensor crop', battery:'4,400 mAh', weight:'162 g', depth:'5.8 mm', storage:['256 GB','512 GB'], pen:'—', chip:'Galaxy X1', price:1099};
export const ultra = {slug:'galaxy-s27-ultra', image:'ultra-titanium', name:'Galaxy S27 Ultra', line:'The full Galaxy experience.', finish:'Titanium Violet', tone:'#a58bd9', display:'6.9″ QHD+', camera:'200 MP main', zoom:'5× optical', battery:'5,500 mAh', weight:'216 g', depth:'8.0 mm', storage:['256 GB','512 GB','1 TB'], pen:'Built-in', chip:'Galaxy X1 Pro', price:1299};

export const models = [
  {slug:'galaxy-s27', image:'galaxy-s27', name:'Galaxy S27', line:'Flagship power, pocket size.', finish:'Graphite', tone:'#626778', display:'6.3″ FHD+', camera:'50 MP main', zoom:'3× optical', battery:'4,300 mAh', weight:'168 g', depth:'7.1 mm', storage:['256 GB','512 GB'], pen:'—', chip:'Galaxy X1', price:849},
  {slug:'galaxy-s27-plus', image:'galaxy-s27-plus', name:'Galaxy S27+', line:'More space for everything.', finish:'Glacier Silver', tone:'#a5adba', display:'6.7″ QHD+', camera:'50 MP main', zoom:'3× optical', battery:'5,000 mAh', weight:'192 g', depth:'7.4 mm', storage:['256 GB','512 GB'], pen:'—', chip:'Galaxy X1', price:999},
  edge,
  ultra,
  vision,
  heritage,
];

export const finishes = [
  {name:'Titanium Violet', color:'#ac97d3', hue:'#4c336c', background:'#181023'},
  {name:'Graphite', color:'#606372', hue:'#282b38', background:'#12141a'},
  {name:'Glacier Silver', color:'#c2c8d4', hue:'#697487', background:'#171b24'},
  {name:'Dusk Blue', color:'#829bc5', hue:'#364d77', background:'#10182b'},
  {name:'Titanium Bronze', color:'#bb885f', hue:'#744d3a', background:'#1e130f'},
  {name:heritage.finish, color:'#8daca0', hue:'#3e5950', background:'#131c18'},
];

export const sections: [string, string[]][] = [
  ['Overview',['home','series','find-your-galaxy','galaxy-s27','galaxy-s27-plus','galaxy-s27-edge','galaxy-s27-ultra',vision.slug,heritage.slug,'compare']],
  ['Hardware',['design','finishes','display','performance','battery']],
  ['Camera',['camera','nightography','space-zoom','video','gallery']],
  ['Galaxy AI',['galaxy-ai','now-brief','writing-assist','live-translate','photo-assist']],
  ['One UI',['one-ui','one-ui-lab','security','ecosystem']],
  ['Launch',['launch','studio','galaxy-advisor','my-galaxy','galaxy-labs','faq','directory']],
];

// A feature's headline, introduction, art direction, key details and next pages.
type Story = [string, string, string, string, [string, string][], string[]];

export const stories: Record<string, Story> = {
  design: ['Industrial design','Familiar shape. Finer details.','A satin finish, softened corners and isolated lens rings give each S27 its own profile while keeping the family unmistakable.','design', [['Satin finish','A lightly brushed texture catches light across the back, leaving the camera glass and polished lens rims distinct.'],['One-handed balance','The compact S27 keeps its display within reach. The Edge spreads the same design language across a 5.8 mm body.'],['A place for the S Pen','Ultra’s flat lower edge gives its integrated pen a flush home beside the speaker and USB-C port.']],['finishes','galaxy-s27-edge','galaxy-s27-ultra']],
  display: ['Display','More picture. Less glare.','A low-reflection AMOLED concept display keeps maps, photos and notes legible as lighting changes.','display',[['1–120 Hz adaptive refresh','The screen can refresh more often as you scroll and slow down when you’re reading a static page.'],['Room for two apps','Edge, Plus and Ultra pair QHD+ resolution with space for a reference and a working document side by side.'],['Evening comfort','A scheduled warmer tint and a lower brightness floor are designed for reading in dim rooms.']],['one-ui','battery','compare']],
  performance: ['Performance','Designed for the long edit.','The proposed Galaxy X1 platform gives editing, multitasking and local AI their own paths through the same device.','chip',[['Galaxy X1 Pro','The Ultra concept pairs dedicated neural processing with a larger thermal spreader for sustained workloads.'],['Edit on the move','Trim a timeline, grade a clip and prepare a smaller export directly from the phone.'],['Work across apps','Keep a browser and a notes pane available while reviewing a draft, then switch layouts as you need.']],['video','galaxy-ai','compare']],
  battery: ['Battery','More room between charges.','Larger cells on Plus and Ultra support long sessions. Edge uses a slimmer stacked cell sized for its profile.','battery',[['4,300–5,500 mAh','Four proposed capacities match the frame size and design goals of each model.'],['Charge protection','An optional charge limit is designed for days when the phone sits on a desk charger.'],['Battery routines','Schedule battery saver or activate it automatically at a level you choose.']],['ecosystem','performance','compare']],
  camera: ['Camera system','Follow the light.','A 200 MP main-camera concept on Ultra and Edge gives photographers the option to crop after the moment has passed. Ultra adds a dedicated 5× optical lens.','camera',[['200 MP main sensor','Choose a high-resolution still when the scene is steady and the light is good.'],['5× optical on Ultra','Frame a more distant subject through dedicated optics with less need for a heavy crop.'],['A steady first frame','The concept combines optical stabilization and short exposures to keep more usable frames in motion.']],['nightography','space-zoom','gallery']],
  nightography: ['Nightography','Stay out after dark.','From the last streetlight to the first stars, Nightography explores how to preserve the color and mood of a low-light scene.','night',[['Multiple short exposures','Combine several frames to reduce noise while keeping the scene recognizably dark.'],['A steady moment','A capture indicator shows when the exposure sequence is complete.'],['Night editing','Fine-tune shadows and highlights separately to keep street lights and reflections under control.']],['gallery','camera','video']],
  'space-zoom': ['Space Zoom','Go closer, thoughtfully.','A dedicated 5× lens on Ultra brings distant details into the frame. Higher levels crop into the image for compositions where reach matters most.','camera',[['Optical at 5×','Use Ultra’s telephoto lens for portraits, architecture and wildlife at a distance.'],['Hybrid framing','Higher zoom levels combine the available lens output with digital cropping and processing.'],['Zoom preview','A wide viewfinder inset helps you keep track of the larger scene while framing a tight shot.']],['galaxy-s27-ultra','gallery','camera']],
  video: ['Pro video','Keep the scene moving.','Plan a shot, lock its exposure and edit the clip on the same screen. The Ultra concept includes controls for more demanding mobile shoots.','night',[['4K at 120 fps','The proposed Ultra slow-motion mode gives fast-moving subjects more frames to work with.'],['10-bit log','A flat color profile preserves flexibility when grading footage later.'],['Manual audio','Watch input levels while framing an interview or adjust them when the environment changes.']],['performance','gallery','camera']],
  'galaxy-ai': ['Galaxy AI','Helpful at the right moment.','One UI 9.6 brings proposed AI tools to the places people already write, plan, edit and translate.','ai',[['Now Brief','Review an example morning brief or switch to the evening view.'],['Writing Assist','See how the same message changes across concise, friendly and formal tones.'],['Photo Assist','Compare an original scene with an example of a warmer finish.']],['now-brief','writing-assist','photo-assist']],
  'now-brief': ['Galaxy AI · Now Brief','A little context for what’s next.','A glanceable brief pulls together the moments you choose to see, from the first meeting to the end of the day.','ai',[['At a glance','A short card can pair an upcoming appointment with the time to leave.'],['Choose the sources','Enable calendar, weather and activity separately in the proposed personalization settings.'],['Ready when you are','Morning and evening layouts emphasize different information. Try the sample schedules below.']],['galaxy-ai','one-ui-lab','security']],
  'writing-assist': ['Galaxy AI · Writing Assist','Keep your meaning. Find the tone.','Draft a note once and explore a shorter, warmer or more formal version. The example lets you review a rewrite before using it.','ai',[['Tone controls','Switch between styles with one tap and compare each result with the source draft.'],['Review before sending','A draft remains editable until you choose to share it.'],['Built for everyday notes','Use the feature when replying to a team message, following up on a plan or writing a short reminder.']],['live-translate','galaxy-ai','security']],
  'live-translate': ['Galaxy AI · Live Translate','Keep the conversation going.','Live Translate imagines a paired transcript that keeps the original phrase and its translation in view.','ai',[['Two readable tracks','Read the source phrase and translation side by side in a conversation.'],['Downloadable packs','Store a language pack ahead of a trip so common phrases can be available offline.'],['A quick check','Switch between sample languages to see how a travel question could appear.']],['writing-assist','galaxy-ai','one-ui']],
  'photo-assist': ['Galaxy AI · Photo Assist','Let the scene set the tone.','A proposed editing workflow previews changes alongside the original before saving a new version.','night',[['Preview first','Drag the divider in the sample to compare the original with a warmer color treatment.'],['Keep the capture','The concept saves an alternate version alongside the original photograph.'],['Make one change at a time','Preview light and color separately so it is easier to decide what works for the frame.']],['camera','gallery','galaxy-ai']],
  'one-ui': ['Software · One UI 9.6','A calmer Galaxy.','A concept for the next generation of One UI. The interface puts everyday controls closer to your thumb and gives each screen a clearer focus.','ui',[['Focus home','Tidy app groups and a compact overview of what is next, with room for your wallpaper.'],['Quick panel','Use larger touch targets for brightness, connectivity and Focus mode.'],['Context you can control','Select which signals appear in Now Brief and which apps can use them.']],['one-ui-lab','now-brief','security']],
  security: ['Privacy & security','See what you’ve shared.','The privacy concept groups device permissions and AI controls so it’s easier to find and review a decision later.','ai',[['Local processing preference','Choose device-side processing for supported tasks where the proposed models can run locally.'],['Permission review','Review which apps accessed the camera, microphone or location from one recent activity view.'],['Private files','Place selected files behind a separate unlock in a protected space on the device.']],['one-ui','galaxy-ai','ecosystem']],
  ecosystem: ['Galaxy ecosystem','Pick up from here.','The S27 family imagines quieter handoffs between your phone, earbuds, watch and laptop.','design',[['A photo on your laptop','Select a nearby compatible device when exporting a gallery selection.'],['A call in your earbuds','Move audio from the speaker to your paired earbuds when you take a call.'],['A workout on your watch','Review a finished session on the phone while the watch goes back to its home screen.']],['one-ui','battery','studio']],
};

export const labels: Record<string, string> = {
  'find-your-galaxy':'Galaxy Finder',
  'galaxy-labs':'Galaxy Labs',
  'galaxy-advisor':'Galaxy Advisor',
  'my-galaxy':'My Galaxy',
  home:'Home',series:'S27 Series',compare:'Compare',finishes:'Finishes',camera:'Camera',nightography:'Nightography','space-zoom':'Space Zoom',video:'Pro Video',gallery:'Gallery','live-translate':'Live Translate','photo-assist':'Photo Assist','one-ui':'One UI Web OS','one-ui-lab':'One UI Lab',launch:'Launch Experience',studio:'Design Studio',faq:'FAQ',directory:'Explore All',security:'Privacy & Security',ecosystem:'Ecosystem',...Object.fromEntries(models.map(model=>[model.slug, model.name])),
};

export const pageName = (slug: string) => labels[slug] ?? stories[slug]?.[0].split(' · ').at(-1) ?? slug;
export const routes = sections.flatMap(([,pages])=>pages);
export const path = (slug: string) => slug === 'home' ? '/' : `/${slug}/`;

export function comparisonPath(first: string, second: string) {
  return `/compare/?${new URLSearchParams({model:first, against:second})}`;
}
