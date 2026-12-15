type Entry = {title: string; copy: string; page?: string};
type Guide = {title: string; entries: Entry[]};

export const deviceGuides: Record<string, Guide> = {
  'galaxy-s27': {title:'The Galaxy for everyday carry', entries:[
    {title:'A smaller canvas', copy:'The 6.3-inch display is the smallest in the S27 lineup. Pick it for one-handed replies and quick checks. Move up to Plus if you regularly read with two apps side by side.', page:'display'},
    {title:'A lens for portraits', copy:'Use the 50 MP main camera for groups and the dedicated 3× lens when you have room to step back and want a tighter frame.', page:'camera'},
  ]},
  'galaxy-s27-plus': {title:'More room for split-screen work', entries:[
    {title:'A practical move up from S27', copy:'The 6.7-inch QHD+ display makes more room for a calendar and a message draft. Its 192 g frame is 24 g heavier than the compact S27 concept.', page:'display'},
    {title:'The same reach, a larger cell', copy:'Plus keeps the standard model’s dedicated 3× lens and raises proposed battery capacity to 5,000 mAh. It is the middle choice if screen space matters more than an integrated pen.', page:'battery'},
  ]},
  'galaxy-s27-edge': {title:'What goes into a 5.8 mm phone', entries:[
    {title:'The portability trade-off', copy:'Edge keeps a 6.7-inch display at 162 g. Its proposed battery is 600 mAh smaller than Plus, so the thinner design comes with less capacity on paper.', page:'battery'},
    {title:'Main-camera crop', copy:'Edge’s 2× framing uses the center of the 200 MP main sensor. Choose Plus if you prefer a dedicated 3× lens, or Ultra if you need the reach of dedicated 5× optics.', page:'space-zoom'},
  ]},
  'galaxy-s27-ultra': {title:'From capture to markup', entries:[
    {title:'Choose the lens before the shot', copy:'Start with the main camera for a wide view. Switch to the dedicated 5× telephoto for details across a room or across the street. The two lenses give you different starting compositions.', page:'camera'},
    {title:'Review on the phone', copy:'Bring up a photo on the 6.9-inch display and use the integrated S Pen to mark the crop, flag a highlight or jot down an edit before exporting.', page:'photo-assist'},
  ]},
  'galaxy-s27-vision': {title:'What the Capture Key changes', entries:[
    {title:'Keep a stable grip', copy:'Use the physical key while holding the phone sideways. A half-press locks your chosen focus and a full press takes the shot, leaving your thumb free for framing adjustments.', page:'camera'},
    {title:'Pick between Vision and Ultra', copy:'Both concepts offer dedicated 5× optics. Vision puts a two-stage shutter under your finger. Ultra pairs its larger 6.9-inch display with a built-in S Pen for review and markup.', page:'galaxy-s27-ultra'},
  ]},
  'galaxy-heritage': {title:'How the displays work together', entries:[
    {title:'Start on Cover, continue on Canvas', copy:'Type a note on the outer screen while the phone is closed. Open the hinge and keep the same draft beside a calendar. The demo carries the note across those two layouts.', page:'one-ui'},
    {title:'Leave the main screens idle', copy:'Glance is a separate rear display for short updates and media controls while Heritage is face down. Turn the phone over for a full app, or unfold it when you need a second pane.', page:'now-brief'},
  ]},
};

export const featureGuides: Record<string, Guide> = {
  design:{title:'What the frame changes',entries:[
    {title:'Grip and reach',copy:'A compact body shortens the distance from your thumb to the far edge. A thinner, wider phone can feel lighter in a pocket while still requiring two hands for some controls.',page:'galaxy-s27-edge'},
    {title:'Finish and hardware',copy:'The portfolio uses satin surfaces so the lens rings, buttons and pen opening are easy to pick out. The gallery includes full-device views and separate close-ups of the hardware.',page:'gallery'},
  ]},
  display:{title:'Read the display specs',entries:[
    {title:'Resolution and refresh rate',copy:'QHD+ describes how many pixels the panel has. Refresh rate describes how frequently it updates. A higher rate can make scrolling look smoother, while a still page gives the device a chance to refresh less often.',page:'battery'},
    {title:'More space for two apps',copy:'Use one side for the source and the other for your working note. Heritage opens to a larger canvas for this arrangement. On a narrower screen, a single app leaves more room for each line.',page:'galaxy-heritage'},
  ]},
  performance:{title:'Follow a mobile edit',entries:[
    {title:'Start with the source',copy:'Import a short clip, find a clean start and end point, then trim before adding color or effects. A smaller timeline is easier to review before the full export.',page:'video'},
    {title:'Sustained work',copy:'Long exports and repeated edits can keep the processor busy for longer than opening an app. The proposed thermal spreader is meant to move that heat away from the chip. The concept has no benchmark results.',page:'battery'},
  ]},
  battery:{title:'Read capacity in context',entries:[
    {title:'Capacity and runtime',copy:'mAh measures charge capacity. Screen brightness, weak signal and heavy workloads change how quickly a phone uses that charge, so two phones with the same capacity can have different runtimes.',page:'compare'},
    {title:'Set a routine around your day',copy:'Use a charge limit when the phone spends most of the day plugged in. Set a battery-saver threshold for travel, where charging opportunities and signal strength vary.',page:'ecosystem'},
  ]},
  camera:{title:'How to read the camera system',entries:[
    {title:'The main sensor',copy:'Use high resolution when the subject is steady and detail matters. For movement or dim light, favor the standard capture mode and use the high-resolution option when the scene allows.',page:'nightography'},
    {title:'Optical reach and crop',copy:'A dedicated telephoto lens gives a tighter starting frame. A sensor crop uses the middle of a wider image. Compare which method your chosen concept uses before deciding how much reach you need.',page:'space-zoom'},
  ]},
  nightography:{title:'A night-photo workflow',entries:[
    {title:'Find a stable frame',copy:'Brace the phone, leave room for bright highlights, and keep the frame steady until the capture indicator finishes. A moving subject may shift between the short exposures.',page:'camera'},
    {title:'Review reflections and highlights',copy:'Check bright lamps before raising the shadows. Small adjustments can reveal detail in the pavement while keeping the darker areas recognizably night-time.',page:'photo-assist'},
  ]},
  'space-zoom':{title:'What each zoom step shows',entries:[
    {title:'Keep the scene in view',copy:'Start at 1× to locate your subject and decide which surroundings belong in the shot. Go tighter only after you know what you want to keep.',page:'camera'},
    {title:'Use the wide frame as a reference',copy:'The demo enlarges one illustrative image so you can compare compositions. On the Ultra concept, the dedicated 5× lens is a separate optical starting point.',page:'galaxy-s27-ultra'},
  ]},
  video:{title:'A shot from setup to export',entries:[
    {title:'Pick a frame rate for the final cut',copy:'Use the higher frame-rate concept mode when you plan to slow a moment down. For a quiet dialogue scene, choose your output frame rate first and check that the audio is clear.',page:'camera'},
    {title:'Grade before you share',copy:'Log footage looks flat until it is graded. Check exposure and white balance, adjust color on the timeline, then watch the export once for clipped highlights or distracting audio.',page:'performance'},
  ]},
  'galaxy-ai':{title:'Choose a tool by the job',entries:[
    {title:'Plan and write',copy:'Use Now Brief to scan a sample day. In Writing Assist, compare the rewrite against the original and verify dates, times and requests before sending it.',page:'writing-assist'},
    {title:'Translate and review',copy:'Keep the source line visible when checking a translation. For a photo, compare the edit with the original so you can judge warm highlights and shadows separately.',page:'live-translate'},
  ]},
  'now-brief':{title:'A brief for different moments',entries:[
    {title:'Morning',copy:'The sample puts the weather, your first meeting and your departure time together. Use it to decide whether to leave earlier or take something with you.'},
    {title:'Evening',copy:'The evening sample looks ahead to tomorrow’s first appointment. The concept lets you choose which sources contribute to the brief.',page:'security'},
  ]},
  'writing-assist':{title:'Review the rewrite',entries:[
    {title:'Keep the facts fixed',copy:'Check the meeting time and the reason for moving it against the original. Choosing a friendlier or more formal tone should leave both details intact.'},
    {title:'Choose for the audience',copy:'Use concise for someone who already knows the situation. The friendly and formal examples show how much context and courtesy you can add while keeping the same request.'},
  ]},
  'live-translate':{title:'Read both sides of the conversation',entries:[
    {title:'Keep the source nearby',copy:'The original phrase and its translation appear together. For a place name, number or time, check the original before acting on the translation.'},
    {title:'Prepare for limited connectivity',copy:'The concept describes downloadable language packs for travel. The browser demo uses a fixed sentence and four supplied translations.',page:'security'},
  ]},
  'photo-assist':{title:'Review the edit in order',entries:[
    {title:'Compare at the same framing',copy:'Drag the divider across the mountains and sky. Look at both the brightest part of the aurora and the dark shoreline before deciding how much color to keep.'},
    {title:'Keep a clean original',copy:'The concept stores edited variants beside the original. This lets you make a second treatment later without applying it on top of a previous change.',page:'gallery'},
  ]},
  'one-ui':{title:'Find your way around the simulator',entries:[
    {title:'From the lock screen',copy:'Swipe up to reach the home screen. Swipe down from the top to explore Quick Panel and use the controls in the live Web OS.'},
    {title:'From one screen to three',copy:'Try the Heritage demo to move a note between Cover and Canvas or switch to rear Glance for media controls. It illustrates the multi-display part of this project’s software concept.',page:'galaxy-heritage'},
  ]},
  security:{title:'Decide what each app can use',entries:[
    {title:'Review a recent permission',copy:'If a microphone or camera was used, check the activity view to see which app requested it. Keep the permission for features you need, and remove it when the app has no reason to use it.'},
    {title:'Choose where processing runs',copy:'The concept exposes a local-processing preference for supported tasks. Some features may need a service connection, so the setting belongs close to the tool that uses it.',page:'galaxy-ai'},
  ]},
  ecosystem:{title:'Follow a handoff',entries:[
    {title:'Move the result you chose',copy:'Select an edited photo and choose a nearby compatible laptop. The handoff starts with one explicit selection rather than sharing the entire gallery.',page:'photo-assist'},
    {title:'Return to the original task',copy:'Route a call to paired earbuds, then return to the screen you were using. The proposed handoff keeps the active app available while the audio destination changes.',page:'one-ui'},
  ]},
};
