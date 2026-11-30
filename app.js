// ==================== EXERCISE DATABASE ====================
const EXERCISES = [
  // Swings
  { id:'kb_swing', name:'Kettlebell Swing', category:'swing', equipment:'kettlebell', difficulty:'beginner',
    primary:['glutes','hamstrings'], secondary:['core','lower_back','shoulders','forearms'],
    desc:'The hinge, not the squat — drive your hips back explosively then snap them forward to send the bell floating to chest height. Glutes and hamstrings do the heavy lifting while your core locks everything in place.' },
  { id:'kb_swing_1h', name:'One-Hand Swing', category:'swing', equipment:'kettlebell', difficulty:'intermediate',
    primary:['glutes','hamstrings'], secondary:['core','lower_back','shoulders','forearms','obliques'],
    desc:'Same hip-hinge power as the two-hand swing, but now one arm holds the bell while the other fights to keep your torso from spiraling. Your obliques and lats quietly pick up a second job.' },
  { id:'kb_swing_alt', name:'Alternating Swing', category:'swing', equipment:'kettlebell', difficulty:'intermediate',
    primary:['glutes','hamstrings'], secondary:['core','lower_back','shoulders','forearms'],
    desc:'At the top of each swing you hand the bell off mid-air like a hot potato — sounds casual, but your grip, core, and shoulders are working every single pass.' },

  // Squats
  { id:'kb_goblet', name:'Goblet Squat', category:'squat', equipment:'kettlebell', difficulty:'beginner',
    primary:['quads','glutes'], secondary:['core','hamstrings'],
    desc:'Hold the bell by the horns at chest height and squat until your elbows graze your inner thighs. The front-loaded weight pulls you forward, so your core works overtime just to keep you upright.' },
  { id:'kb_sumo', name:'Sumo Squat', category:'squat', equipment:'kettlebell', difficulty:'beginner',
    primary:['quads','glutes','hip_flexors'], secondary:['core','hamstrings'],
    desc:'Wide stance, toes out, bell hanging between your legs — then sit straight down like royalty. The extra hip width recruits more inner thigh and glute than a standard squat.' },
  { id:'kb_cossack', name:'Cossack Squat', category:'squat', equipment:'kettlebell', difficulty:'advanced',
    primary:['quads','glutes','hip_flexors'], secondary:['core','hamstrings','calves'],
    desc:'A side-to-side squat that takes your hips somewhere they\'ve likely never been — one leg drops deep while the other extends straight. Demands serious hip flexor and adductor range of motion, and will expose every tightness you\'ve been ignoring.' },
  { id:'kb_front_squat', name:'Front Rack Squat', category:'squat', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','glutes'], secondary:['core','shoulders','traps'],
    desc:'The bell rests on your forearm in the rack position, meaning your shoulder and upper back must stay vertical the entire squat or the bell wins. Legs and core, plus a crash course in positional strength.' },

  // Presses
  { id:'kb_press', name:'Overhead Press', category:'press', equipment:'kettlebell', difficulty:'intermediate',
    primary:['shoulders','triceps'], secondary:['core','chest'],
    desc:'From the rack, press the bell straight overhead until your arm is locked out and your bicep brushes your ear. The shoulder complex drives the lift while your core braces to keep any back arch from sneaking in.' },
  { id:'kb_push_press', name:'Push Press', category:'press', equipment:'kettlebell', difficulty:'intermediate',
    primary:['shoulders','triceps','quads'], secondary:['core','glutes'],
    desc:'A slight leg dip loads the drive, then your legs punch upward to give the bell a head start — your shoulders finish the job overhead. More weight than a strict press, same finishing position.' },
  { id:'kb_floor_press', name:'Floor Press', category:'press', equipment:'kettlebell', difficulty:'beginner',
    primary:['chest','triceps'], secondary:['shoulders'],
    desc:'The floor\'s built-in stop removes the bottom stretch of a bench press, forcing your triceps and chest to work from a dead start. Easier on the shoulders too, since your elbows can\'t drop below parallel.' },
  { id:'kb_bottoms_up', name:'Bottoms-Up Press', category:'press', equipment:'kettlebell', difficulty:'advanced',
    primary:['shoulders','forearms'], secondary:['core','triceps'],
    desc:'The bell is flipped upside down and balanced on your fist — press it overhead without dropping it. Your wrist, forearm, and rotator cuff scramble to stabilize the load the entire way up.' },

  // Pulls / Rows
  { id:'kb_row', name:'Single-Arm Row', category:'pull', equipment:'kettlebell', difficulty:'beginner',
    primary:['lats','biceps'], secondary:['core','forearms','traps'],
    desc:'Brace on a bench or your thigh, then pull the bell from full arm extension to your hip. Your lat is the prime mover; your bicep and forearm are happy passengers.' },
  { id:'kb_gorilla_row', name:'Gorilla Row', category:'pull', equipment:'kettlebell', difficulty:'intermediate',
    primary:['lats','biceps'], secondary:['core','forearms','traps','lower_back'],
    desc:'Both bells on the floor in a wide hip hinge — row one while the other anchors you, then switch. The alternating rhythm creates a constant anti-rotation demand that standard rows never touch.' },
  { id:'kb_high_pull', name:'High Pull', category:'pull', equipment:'kettlebell', difficulty:'intermediate',
    primary:['shoulders','traps','hamstrings'], secondary:['glutes','core','biceps','forearms'],
    desc:'Explode the bell out of a swing and redirect the momentum upward, driving your elbow high past your ear. Traps and posterior shoulder get a power stimulus that standard rows simply can\'t deliver.' },
  { id:'kb_upright_row', name:'Upright Row', category:'pull', equipment:'kettlebell', difficulty:'beginner',
    primary:['shoulders','traps'], secondary:['biceps','forearms'],
    desc:'Pull the bell straight up along your body until your elbows reach shoulder height. Your mid-deltoids and upper traps feel every inch — keep your wrists below your elbows throughout.' },

  // Core
  { id:'kb_turkish', name:'Turkish Get-Up', category:'core', equipment:'kettlebell', difficulty:'advanced',
    primary:['core','shoulders'], secondary:['glutes','quads','triceps','hip_flexors','obliques'],
    desc:'The world\'s longest single rep — from flat on your back to standing with the bell overhead, then every step reversed. Every joint, stabilizer, and balance reflex you own gets tested before you set it down.' },
  { id:'kb_windmill', name:'Windmill', category:'core', equipment:'kettlebell', difficulty:'intermediate',
    primary:['obliques','shoulders'], secondary:['hamstrings','hip_flexors','core'],
    desc:'Hold the bell overhead and hinge sideways until your free hand touches the floor while the bell stays locked above you. Your obliques, rotator cuff, and hamstrings negotiate a three-way deal the whole way down.' },
  { id:'kb_halo', name:'Halo', category:'core', equipment:'kettlebell', difficulty:'beginner',
    primary:['shoulders','core'], secondary:['triceps','forearms'],
    desc:'Circle the bell slowly around your head while keeping your torso completely still. Your shoulders and core work in constant opposition to keep the rotation smooth and controlled.' },
  { id:'kb_russian_twist', name:'Russian Twist (KB)', category:'core', equipment:'kettlebell', difficulty:'beginner',
    primary:['obliques','abs'], secondary:['hip_flexors'],
    desc:'Feet off the floor if you dare, torso tilted back, swinging the bell side to side past each hip. Your obliques are doing most of the work; your hip flexors are just complaining about it.' },
  { id:'kb_pullover', name:'KB Pullover', category:'core', equipment:'kettlebell', difficulty:'intermediate',
    primary:['lats','abs'], secondary:['chest','triceps'],
    desc:'Lie flat and arc the bell from your chest up over your head toward the floor, then pull it back. Your lats get a full stretch-to-contraction sweep while your abs fight to keep your lower back from leaving the mat.' },
  { id:'kb_figure8', name:'Figure 8', category:'core', equipment:'kettlebell', difficulty:'intermediate',
    primary:['core','obliques'], secondary:['forearms','quads','glutes'],
    desc:'Pass the bell between and around your legs in a continuous figure-8 pattern while staying in a deep hip hinge. Your core and obliques brace the whole time while your forearms question every life choice.' },

  // Carries
  { id:'kb_farmer', name:'Farmer Carry', category:'carry', equipment:'kettlebell', difficulty:'beginner',
    primary:['forearms','traps'], secondary:['core','shoulders','calves'],
    desc:'Pick up heavy bells and walk. Your grip, traps, and core are bracing for every step while your gait tries not to look like a penguin. One of the best bang-for-your-time full-body exercises there is.' },
  { id:'kb_rack_carry', name:'Rack Carry', category:'carry', equipment:'kettlebell', difficulty:'intermediate',
    primary:['core','shoulders'], secondary:['forearms','biceps','calves'],
    desc:'Bell resting on your forearm in the rack position as you walk — your core fights lateral tilt on every step and your shoulder stabilizes the load at chest height. Your calves also do more than they expected.' },
  { id:'kb_overhead_carry', name:'Overhead Carry', category:'carry', equipment:'kettlebell', difficulty:'intermediate',
    primary:['shoulders','core'], secondary:['triceps','forearms','calves','traps'],
    desc:'Walk with the bell locked overhead and arm straight. Your rotator cuff, core, and glutes team up to keep the bell from drifting and your spine from folding with every step.' },
  { id:'kb_suitcase', name:'Suitcase Carry', category:'carry', equipment:'kettlebell', difficulty:'beginner',
    primary:['obliques','forearms'], secondary:['core','traps','calves'],
    desc:'One bell at your side like an actual suitcase — except you\'re not allowed to lean toward it. Your obliques on the unloaded side work hard to keep your torso upright the entire walk.' },

  // Complexes / Dynamic
  { id:'kb_clean', name:'Kettlebell Clean', category:'complex', equipment:'kettlebell', difficulty:'intermediate',
    primary:['hamstrings','glutes','forearms'], secondary:['core','biceps','shoulders','traps'],
    desc:'Swing the bell and guide it into the rack position in one smooth arc — no banging the forearm. Your hips snap forward first, then your arm redirects the momentum into a clean, quiet catch.' },
  { id:'kb_snatch', name:'Kettlebell Snatch', category:'complex', equipment:'kettlebell', difficulty:'advanced',
    primary:['shoulders','hamstrings','glutes'], secondary:['core','traps','forearms','quads'],
    desc:'The bell travels from below your hips to a locked-out position overhead in one fluid motion. Ballistic, technical, and humbling until the timing clicks — then it\'s the most satisfying rep in kettlebell training.' },
  { id:'kb_clean_press', name:'Clean & Press', category:'complex', equipment:'kettlebell', difficulty:'intermediate',
    primary:['shoulders','hamstrings','glutes'], secondary:['core','triceps','forearms','traps'],
    desc:'Hip drive delivers the bell to the rack, then your shoulder takes it the rest of the way overhead in one continuous sequence. Two movements, one tempo, every muscle involved.' },
  { id:'kb_thruster', name:'Thruster', category:'complex', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','shoulders','glutes'], secondary:['core','triceps','hamstrings'],
    desc:'Squat with the bell at your shoulder, then use the upward leg drive to launch it overhead without pausing between squat and press. Your lungs will file a formal complaint around rep 6.' },
  { id:'kb_lunge', name:'KB Lunge', category:'complex', equipment:'kettlebell', difficulty:'beginner',
    primary:['quads','glutes'], secondary:['hamstrings','core','calves'],
    desc:'Step forward into a deep lunge with the bell at your side or in the rack. One quad gets the bulk of the burn on the way down; your glute powers the push back to standing.' },
  { id:'kb_deadlift', name:'KB Deadlift', category:'complex', equipment:'kettlebell', difficulty:'beginner',
    primary:['hamstrings','glutes','lower_back'], secondary:['core','forearms','quads'],
    desc:'Hinge at the hips, grip the bell on the floor, then drive through your heels until your hips lock out fully. Your hamstrings and glutes are the engine; your lower back is bracing, not lifting.' },
  { id:'kb_single_dl', name:'Single-Leg Deadlift', category:'complex', equipment:'kettlebell', difficulty:'intermediate',
    primary:['hamstrings','glutes'], secondary:['core','lower_back','calves'],
    desc:'Stand on one leg, hinge forward with the bell hanging, and let your free leg float behind as a counterbalance. Every small balance stabilizer on the standing leg works overtime to keep you from tipping.' },

  // Mat / Bodyweight
  { id:'mat_plank', name:'Plank', category:'mat', equipment:'mat', difficulty:'beginner',
    primary:['abs','core'], secondary:['shoulders','glutes'],
    desc:'Hold a rigid push-up position without moving — sounds easy until thirty seconds in. Your abs, obliques, and glutes co-contract to keep your spine from sagging like a hammock.' },
  { id:'mat_side_plank', name:'Side Plank', category:'mat', equipment:'mat', difficulty:'beginner',
    primary:['obliques'], secondary:['shoulders','core','hip_flexors'],
    desc:'Balance on one forearm and the side of one foot, body rigid. Your obliques are working at a steep mechanical disadvantage — one of the most effective lateral core exercises per second of effort.' },
  { id:'mat_hollow', name:'Hollow Body Hold', category:'mat', equipment:'mat', difficulty:'intermediate',
    primary:['abs','hip_flexors'], secondary:['core'],
    desc:'Lie on your back, lower back pressed into the floor, arms overhead, legs just above it — and hold. Gymnasts build their entire strength foundation from this position; you\'ll feel why.' },
  { id:'mat_deadbug', name:'Dead Bug', category:'mat', equipment:'mat', difficulty:'beginner',
    primary:['abs','core'], secondary:['hip_flexors'],
    desc:'On your back, extend opposite arm and leg while keeping your lower back pinned to the floor — then switch. Anti-extension core training at its most sneaky; looks easy, exposes every weakness.' },
  { id:'mat_glute_bridge', name:'Glute Bridge', category:'mat', equipment:'mat', difficulty:'beginner',
    primary:['glutes'], secondary:['hamstrings','core'],
    desc:'Lie on your back, feet flat, and drive your hips to the ceiling until your knees, hips, and shoulders form a straight line. Your glutes do the work; your hamstrings assist; your hip flexors finally take a break.' },
  { id:'mat_bird_dog', name:'Bird Dog', category:'mat', equipment:'mat', difficulty:'beginner',
    primary:['core','lower_back'], secondary:['glutes','shoulders'],
    desc:'From hands and knees, extend your opposite arm and leg without rotating your hips. A masterclass in anti-rotation and spinal stability — your lower back holds everything level while your shoulder and glute do the reaching.' },
  { id:'mat_mountain_climber', name:'Mountain Climbers', category:'mat', equipment:'mat', difficulty:'beginner',
    primary:['core','hip_flexors'], secondary:['shoulders','quads','calves'],
    desc:'Start in a plank and drive your knees toward your chest in rapid alternation. Your hip flexors and core are scrambling, your shoulders are holding the plank, and your cardio system shows up uninvited.' },
  { id:'mat_superman', name:'Superman Hold', category:'mat', equipment:'mat', difficulty:'beginner',
    primary:['lower_back','glutes'], secondary:['hamstrings','traps'],
    desc:'Lie face-down and lift your arms, chest, and legs off the floor simultaneously. Your posterior chain — lower back, glutes, and hamstrings — contracts hard to fight gravity from every direction.' },

  // Legs (additional)
  { id:'kb_split_squat', name:'Split Squat', category:'squat', equipment:'kettlebell', difficulty:'beginner',
    primary:['quads','glutes'], secondary:['hamstrings','core'],
    desc:'One foot forward, one back, lower until your rear knee nearly touches the floor. The stationary stance removes balance from the equation so your front quad and glute have no excuses.' },
  { id:'kb_lateral_lunge', name:'Lateral Lunge', category:'squat', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','glutes','hip_flexors'], secondary:['hamstrings','core'],
    desc:'Step out wide to one side and drop into a single-leg squat, keeping the other leg straight. Your inner thighs and hip flexors stretch at the bottom while your glute powers the push back to center.' },
  { id:'kb_step_up', name:'Step-Up', category:'squat', equipment:'kettlebell', difficulty:'beginner',
    primary:['quads','glutes'], secondary:['hamstrings','calves','core'],
    desc:'Drive through your heel on an elevated surface to lift yourself up. Whichever leg is on the box owns the entire rep — quad, glute, and hamstring doing full unilateral duty with no help from the back foot.' },
  { id:'kb_curtsy_lunge', name:'Curtsy Lunge', category:'squat', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','glutes'], secondary:['hip_flexors','core'],
    desc:'Step one foot diagonally behind you and lower into a lunge — like a curtsy, but heavier and far less graceful. The cross-behind pattern shifts emphasis to the outer glute and hip abductors in a way standard lunges miss.' },
  { id:'kb_bulgarian_split', name:'Bulgarian Split Squat', category:'squat', equipment:'kettlebell', difficulty:'advanced',
    primary:['quads','glutes'], secondary:['hamstrings','core','calves'],
    desc:'Rear foot elevated on a bench, front foot forward, lower until your front thigh is parallel. The elevated rear leg amplifies the stretch and the demand on your front quad and glute — and there\'s nowhere to hide.' },
  { id:'kb_squat_jump', name:'Squat Jump (KB)', category:'squat', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','glutes','calves'], secondary:['hamstrings','core'],
    desc:'Squat down then explode into a jump, landing softly and cycling straight back down. Your quads and calves generate the power; your landing absorbs the impact through your whole lower chain; your lungs log the overtime.' },
  { id:'kb_pistol_squat', name:'Pistol Squat', category:'squat', equipment:'kettlebell', difficulty:'advanced',
    primary:['quads','glutes','hip_flexors'], secondary:['hamstrings','calves','core'],
    desc:'A one-legged squat all the way to the floor and back up with the other leg extended forward. Demands quad strength, hip flexor flexibility, ankle mobility, and enough balance to make your ego check the mirror.' },
  { id:'kb_calf_raise', name:'Calf Raise (KB)', category:'squat', equipment:'kettlebell', difficulty:'beginner',
    primary:['calves'], secondary:['quads'],
    desc:'Stand with bells at your sides and rise onto your toes as high as possible, then lower with control. The added load forces your gastrocnemius and soleus to work through a fuller range than bodyweight alone.' },

  // Arms
  { id:'kb_bicep_curl', name:'KB Bicep Curl', category:'arms', equipment:'kettlebell', difficulty:'beginner',
    primary:['biceps'], secondary:['forearms'],
    desc:'The classic — bell hanging from your grip, curl it to your shoulder and lower with control. The offset center of mass creates a different moment arm than a dumbbell, making the bottom half noticeably harder.' },
  { id:'kb_tricep_ext', name:'KB Tricep Extension', category:'arms', equipment:'kettlebell', difficulty:'beginner',
    primary:['triceps'], secondary:['shoulders'],
    desc:'Hold the bell overhead by the handle and lower it behind your head, then press back up. Your long head of the tricep gets the full stretch at the bottom — an angle barbells and cables struggle to replicate.' },
  { id:'kb_crush_curl', name:'Crush Curl', category:'arms', equipment:'kettlebell', difficulty:'intermediate',
    primary:['biceps','forearms'], secondary:['chest'],
    desc:'Hold the bell by its sides and squeeze hard throughout the curl. The constant lateral press engages your pecs while your biceps and forearms handle the curl — two muscles taxed for the price of one movement.' },
  { id:'kb_skull_crusher', name:'KB Skull Crusher', category:'arms', equipment:'kettlebell', difficulty:'intermediate',
    primary:['triceps'], secondary:['chest','shoulders'],
    desc:'Lie on your back, press the bell over your face and lower it toward your forehead by bending only at the elbows. Triceps get a deep stretch at the bottom; the name is just motivation to maintain control.' },
  { id:'kb_hammer_curl', name:'Hammer Curl (KB)', category:'arms', equipment:'kettlebell', difficulty:'beginner',
    primary:['biceps','forearms'], secondary:[],
    desc:'Curl with a neutral (thumb-up) grip instead of supinated — hits your brachialis and forearm extensors more than a standard curl and builds the kind of arm thickness that looks earned.' },

  // Chest (additional)
  { id:'kb_sa_floor_press', name:'Single-Arm Floor Press', category:'press', equipment:'kettlebell', difficulty:'intermediate',
    primary:['chest','triceps'], secondary:['shoulders','core'],
    desc:'One bell, one arm pressing from the floor — the uneven load forces your core to resist rotation the entire set. Your chest and tricep do the pressing while your obliques do the stabilizing.' },
  { id:'kb_push_up', name:'KB Push-Up', category:'press', equipment:'kettlebell', difficulty:'beginner',
    primary:['chest','triceps'], secondary:['shoulders','core'],
    desc:'Hands on the kettlebell handles raises you slightly off the floor for added range of motion. The rounded handles also recruit more shoulder stabilizer activation than flat-hand push-ups.' },
  { id:'kb_chest_fly', name:'KB Chest Fly', category:'press', equipment:'kettlebell', difficulty:'intermediate',
    primary:['chest'], secondary:['shoulders'],
    desc:'Lie flat and arc the bells from overhead down to shoulder level with a slight elbow bend. Your pecs are under a full stretch at the bottom — the same reason bodybuilders love cables for this movement.' },
  { id:'kb_close_grip_press', name:'Close-Grip Floor Press', category:'press', equipment:'kettlebell', difficulty:'intermediate',
    primary:['triceps','chest'], secondary:['shoulders'],
    desc:'Press two bells with hands close together and elbows tucked — your triceps handle more of the load than a wide-grip press. Clean movement for building pressing strength without stressing the shoulders.' },

  // Shoulders (additional)
  { id:'kb_lateral_raise', name:'Lateral Raise', category:'press', equipment:'kettlebell', difficulty:'beginner',
    primary:['shoulders'], secondary:['traps'],
    desc:'Arms slightly bent, raise the bells out to shoulder height and lower with control. Your medial deltoid drives the movement — the tempo on the descent is where the real work happens.' },
  { id:'kb_front_raise', name:'Front Raise', category:'press', equipment:'kettlebell', difficulty:'beginner',
    primary:['shoulders'], secondary:['chest','core'],
    desc:'Raise the bell straight in front of you to shoulder height and lower with control. Your anterior deltoid is the engine here — it\'s a smaller muscle and will remind you of that fact around rep 10.' },
  { id:'kb_arnold_press', name:'Arnold Press', category:'press', equipment:'kettlebell', difficulty:'intermediate',
    primary:['shoulders','triceps'], secondary:['chest','core'],
    desc:'Start with bells in front of your shoulders palms facing you, then rotate palms outward as you press overhead. The rotation recruits the front and medial deltoid before the standard press portion even begins.' },
  { id:'kb_shrug', name:'KB Shrug', category:'pull', equipment:'kettlebell', difficulty:'beginner',
    primary:['traps'], secondary:['shoulders','forearms'],
    desc:'Bells at your sides, elevate your shoulders straight up toward your ears then lower slowly. The traps run from your neck to your mid-spine and this is the most direct way to load them.' },
  { id:'kb_reverse_fly', name:'Bent-Over Reverse Fly', category:'pull', equipment:'kettlebell', difficulty:'intermediate',
    primary:['shoulders','traps'], secondary:['lats','core'],
    desc:'Hinged forward with bells hanging, raise both arms out to your sides until they reach shoulder height. Your rear deltoids and lower traps are the target — the muscles most people never train and everyone can tell they don\'t.' },

  // Back (additional)
  { id:'kb_renegade_row', name:'Renegade Row', category:'pull', equipment:'kettlebell', difficulty:'advanced',
    primary:['lats','core'], secondary:['biceps','forearms','shoulders'],
    desc:'Push-up position with a bell under each hand, row one while the other keeps you planted. Your core fights rotation with every pull — think of it as a plank that also rows.' },
  { id:'kb_bent_row', name:'KB Bent-Over Row', category:'pull', equipment:'kettlebell', difficulty:'beginner',
    primary:['lats','traps'], secondary:['biceps','forearms','lower_back'],
    desc:'Hinge forward, bells hanging, and row both to your hips simultaneously. A bilateral row that loads the lats and middle traps hard — keeping your back flat throughout is 80% of the exercise.' },

  // Core / Abs (additional)
  { id:'kb_sit_up', name:'KB Sit-Up', category:'core', equipment:'kettlebell', difficulty:'beginner',
    primary:['abs'], secondary:['hip_flexors'],
    desc:'Hold the bell at your chest or extend it overhead as you sit up from flat. The added load shifts your balance point and recruits the abs differently than bodyweight alone.' },
  { id:'kb_side_bend', name:'KB Side Bend', category:'core', equipment:'kettlebell', difficulty:'beginner',
    primary:['obliques'], secondary:['core'],
    desc:'Bell in one hand at your side, hinge laterally toward it then return. Your obliques on the opposite side are the active movers — and one side always works harder, so choose load accordingly.' },
  { id:'kb_plank_pull', name:'Plank Pull-Through', category:'core', equipment:'kettlebell', difficulty:'intermediate',
    primary:['core','obliques'], secondary:['shoulders','lats'],
    desc:'In a plank, reach under your body to drag the bell from one side to the other. Your core and obliques resist the rotation caused by each pull while your shoulders hold the plank — anti-rotation training with arms.' },
  { id:'kb_woodchop', name:'KB Woodchop', category:'core', equipment:'kettlebell', difficulty:'intermediate',
    primary:['obliques','core'], secondary:['shoulders','glutes'],
    desc:'A diagonal movement from one hip up to the opposite shoulder, mimicking a chopping arc. Your obliques generate the rotation; your shoulders and glutes add power at the endpoints.' },
  { id:'kb_leg_raise', name:'KB Leg Raise', category:'core', equipment:'kettlebell', difficulty:'intermediate',
    primary:['abs','hip_flexors'], secondary:['core'],
    desc:'Lying on your back with the bell above your chest for counterbalance, raise your straight legs to vertical and lower with control. Your abs must resist the pull of your legs through the entire descent.' },
  { id:'kb_v_up', name:'KB V-Up', category:'core', equipment:'kettlebell', difficulty:'advanced',
    primary:['abs','hip_flexors'], secondary:['core'],
    desc:'Lie flat then simultaneously raise your straight legs and your arms holding the bell toward each other, meeting in the middle. Both hip flexors and abs contract maximally with no rest at the bottom.' },
  { id:'kb_plank_drag', name:'Plank Drag', category:'core', equipment:'kettlebell', difficulty:'intermediate',
    primary:['core','obliques'], secondary:['shoulders'],
    desc:'In a high plank, drag the bell across the floor from one side to the other, reaching under your body with the opposite arm. A slow, deliberate anti-rotation challenge with a taxing reach component.' },
  { id:'kb_crunch', name:'KB Crunch', category:'core', equipment:'kettlebell', difficulty:'beginner',
    primary:['abs'], secondary:['core'],
    desc:'Hold the bell at your chest and perform a classic crunch — upper back off the floor, lower back stays down. The added load creates resistance at the top where bodyweight crunches typically go slack.' },

  // Cardio / Conditioning
  { id:'kb_swing_high', name:'KB Swing (High Rep)', category:'cardio', equipment:'kettlebell', difficulty:'beginner',
    primary:['glutes','hamstrings'], secondary:['core','shoulders','forearms'],
    desc:'Everything you know from the regular swing, done for long sets that turn your posterior chain into a furnace. High-rep swings are conditioning as much as strength — your heart rate will confirm this.' },
  { id:'kb_burpee', name:'KB Burpee', category:'cardio', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','chest','core'], secondary:['shoulders','triceps','glutes'],
    desc:'A standard burpee but you land with hands on the kettlebell handles and add a push-up at the bottom. Six movements per rep — squat, jump back, push-up, jump forward, clean, jump up — no mercy.' },
  { id:'kb_man_maker', name:'Man Maker', category:'cardio', equipment:'kettlebell', difficulty:'advanced',
    primary:['shoulders','chest','quads'], secondary:['core','triceps','lats'],
    desc:'Row, row, push-up, clean, thruster — all in one continuous rep with no rest between movements. Named appropriately; leaves absolutely nothing on the table.' },
  { id:'kb_long_cycle', name:'Long Cycle', category:'cardio', equipment:'kettlebell', difficulty:'advanced',
    primary:['shoulders','hamstrings','glutes'], secondary:['core','triceps','quads'],
    desc:'Clean and jerk in continuous competition-style reps for time or volume. The benchmark of kettlebell sport endurance — you\'re performing two ballistic movements back-to-back without setting the bell down.' },
  { id:'kb_half_snatch', name:'Half Snatch', category:'cardio', equipment:'kettlebell', difficulty:'intermediate',
    primary:['shoulders','hamstrings'], secondary:['glutes','core','forearms'],
    desc:'Like a full snatch but the bell is lowered back to the rack position instead of swinging down. More shoulder work than the full snatch, less technique — a solid bridge between the clean and the full snatch.' },
  { id:'kb_jump_squat', name:'KB Jump Squat', category:'cardio', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','glutes','calves'], secondary:['core','hamstrings'],
    desc:'Hold the bell at your chest, squat to parallel, then explode off the floor. Your quads and calves generate the power; the landing absorbs through your whole lower chain; and your lungs log the overtime.' },

  // Full Body / Complexes (additional)
  { id:'kb_clean_jerk', name:'Clean & Jerk', category:'complex', equipment:'kettlebell', difficulty:'advanced',
    primary:['shoulders','hamstrings','glutes'], secondary:['core','triceps','quads'],
    desc:'Clean the bell to the rack then drive it overhead with a leg dip and aggressive lockout. The complete expression of lower-body power transferred to overhead strength — the gold standard in kettlebell sport.' },
  { id:'kb_jerk', name:'KB Jerk', category:'complex', equipment:'kettlebell', difficulty:'advanced',
    primary:['shoulders','triceps'], secondary:['core','quads','glutes'],
    desc:'Start from the rack and use two leg dips to drive the bell overhead with maximum efficiency. The timing of the double dip is everything — your legs generate the power so your shoulder barely has to press.' },
  { id:'kb_bent_press', name:'Bent Press', category:'complex', equipment:'kettlebell', difficulty:'advanced',
    primary:['shoulders','obliques'], secondary:['triceps','lats','core'],
    desc:'Hold the bell overhead and corkscrew your torso sideways until you\'re nearly horizontal, then stand back up. Your obliques, lat, and shoulder work a long diagonal that you simply won\'t feel anywhere else.' },
  { id:'kb_double_clean', name:'Double Clean', category:'complex', equipment:'kettlebell', difficulty:'advanced',
    primary:['hamstrings','glutes','forearms'], secondary:['core','biceps','traps'],
    desc:'Two bells simultaneously cleaned to the rack position — twice the grip demand, twice the hip snap, twice the coordination challenge. Your forearms develop an opinion immediately.' },
  { id:'kb_tactical_lunge', name:'Tactical Lunge', category:'complex', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','glutes'], secondary:['hamstrings','core','shoulders'],
    desc:'A lunge combined with a kettlebell pass — the bell passes between your legs as you step through. Requires timing, core control, and lower-body strength simultaneously, with a grip penalty for losing the rhythm.' },
  { id:'kb_deck_squat', name:'Deck Squat', category:'complex', equipment:'kettlebell', difficulty:'advanced',
    primary:['quads','glutes','core'], secondary:['hamstrings','hip_flexors'],
    desc:'Squat all the way down until you roll back onto your spine, then use momentum and leg drive to roll back up to standing. Your quads fire maximally from a full squat-to-stand and your core controls every inch of the roll.' },
  { id:'kb_squat_press', name:'Squat to Press', category:'complex', equipment:'kettlebell', difficulty:'intermediate',
    primary:['quads','glutes','shoulders'], secondary:['core','triceps'],
    desc:'Squat down with the bell at your shoulder, then drive upward and let your leg power flow directly into a shoulder press overhead. The full kinetic chain from feet to fist in one smooth transition.' },

  // Slam Ball
  { id:'sb_overhead_slam', name:'Overhead Slam', category:'cardio', equipment:'slam_ball', difficulty:'beginner',
    primary:['shoulders','core'], secondary:['lats','quads','glutes'],
    desc:'Raise the ball overhead then throw it at the floor as hard as possible. Your shoulders and core load on the way up; the entire front-to-back chain explodes on the way down — pure power with a very satisfying impact.' },
  { id:'sb_rotational_slam', name:'Rotational Slam', category:'cardio', equipment:'slam_ball', difficulty:'intermediate',
    primary:['obliques','core'], secondary:['shoulders','glutes'],
    desc:'Rotate to one side to load, then drive the ball into the floor with a full-body rotational throw. Your obliques and core generate the force; your shoulders execute the slam; the ground receives all of it.' },
  { id:'sb_squat_slam', name:'Squat to Slam', category:'complex', equipment:'slam_ball', difficulty:'intermediate',
    primary:['quads','glutes','shoulders'], secondary:['core','hamstrings'],
    desc:'Squat down with the ball, then explode up and slam it overhead into the floor in one continuous sequence. Combines the power of a hip drive with the aggression of an overhead throw — legs and upper body seamlessly linked.' },
  { id:'sb_wall_ball', name:'Wall Ball', category:'cardio', equipment:'slam_ball', difficulty:'beginner',
    primary:['quads','shoulders'], secondary:['glutes','core','calves'],
    desc:'Squat down with the ball, then drive up and throw it to a target on the wall — catch and repeat without pause. Your legs load the throw, your shoulders release it, and the cycle keeps your heart rate elevated the entire set.' },
  { id:'sb_russian_twist', name:'SB Russian Twist', category:'core', equipment:'slam_ball', difficulty:'beginner',
    primary:['obliques','abs'], secondary:['hip_flexors','core'],
    desc:'The density of a slam ball makes each rotation meaningfully heavier than a bodyweight twist. Obliques and abs drive the rotation while your hip flexors stabilize — harder than it looks, which is the whole point.' },

  // Medicine Ball
  { id:'mb_russian_twist', name:'MB Russian Twist', category:'core', equipment:'medicine_ball', difficulty:'beginner',
    primary:['obliques','abs'], secondary:['hip_flexors'],
    desc:'Sit with feet elevated, ball at your chest, and rotate side to side through your full range. The density of a medicine ball lets you hold the load away from your body, increasing the lever arm and the demand on your obliques.' },
  { id:'mb_woodchop', name:'MB Wood Chop', category:'core', equipment:'medicine_ball', difficulty:'intermediate',
    primary:['obliques','core'], secondary:['shoulders','glutes'],
    desc:'Drive the ball diagonally from hip level to the opposite shoulder in a chopping arc. Obliques generate the rotation; shoulders deliver the ball — more controlled than a slam ball but more dynamic than a dumbbell.' },
  { id:'mb_chest_pass', name:'MB Chest Pass', category:'press', equipment:'medicine_ball', difficulty:'beginner',
    primary:['chest','triceps'], secondary:['shoulders','core'],
    desc:'Explosively pass the ball from your chest from a standing or kneeling position. Your pecs, triceps, and shoulders generate the throw — a ballistic pressing movement that trains power you can\'t get from a slow bench press.' },
  { id:'mb_squat', name:'MB Squat', category:'squat', equipment:'medicine_ball', difficulty:'beginner',
    primary:['quads','glutes'], secondary:['core','hamstrings'],
    desc:'Hold the ball at chest height and squat to parallel. The front load keeps your torso upright and your quads honest — great for teaching squat mechanics and an effective weighted variation in its own right.' },
  { id:'mb_crunch', name:'MB Crunch', category:'core', equipment:'medicine_ball', difficulty:'beginner',
    primary:['abs'], secondary:['core','hip_flexors'],
    desc:'Hold the ball overhead or at your chest as you crunch up. The weight shifts the moment arm and increases the load on your upper abs throughout the movement — more honest than a bodyweight crunch by a fair margin.' },
];

const MUSCLE_NAMES = {
  chest:'Chest', shoulders:'Shoulders', abs:'Abs', obliques:'Obliques',
  biceps:'Biceps', triceps:'Triceps', forearms:'Forearms', quads:'Quads',
  hamstrings:'Hamstrings', glutes:'Glutes', calves:'Calves', hip_flexors:'Hip Flexors',
  lats:'Lats', traps:'Traps', lower_back:'Lower Back', core:'Core'
};

const MUSCLE_TO_SVG = {
  chest: ['front-chest-l','front-chest-r'],
  shoulders: ['front-shoulder-l','front-shoulder-r','back-reardelt-l','back-reardelt-r'],
  abs: ['front-abs'],
  obliques: ['front-oblique-l','front-oblique-r'],
  biceps: ['front-bicep-l','front-bicep-r'],
  triceps: ['back-tricep-l','back-tricep-r'],
  forearms: ['front-forearm-l','front-forearm-r','back-forearm-l','back-forearm-r'],
  quads: ['front-quad-l','front-quad-r'],
  hamstrings: ['back-ham-l','back-ham-r'],
  glutes: ['back-glute-l','back-glute-r'],
  calves: ['front-calf-l','front-calf-r','back-calf-l','back-calf-r'],
  hip_flexors: ['front-hipflexor-l','front-hipflexor-r'],
  lats: ['back-lat-l','back-lat-r'],
  traps: ['back-traps','back-traps-r'],
  lower_back: ['back-lowerback'],
  core: ['front-abs']
};


const GEAR_ICONS = {
  kettlebell: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="22" r="8"/><path d="M11 16 L11 12 Q11 8 16 8 Q21 8 21 12 L21 16"/></svg>`,
  mat: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="13" r="3"/><line x1="8" y1="14" x2="28" y2="14"/><line x1="11" y1="14" x2="11" y2="22"/><line x1="16" y1="14" x2="16" y2="22"/><line x1="28" y1="14" x2="28" y2="22"/><rect x="3" y="22" width="26" height="3" rx="1.5"/></svg>`,
  slam_ball: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="19" cy="19" r="11"/><line x1="3" y1="2" x2="8" y2="7"/><line x1="1" y1="7" x2="7" y2="13"/><line x1="1" y1="12" x2="6" y2="17"/></svg>`,
  medicine_ball: `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="16" cy="16" r="12"/><path d="M10 6 Q16 14 22 6"/><path d="M10 26 Q16 18 22 26"/></svg>`,
};

const WEEKLY_WORKOUTS = [
  { name:'Full Body Blitz', focus:'Full Body', duration:20,
    exercises:[{id:'kb_swing',sets:3,reps:'12'},{id:'kb_goblet',sets:3,reps:'10'},{id:'kb_press',sets:3,reps:'8'},{id:'kb_row',sets:3,reps:'10'},{id:'mat_plank',sets:3,reps:'30s'}] },
  { name:'Posterior Power', focus:'Posterior Chain', duration:20,
    exercises:[{id:'kb_deadlift',sets:4,reps:'8'},{id:'kb_swing',sets:3,reps:'15'},{id:'kb_bent_row',sets:3,reps:'10'},{id:'mat_glute_bridge',sets:3,reps:'15'},{id:'kb_farmer',sets:3,reps:'40s'}] },
  { name:'Upper Body Strength', focus:'Upper Body', duration:25,
    exercises:[{id:'kb_press',sets:4,reps:'8'},{id:'kb_row',sets:4,reps:'10'},{id:'kb_floor_press',sets:3,reps:'10'},{id:'kb_bicep_curl',sets:3,reps:'12'},{id:'kb_tricep_ext',sets:3,reps:'12'},{id:'kb_shrug',sets:3,reps:'15'}] },
  { name:'Leg Day', focus:'Lower Body', duration:25,
    exercises:[{id:'kb_goblet',sets:4,reps:'12'},{id:'kb_deadlift',sets:3,reps:'10'},{id:'kb_lunge',sets:3,reps:'10'},{id:'kb_split_squat',sets:3,reps:'10'},{id:'mat_glute_bridge',sets:3,reps:'15'},{id:'kb_calf_raise',sets:3,reps:'20'}] },
  { name:'Core Crusher', focus:'Core', duration:20,
    exercises:[{id:'kb_turkish',sets:2,reps:'3'},{id:'mat_plank',sets:3,reps:'45s'},{id:'kb_russian_twist',sets:3,reps:'20'},{id:'kb_woodchop',sets:3,reps:'10'},{id:'kb_windmill',sets:3,reps:'8'}] },
  { name:'Conditioning Circuit', focus:'Conditioning', duration:20,
    exercises:[{id:'kb_swing',sets:4,reps:'20'},{id:'kb_goblet',sets:3,reps:'15'},{id:'kb_clean',sets:3,reps:'8'},{id:'kb_thruster',sets:3,reps:'8'},{id:'kb_burpee',sets:3,reps:'10'}] },
  { name:'Strength & Flow', focus:'Full Body', duration:30,
    exercises:[{id:'kb_clean_press',sets:3,reps:'6'},{id:'kb_deadlift',sets:4,reps:'6'},{id:'kb_gorilla_row',sets:3,reps:'10'},{id:'kb_goblet',sets:3,reps:'10'},{id:'kb_swing',sets:3,reps:'15'},{id:'mat_bird_dog',sets:3,reps:'10'}] },
  { name:'Carry & Stabilize', focus:'Carries & Core', duration:20,
    exercises:[{id:'kb_farmer',sets:3,reps:'40s'},{id:'kb_rack_carry',sets:3,reps:'30s'},{id:'kb_overhead_carry',sets:3,reps:'20s'},{id:'kb_suitcase',sets:3,reps:'30s'},{id:'mat_plank',sets:3,reps:'45s'}] },
  { name:'Swing & Snatch', focus:'Posterior Chain', duration:25,
    exercises:[{id:'kb_swing',sets:4,reps:'15'},{id:'kb_swing_1h',sets:3,reps:'10'},{id:'kb_snatch',sets:3,reps:'5'},{id:'kb_deadlift',sets:3,reps:'8'},{id:'mat_glute_bridge',sets:3,reps:'15'}] },
  { name:'Press & Pull', focus:'Upper Body', duration:25,
    exercises:[{id:'kb_press',sets:4,reps:'8'},{id:'kb_renegade_row',sets:3,reps:'8'},{id:'kb_push_press',sets:3,reps:'8'},{id:'kb_high_pull',sets:3,reps:'10'},{id:'kb_tricep_ext',sets:3,reps:'12'}] },
  { name:'Hip Hinge Focus', focus:'Posterior Chain', duration:20,
    exercises:[{id:'kb_deadlift',sets:4,reps:'8'},{id:'kb_single_dl',sets:3,reps:'8'},{id:'kb_swing',sets:3,reps:'15'},{id:'kb_gorilla_row',sets:3,reps:'10'},{id:'mat_superman',sets:3,reps:'10'}] },
  { name:'Squat Variations', focus:'Lower Body', duration:25,
    exercises:[{id:'kb_goblet',sets:4,reps:'12'},{id:'kb_front_squat',sets:3,reps:'8'},{id:'kb_split_squat',sets:3,reps:'10'},{id:'kb_bulgarian_split',sets:3,reps:'8'},{id:'kb_cossack',sets:2,reps:'8'}] },
];

// ==================== STRETCH MODE ====================
// Curated stretch library. hold = seconds; perSide = held on each side (Left then Right).
const STRETCHES = [
  { id:'neck_release',    name:'Neck Release',          target:'Neck',        perSide:true,  hold:20, cue:'Ear toward shoulder, let the opposite arm hang heavy.' },
  { id:'shoulder_rolls',  name:'Shoulder Rolls',        target:'Shoulders',   perSide:false, hold:20, cue:'Big slow circles — forward, then back.' },
  { id:'cross_shoulder',  name:'Cross-Body Shoulder',   target:'Shoulders',   perSide:true,  hold:30, cue:'Draw the arm across your chest and hug it in.' },
  { id:'chest_opener',    name:'Doorway Chest Opener',  target:'Chest',       perSide:false, hold:30, cue:'Forearms on the frame, step through, lift the chest.' },
  { id:'cat_cow',         name:'Cat-Cow',               target:'Spine',       perSide:false, hold:30, cue:'Flow between rounding and arching with your breath.' },
  { id:'child_pose',      name:"Child's Pose",          target:'Lower Back',  perSide:false, hold:40, cue:'Hips to heels, arms long, breathe into your back.' },
  { id:'thread_needle',   name:'Thread the Needle',     target:'Upper Back',  perSide:true,  hold:30, cue:'Reach one arm under, let the shoulder melt down.' },
  { id:'seated_twist',    name:'Seated Spinal Twist',   target:'Obliques',    perSide:true,  hold:30, cue:'Sit tall and rotate from the ribs, not the neck.' },
  { id:'lat_reach',       name:'Side-Body Lat Reach',   target:'Lats',        perSide:true,  hold:30, cue:'Reach overhead and lean — lengthen the whole side.' },
  { id:'std_hamstring',   name:'Standing Hamstring Fold',target:'Hamstrings', perSide:false, hold:30, cue:'Hinge at the hips, soft knees, let the head hang.' },
  { id:'figure4',         name:'Figure-4 Glute',        target:'Glutes',      perSide:true,  hold:30, cue:'Ankle over the opposite knee, sink the hips back.' },
  { id:'kneel_hipflexor', name:'Kneeling Hip-Flexor',   target:'Hip Flexors', perSide:true,  hold:30, cue:'Tuck the pelvis and press the hips forward.' },
  { id:'quad_stretch',    name:'Standing Quad',         target:'Quads',       perSide:true,  hold:30, cue:'Heel to glute, knees together, stand tall.' },
  { id:'butterfly',       name:'Butterfly Groin',       target:'Inner Thigh', perSide:false, hold:30, cue:'Soles together, let the knees fall open.' },
  { id:'calf_stretch',    name:'Wall Calf Stretch',     target:'Calves',      perSide:true,  hold:30, cue:'Back heel down, press it into the floor.' },
  { id:'wrist_stretch',   name:'Wrist & Forearm',       target:'Forearms',    perSide:true,  hold:20, cue:'Extend the arm, gently draw the fingers back.' },
  { id:'deep_squat',      name:'Deep Squat Hold',       target:'Hips',        perSide:false, hold:40, cue:'Sink low, elbows gently pressing the knees wide.' },
  // Upper-back focused
  { id:'bear_hug',        name:'Bear Hug',              target:'Upper Back',  perSide:false, hold:30, cue:'Wrap your arms wide around yourself, spread the shoulder blades.' },
  { id:'eagle_arms',      name:'Eagle Arm Reach',       target:'Upper Back',  perSide:true,  hold:30, cue:'Cross one arm under the other, round forward and reach away.' },
  { id:'puppy_pose',      name:'Extended Puppy Pose',   target:'Upper Back',  perSide:false, hold:40, cue:'Hips over knees, walk the hands out, melt the chest toward the floor.' },
  { id:'thoracic_ext',    name:'Thoracic Extension',    target:'Upper Back',  perSide:false, hold:30, cue:'Hands on a chair, hips back, let the chest sink between the arms.' },
  { id:'scapular_squeeze',name:'Scapular Squeeze',      target:'Upper Back',  perSide:false, hold:20, cue:'Draw the shoulder blades down and together — squeeze and hold.' },
  { id:'wall_angels',     name:'Wall Angels',           target:'Upper Back',  perSide:false, hold:30, cue:'Back flat to the wall, slide the arms up and down slowly.' },
  { id:'prone_w',         name:'Prone W Raise',         target:'Upper Back',  perSide:false, hold:20, cue:'Face down, pull the elbows back into a W and squeeze.' },
];

const STRETCH_ROUTINES = [
  { id:'morning',  name:'Morning Mobility',      subtitle:'Wake up the whole body',
    stretchIds:['neck_release','shoulder_rolls','cat_cow','lat_reach','std_hamstring','kneel_hipflexor','quad_stretch','deep_squat'] },
  { id:'fullbody', name:'Full-Body Mobility',    subtitle:'Head-to-toe reset',
    stretchIds:['neck_release','cross_shoulder','chest_opener','thread_needle','seated_twist','std_hamstring','figure4','kneel_hipflexor','quad_stretch','calf_stretch','deep_squat','child_pose'] },
  { id:'cooldown', name:'Post-Workout Cooldown', subtitle:'Ease down after training',
    stretchIds:['std_hamstring','figure4','kneel_hipflexor','quad_stretch','chest_opener','cross_shoulder','child_pose'] },
  { id:'quick',    name:'Quick Reset',           subtitle:'Fast full-body loosen-up',
    stretchIds:['shoulder_rolls','cat_cow','std_hamstring','kneel_hipflexor','deep_squat'] },
  { id:'upperback_relief', name:'Upper-Back Relief', subtitle:'Melt out mid-back tension',
    stretchIds:['cat_cow','thread_needle','bear_hug','eagle_arms','lat_reach','puppy_pose','seated_twist','child_pose'] },
  { id:'upperback_activate', name:'Upper-Back Activation', subtitle:'Wake up a strong upper back',
    stretchIds:['scapular_squeeze','wall_angels','prone_w','cat_cow','thoracic_ext','thread_needle','bear_hug'] },
];

// ==================== APP STATE ====================
let currentWorkout = []; // [{exercise, sets, reps, weight}]
let selectedFocus = new Set(['full']);
let selectedDuration = 20;
let buildMode = 'quick';
let circuitMode = false;
let logFilter = 'all';
let diagramFilter = 'current';
let heatmapDays = 7;
let selectedEquipment = new Set(['kettlebell', 'mat']); // gear shelf state for Generate
let equipmentFilter = 'all'; // equipment chip filter for Manual Build

// Timer state
let timerInterval = null;
let timerSeconds = 0;
let timerPaused = false;
let logDuration = 0;
let timerCurrentEx = 0;
let timerExAllotments = [];
let timerExStartSec = 0;
let timerShownAnimId = null; // which exercise's animation is currently in the timer

// Stretch Mode state
let stretchSeq = [];        // [{st, side}] flattened segments
let stretchIdx = 0;
let stretchPhase = 'ready'; // 'ready' (lead-in) | 'hold'
let stretchRemaining = 0;   // seconds left in current phase
let stretchPaused = false;
let stretchInterval = null;
let stretchStartMs = 0;     // wall-clock start, for logged duration
let stretchRoutine = null;

// Per-exercise workout-timer animations (2-pose crossfade; lunge is 3-pose). Keyed by exercise id.
// Fill in more ids as animations are made; exercises without one just show no illustration.
const EXERCISE_ANIMATIONS = {
  kb_swing: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="30" y1="94" x2="112" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="pose-a"><circle cx="84" cy="30" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="78" y1="36" x2="56" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="54" x2="61" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="61" y1="72" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="54" x2="67" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="67" y1="72" x2="72" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="71" y1="41" x2="64" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="55" x2="58" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="73" y1="43" x2="66" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="57" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><g transform="translate(52,75) rotate(49)"><circle r="6" fill="#ff6b35" opacity=".85"/><path d="M-3,-6 Q-5,-11 0,-12 Q5,-11 3,-6" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="72" y1="90" x2="72" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-b"><circle cx="66" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="66" y1="21" x2="64" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="50" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="70" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="50" x2="70" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="70" x2="72" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="65" y1="28" x2="82" y2="29" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="29" x2="98" y2="31" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="65" y1="31" x2="82" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="32" x2="98" y2="34" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><g transform="translate(106,38) rotate(-55)"><circle r="6" fill="#ff6b35" opacity=".85"/><path d="M-3,-6 Q-5,-11 0,-12 Q5,-11 3,-6" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="72" y1="90" x2="72" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,

  kb_goblet: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="90" x2="94" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="pose-a"><circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="15" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="46" x2="58" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="67" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="46" x2="82" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="67" x2="86" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="60" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="40" x2="66" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="80" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="40" x2="74" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="50" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,45 Q65,40 70,39 Q75,40 73,45" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="86" y1="88" x2="86" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-b"><circle cx="70" cy="24" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="31" x2="70" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="62" x2="52" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="52" y1="70" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="62" x2="88" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="88" y1="70" x2="86" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="42" x2="60" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="56" x2="66" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="42" x2="80" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="56" x2="74" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="65" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,60 Q65,55 70,54 Q75,55 73,60" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="86" y1="88" x2="86" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,

  kb_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="54" y1="94" x2="86" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g><circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="19" x2="70" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="47" x2="62" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="69" x2="62" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="47" x2="78" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="69" x2="78" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="28" x2="56" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="40" x2="54" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="91" x2="62" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="91" x2="78" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-a"><line x1="70" y1="28" x2="84" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="40" x2="84" y2="26" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="84" cy="22" r="5" fill="#ff6b35" opacity=".85"/><path d="M81,27 Q79,32 84,33 Q89,32 87,27" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="pose-b"><line x1="70" y1="28" x2="84" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="18" x2="86" y2="3" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="86" cy="-1" r="5" fill="#ff6b35" opacity=".85"/><path d="M83,4 Q81,9 86,10 Q91,9 89,4" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,

  kb_bent_row: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="54" y1="92" x2="80" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g><circle cx="99" cy="53" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="46" y1="64" x2="70" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="57" x2="90" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="46" y1="64" x2="64" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="74" x2="66" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="90" y1="55" x2="78" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="66" x2="65" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="90" x2="66" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-a"><line x1="90" y1="56" x2="90" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="90" y1="70" x2="90" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="90" cy="89" r="5" fill="#ff6b35" opacity=".85"/><path d="M87,84 Q85,79 90,78 Q95,79 93,84" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="pose-b"><line x1="90" y1="56" x2="98" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="98" y1="44" x2="88" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="88" cy="64" r="5" fill="#ff6b35" opacity=".85"/><path d="M85,59 Q83,54 88,53 Q93,54 91,59" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,

  kb_turkish: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="86" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/><g class="pose-a"><circle cx="22" cy="72" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="29" y1="74" x2="55" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="55" y1="80" x2="74" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="84" x2="90" y2="78" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="90" y1="78" x2="102" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="38" y1="76" x2="34" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="34" y1="58" x2="32" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="38" y1="76" x2="50" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="36" r="5" fill="#ff6b35" opacity=".85"/><path d="M29,41 Q27,46 32,47 Q37,46 35,41" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="pose-b"><circle cx="46" cy="40" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="47" y1="47" x2="42" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="42" y1="80" x2="60" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="74" x2="74" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="42" y1="80" x2="60" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="46" y1="48" x2="34" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="34" y1="66" x2="26" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="48" y1="46" x2="45" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="45" y1="30" x2="43" y2="14" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="43" cy="9" r="5" fill="#ff6b35" opacity=".85"/><path d="M40,14 Q38,19 43,20 Q48,19 46,14" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,

  kb_deadlift: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="54" y1="93" x2="86" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="pose-a"><circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="15" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="48" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="70" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="48" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="70" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="66" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="45" x2="68" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="74" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="45" x2="72" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="62" r="6" fill="#ff6b35" opacity=".85"/><path d="M67,56 Q65,51 70,50 Q75,51 73,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-b"><circle cx="70" cy="24" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="31" x2="70" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="60" x2="60" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="74" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="60" x2="80" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="74" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="40" x2="66" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="59" x2="68" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="40" x2="74" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="59" x2="72" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="79" r="6" fill="#ff6b35" opacity=".85"/><path d="M67,73 Q65,68 70,67 Q75,68 73,73" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,

  kb_lunge: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="38" y1="90" x2="80" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="lunge-a"><circle cx="58" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="58" y1="15" x2="58" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="46" x2="56" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="66" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="46" x2="60" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="66" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="26" x2="60" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="42" x2="60" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#ff6b35" opacity=".85"/><path d="M57,56 Q55,52 60,51 Q65,52 63,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-mid"><circle cx="58" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="58" y1="19" x2="56" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="48" x2="68" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="68" y1="66" x2="70" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="48" x2="50" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="66" x2="46" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="57" y1="28" x2="60" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="44" x2="60" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="60" cy="62" r="4" fill="#ff6b35" opacity=".85"/><path d="M57,58 Q55,54 60,53 Q65,54 63,58" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="70" y1="88" x2="70" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="46" y1="88" x2="46" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-b"><circle cx="58" cy="16" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="58" y1="23" x2="56" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="52" x2="74" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="66" x2="74" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="52" x2="44" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="44" y1="72" x2="40" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="57" y1="32" x2="58" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="48" x2="58" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="58" cy="64" r="4" fill="#ff6b35" opacity=".85"/><path d="M55,60 Q53,56 58,55 Q63,56 61,60" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="74" y1="88" x2="74" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="40" y1="86" x2="40" y2="89" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,

  kb_farmer: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="93" x2="88" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="pose-a"><circle cx="69" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="69" y1="15" x2="70" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="45" x2="62" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="67" x2="62" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="45" x2="78" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="67" x2="78" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="56" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="38" x2="52" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="84" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="38" x2="88" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="52" cy="60" r="5" fill="#ff6b35" opacity=".85"/><path d="M49,55 Q47,50 52,49 Q57,50 55,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/><circle cx="88" cy="60" r="5" fill="#ff6b35" opacity=".85"/><path d="M85,55 Q83,50 88,49 Q93,50 91,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="62" y1="87" x2="62" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="90" x2="78" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-b"><circle cx="71" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="71" y1="15" x2="70" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="45" x2="62" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="67" x2="62" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="45" x2="78" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="67" x2="78" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="56" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="38" x2="52" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="84" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="38" x2="88" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="52" cy="60" r="5" fill="#ff6b35" opacity=".85"/><path d="M49,55 Q47,50 52,49 Q57,50 55,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/><circle cx="88" cy="60" r="5" fill="#ff6b35" opacity=".85"/><path d="M85,55 Q83,50 88,49 Q93,50 91,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="62" y1="90" x2="62" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="87" x2="78" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,

  kb_bicep_curl: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="54" y1="92" x2="86" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g><circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="15" x2="70" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="45" x2="62" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="67" x2="62" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="45" x2="78" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="67" x2="78" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="56" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="38" x2="54" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="84" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="89" x2="62" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="89" x2="78" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-a"><line x1="84" y1="36" x2="88" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="88" cy="61" r="5" fill="#ff6b35" opacity=".85"/><path d="M85,66 Q83,71 88,72 Q93,71 91,66" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="pose-b"><line x1="84" y1="36" x2="88" y2="22" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="88" cy="16" r="5" fill="#ff6b35" opacity=".85"/><path d="M85,11 Q83,6 88,5 Q93,6 91,11" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,

  mat_plank: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="88" width="105" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/><g><line x1="38" y1="66" x2="30" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="38" y1="66" x2="40" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="108" y1="84" x2="110" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="96" y1="84" x2="94" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g><g class="pose-a"><circle cx="28" cy="58" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="34" y1="62" x2="70" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="66" x2="102" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="102" y1="68" x2="108" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="102" y1="68" x2="96" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g><g class="pose-b"><circle cx="28" cy="56" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="34" y1="60" x2="70" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="63" x2="102" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="102" y1="66" x2="108" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="102" y1="66" x2="96" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g></svg>`,

  mat_glute_bridge: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="90" width="110" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/><g><circle cx="22" cy="76" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="88" y1="76" x2="88" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="96" y1="70" x2="96" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="88" y1="86" x2="88" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="96" y1="86" x2="96" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g><g class="pose-a"><line x1="29" y1="78" x2="52" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="52" y1="84" x2="74" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="84" x2="88" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="84" x2="96" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="80" x2="34" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="80" x2="46" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g><g class="pose-b"><line x1="29" y1="78" x2="50" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="82" x2="72" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="72" y1="62" x2="88" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="72" y1="62" x2="96" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="38" y1="80" x2="32" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="38" y1="80" x2="44" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g></svg>`,

  kb_swing_high: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="30" y1="94" x2="112" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="pose-a">
      <circle cx="84" cy="30" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="78" y1="36" x2="56" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="54" x2="61" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="72" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="54" x2="67" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="72" x2="72" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="71" y1="41" x2="64" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="55" x2="58" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="73" y1="43" x2="66" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="57" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <g transform="translate(52,75) rotate(49)">
        <circle r="6" fill="#ff6b35" opacity=".85"/>
        <path d="M-3,-6 Q-5,-11 0,-12 Q5,-11 3,-6" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      </g>
      <line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="72" y1="90" x2="72" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="66" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="66" y1="21" x2="64" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="50" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="70" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="50" x2="70" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="70" x2="72" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="65" y1="28" x2="82" y2="29" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="29" x2="98" y2="31" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="65" y1="31" x2="82" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="32" x2="98" y2="34" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <g transform="translate(106,38) rotate(-55)">
        <circle r="6" fill="#ff6b35" opacity=".85"/>
        <path d="M-3,-6 Q-5,-11 0,-12 Q5,-11 3,-6" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      </g>
      <line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="72" y1="90" x2="72" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_burpee: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="90" x2="112" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="lunge-a"><circle cx="44" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="44" y1="17" x2="44" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="44" y1="48" x2="42" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="42" y1="68" x2="40" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="44" y1="48" x2="48" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="48" y1="68" x2="50" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="44" y1="28" x2="50" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="90" x2="40" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="50" y1="90" x2="50" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="86" r="5" fill="#ff6b35" opacity=".85"/><path d="M85,81 Q83,76 88,75 Q93,76 91,81" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-mid"><circle cx="96" cy="58" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="90" y1="60" x2="86" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="90" y1="60" x2="64" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="72" x2="40" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="84" x2="30" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="88" cy="86" r="5" fill="#ff6b35" opacity=".85"/><path d="M85,81 Q83,76 88,75 Q93,76 91,81" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-b"><circle cx="60" cy="6" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="60" y1="13" x2="60" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="42" x2="54" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="54" y1="60" x2="50" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="42" x2="66" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="60" x2="70" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="24" x2="66" y2="12" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="24" x2="54" y2="12" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="88" cy="86" r="5" fill="#ff6b35" opacity=".85"/><path d="M85,81 Q83,76 88,75 Q93,76 91,81" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,
  kb_man_maker: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="90" x2="110" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="lunge-a"><circle cx="102" cy="41" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="93" y1="46" x2="66" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="60" x2="48" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="48" y1="72" x2="32" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="32" y1="83" x2="28" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="93" y1="48" x2="91" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="91" y1="61" x2="90" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="94" y1="49" x2="98" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="98" y1="62" x2="101" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="90" cy="85" r="5" fill="#ff6b35" opacity=".85"/><path d="M87,80 Q85,75 90,74 Q95,75 93,80" stroke="#ff6b35" stroke-width="1.5" fill="none"/><circle cx="101" cy="85" r="5" fill="#ff6b35" opacity=".85"/><path d="M98,80 Q96,75 101,74 Q106,75 104,80" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-mid"><circle cx="82" cy="32" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="78" y1="41" x2="69" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="69" y1="67" x2="88" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="88" y1="70" x2="84" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="69" y1="67" x2="84" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="72" x2="78" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="42" x2="75" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="75" y1="55" x2="73" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="79" y1="43" x2="80" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="56" x2="80" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="73" cy="79" r="5" fill="#ff6b35" opacity=".85"/><path d="M70,74 Q68,69 73,68 Q78,69 76,74" stroke="#ff6b35" stroke-width="1.5" fill="none"/><circle cx="80" cy="80" r="5" fill="#ff6b35" opacity=".85"/><path d="M77,75 Q75,70 80,69 Q85,70 83,75" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="84" y1="88" x2="84" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="88" x2="78" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-b"><circle cx="82" cy="11" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="82" y1="20" x2="80" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="48" x2="78" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="68" x2="78" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="48" x2="83" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="83" y1="68" x2="84" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="81" y1="22" x2="76" y2="35" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="76" y1="35" x2="73" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="22" x2="87" y2="35" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="87" y1="35" x2="90" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="73" cy="58" r="5" fill="#ff6b35" opacity=".85"/><path d="M70,53 Q68,48 73,47 Q78,48 76,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/><circle cx="90" cy="58" r="5" fill="#ff6b35" opacity=".85"/><path d="M87,53 Q85,48 90,47 Q95,48 93,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="78" y1="88" x2="78" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="84" y1="88" x2="84" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  kb_half_snatch: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="54" y1="94" x2="86" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="19" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="48" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="70" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="48" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="78" y1="70" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="28" x2="84" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="40" x2="86" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-a">
      <line x1="70" y1="28" x2="56" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="40" x2="56" y2="26" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="56" cy="22" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M53,27 Q51,32 56,33 Q61,32 59,27" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="lunge-mid">
      <line x1="70" y1="28" x2="60" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="18" x2="54" y2="8" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="54" cy="19" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M51,14 Q49,9 54,8 Q59,9 57,14" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="lunge-b">
      <line x1="70" y1="28" x2="56" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="18" x2="55" y2="7" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="55" cy="2" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M52,7 Q50,12 55,13 Q60,12 58,7" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_jump_squat: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="46" y1="90" x2="94" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="lunge-a">
      <circle cx="70" cy="24" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="31" x2="70" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="62" x2="52" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="70" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="62" x2="88" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="88" y1="70" x2="86" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="60" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="56" x2="66" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="80" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="56" x2="74" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="65" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,60 Q65,55 70,54 Q75,55 73,60" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="86" y1="88" x2="86" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-mid">
      <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="15" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="58" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="67" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="82" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="67" x2="86" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="60" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="40" x2="66" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="80" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="40" x2="74" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="50" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,45 Q65,40 70,39 Q75,40 73,45" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="86" y1="88" x2="86" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-b">
      <circle cx="70" cy="4" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="11" x2="70" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="20" x2="60" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="32" x2="66" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="20" x2="80" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="32" x2="74" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="44" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,39 Q65,34 70,33 Q75,34 73,39" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="70" y1="40" x2="58" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="54" x2="56" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="40" x2="82" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="54" x2="84" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="70" x2="56" y2="73" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="84" y1="70" x2="84" y2="73" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  sb_overhead_slam: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="30" y1="91" x2="110" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="lunge-a">
      <circle cx="64" cy="22" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="62" y1="29" x2="58" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="52" x2="55" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="55" y1="70" x2="55" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="52" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="70" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="33" x2="68" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="68" y1="45" x2="72" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="35" x2="67" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="47" x2="71" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="75" cy="61" r="6" fill="#ff6b35" opacity=".85"/>
      <line x1="55" y1="88" x2="55" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-mid">
      <circle cx="60" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="60" y1="21" x2="58" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="50" x2="55" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="55" y1="69" x2="55" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="50" x2="62" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="69" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="26" x2="67" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="16" x2="70" y2="8" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="59" y1="28" x2="66" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="18" x2="69" y2="10" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="73" cy="5" r="6" fill="#ff6b35" opacity=".85"/>
      <line x1="55" y1="88" x2="55" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-b">
      <circle cx="80" cy="35" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="75" y1="40" x2="55" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="55" y1="57" x2="57" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="57" y1="73" x2="55" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="55" y1="57" x2="63" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="73" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="74" y1="44" x2="75" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="75" y1="60" x2="77" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="72" y1="46" x2="73" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="73" y1="62" x2="75" y2="75" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="79" cy="85" r="6" fill="#ff6b35" opacity=".85"/>
      <line x1="55" y1="88" x2="55" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  sb_rotational_slam: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="48" y1="91" x2="104" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <line x1="70" y1="52" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="70" x2="58" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="52" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="78" y1="70" x2="82" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="88" x2="58" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="82" y1="88" x2="82" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-a">
      <circle cx="70" cy="20" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="27" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="32" x2="63" y2="21" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="21" x2="66" y2="11" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="32" x2="77" y2="21" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="77" y1="21" x2="73" y2="11" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="69" cy="5" r="6" fill="#ff6b35" opacity=".85"/>
    </g>
    <g class="lunge-mid">
      <circle cx="78" cy="26" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="76" y1="33" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="75" y1="36" x2="85" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="85" y1="44" x2="91" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="74" y1="38" x2="84" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="46" x2="90" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="95" cy="58" r="6" fill="#ff6b35" opacity=".85"/>
    </g>
    <g class="lunge-b">
      <circle cx="89" cy="37" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="84" y1="42" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="46" x2="86" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="86" y1="58" x2="90" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="48" x2="84" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="60" x2="88" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="93" cy="85" r="6" fill="#ff6b35" opacity=".85"/>
    </g>
  </svg>`,
  sb_wall_ball: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="91" x2="100" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="lunge-a">
      <circle cx="56" cy="36" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="56" y1="43" x2="52" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="63" x2="64" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="71" x2="58" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="63" x2="68" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="68" y1="73" x2="66" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="47" x2="62" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="56" x2="68" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="57" y1="49" x2="63" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="58" x2="69" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="73" cy="48" r="6" fill="#ff6b35" opacity=".85"/>
      <line x1="58" y1="88" x2="58" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="66" y1="88" x2="66" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-mid">
      <circle cx="60" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="60" y1="19" x2="58" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="48" x2="56" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="68" x2="58" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="48" x2="63" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="68" x2="66" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="25" x2="68" y2="22" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="68" y1="22" x2="71" y2="14" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="59" y1="27" x2="67" y2="24" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="24" x2="70" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="74" cy="11" r="6" fill="#ff6b35" opacity=".85"/>
      <line x1="58" y1="88" x2="58" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="66" y1="88" x2="66" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-b">
      <circle cx="60" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="60" y1="15" x2="58" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="46" x2="56" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="67" x2="58" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="46" x2="63" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="67" x2="66" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="22" x2="70" y2="14" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="14" x2="78" y2="7" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="59" y1="24" x2="69" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="69" y1="16" x2="77" y2="9" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="92" cy="6" r="6" fill="#ff6b35" opacity=".85"/>
      <line x1="58" y1="88" x2="58" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="66" y1="88" x2="66" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_swing_1h: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="30" y1="94" x2="112" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="pose-a">
      <circle cx="84" cy="30" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="78" y1="36" x2="56" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="54" x2="61" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="72" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="54" x2="67" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="72" x2="72" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="71" y1="41" x2="64" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="55" x2="58" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="73" y1="43" x2="81" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="81" y1="53" x2="88" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <g transform="translate(52,75) rotate(49)">
        <circle r="6" fill="#ff6b35" opacity=".85"/>
        <path d="M-3,-6 Q-5,-11 0,-12 Q5,-11 3,-6" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      </g>
      <line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="72" y1="90" x2="72" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="66" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="66" y1="21" x2="64" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="50" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="70" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="50" x2="70" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="70" x2="72" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="65" y1="28" x2="82" y2="29" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="29" x2="98" y2="31" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="65" y1="31" x2="59" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="59" y1="45" x2="56" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <g transform="translate(106,38) rotate(-55)">
        <circle r="6" fill="#ff6b35" opacity=".85"/>
        <path d="M-3,-6 Q-5,-11 0,-12 Q5,-11 3,-6" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      </g>
      <line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="72" y1="90" x2="72" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_swing_alt: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="30" y1="94" x2="112" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="pose-a">
      <circle cx="84" cy="30" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="78" y1="36" x2="56" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="54" x2="61" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="72" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="54" x2="67" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="72" x2="72" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="71" y1="41" x2="64" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="55" x2="58" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="73" y1="43" x2="66" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>
      <line x1="66" y1="57" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>
      <g transform="translate(52,75) rotate(49)">
        <circle r="6" fill="#ff6b35" opacity=".85"/>
        <path d="M-3,-6 Q-5,-11 0,-12 Q5,-11 3,-6" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      </g>
      <line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="72" y1="90" x2="72" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="66" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="66" y1="21" x2="64" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="50" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="70" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="50" x2="70" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="70" x2="72" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="65" y1="28" x2="82" y2="29" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="29" x2="98" y2="31" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="65" y1="31" x2="80" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>
      <line x1="80" y1="38" x2="94" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>
      <g transform="translate(106,38) rotate(-55)">
        <circle r="6" fill="#ff6b35" opacity=".85"/>
        <path d="M-3,-6 Q-5,-11 0,-12 Q5,-11 3,-6" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      </g>
      <line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="72" y1="90" x2="72" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_clean: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="54" y1="93" x2="86" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g class="lunge-a">
    <circle cx="70" cy="24" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="31" x2="70" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="60" x2="60" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="74" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="60" x2="80" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="74" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="40" x2="66" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="66" y1="59" x2="68" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="40" x2="74" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="74" y1="59" x2="72" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="79" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,74 Q65,69 70,68 Q75,69 73,74" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-mid">
    <circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="19" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="61" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="72" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="79" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="79" y1="72" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="58" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="40" x2="66" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="82" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="82" y1="40" x2="74" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="53" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,48 Q65,43 70,42 Q75,43 73,48" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-b">
    <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="15" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="70" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="70" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="26" x2="60" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="40" x2="58" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="26" x2="82" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="82" y1="38" x2="83" y2="26" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="83" cy="21" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M80,26 Q78,31 83,32 Q88,31 86,26" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_snatch: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="54" y1="93" x2="86" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g class="lunge-a">
    <circle cx="70" cy="24" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="31" x2="70" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="60" x2="60" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="74" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="60" x2="80" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="74" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="40" x2="72" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="72" y1="58" x2="71" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="40" x2="64" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="56" x2="63" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="71" cy="78" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M68,73 Q66,68 71,67 Q76,68 74,73" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-mid">
    <circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="19" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="61" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="72" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="79" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="79" y1="72" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="84" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="32" x2="75" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="58" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="38" x2="52" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="73" cy="44" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M70,39 Q68,34 73,33 Q78,34 76,39" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-b">
    <circle cx="70" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="17" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="70" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="70" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="28" x2="77" y2="15" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="77" y1="15" x2="79" y2="4" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="28" x2="60" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="42" x2="58" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="79" cy="-1" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M76,4 Q74,9 79,10 Q84,9 82,4" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_clean_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="54" y1="94" x2="86" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="19" x2="70" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="47" x2="62" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="69" x2="62" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="47" x2="78" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="69" x2="78" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="28" x2="56" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="56" y1="40" x2="54" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="91" x2="62" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="91" x2="78" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-a">
    <line x1="70" y1="28" x2="84" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="40" x2="84" y2="26" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="84" cy="22" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M81,27 Q79,32 84,33 Q89,32 87,27" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="lunge-mid">
    <line x1="70" y1="28" x2="84" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="32" x2="88" y2="17" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="88" cy="13" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M85,18 Q83,23 88,24 Q93,23 91,18" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="lunge-b">
    <line x1="70" y1="28" x2="84" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="18" x2="86" y2="3" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="86" cy="-1" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M83,4 Q81,9 86,10 Q91,9 89,4" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_thruster: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="54" y1="93" x2="86" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g class="lunge-a">
    <circle cx="70" cy="30" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="37" x2="70" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="66" x2="52" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="52" y1="73" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="66" x2="88" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="88" y1="73" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="62" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="58" x2="67" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="78" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="58" x2="73" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="68" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,63 Q65,58 70,57 Q75,58 73,63" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-mid">
    <circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="19" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="61" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="71" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="79" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="79" y1="71" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="62" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="40" x2="67" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="78" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="40" x2="73" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="50" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,45 Q65,40 70,39 Q75,40 73,45" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-b">
    <circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="19" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="61" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="71" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="79" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="79" y1="71" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="63" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="63" y1="18" x2="67" y2="7" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="77" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="77" y1="18" x2="73" y2="7" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="2" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,7 Q65,12 70,13 Q75,12 73,7" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_single_dl: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="28" y1="92" x2="110" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g class="pose-a">
    <circle cx="72" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="72" y1="17" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="68" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="68" y1="68" x2="66" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="73" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="73" y1="68" x2="75" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="71" y1="28" x2="73" y2="43" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="73" y1="43" x2="72" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="72" cy="61" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M69,56 Q67,51 72,50 Q77,51 75,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="66" y1="90" x2="66" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="75" y1="90" x2="75" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="103" cy="43" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="66" y1="52" x2="82" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="82" y1="48" x2="96" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="66" y1="52" x2="67" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="67" y1="70" x2="66" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="66" y1="52" x2="49" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="49" y1="54" x2="33" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="94" y1="46" x2="95" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="95" y1="61" x2="94" y2="75" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="94" cy="80" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M91,75 Q89,70 94,69 Q99,70 97,75" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="66" y1="90" x2="66" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_squat_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="94" x2="88" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="lunge-a"><circle cx="70" cy="30" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="37" x2="70" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="62" x2="56" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="74" x2="58" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="62" x2="84" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="74" x2="82" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="44" x2="64" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="44" x2="76" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="58" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,53 Q65,48 70,47 Q75,48 73,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="58" y1="92" x2="58" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="92" x2="82" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-mid"><circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="19" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="50" x2="62" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="72" x2="58" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="50" x2="78" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="72" x2="82" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="30" x2="64" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="30" x2="76" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="47" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,42 Q65,37 70,36 Q75,37 73,42" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="58" y1="92" x2="58" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="92" x2="82" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-b"><circle cx="70" cy="22" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="29" x2="70" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="54" x2="62" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="74" x2="58" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="54" x2="78" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="74" x2="82" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="32" x2="66" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="18" x2="68" y2="9" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="32" x2="74" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="18" x2="72" y2="9" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="6" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,1 Q65,-4 70,-5 Q75,-4 73,1" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="58" y1="92" x2="58" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="92" x2="82" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  kb_double_clean: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="54" y1="94" x2="86" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g><circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="19" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="50" x2="62" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="71" x2="60" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="50" x2="78" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="71" x2="80" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="92" x2="60" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="80" y1="92" x2="80" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-a"><line x1="70" y1="30" x2="58" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="58" x2="60" y2="78" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="30" x2="82" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="58" x2="80" y2="78" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="60" cy="82" r="5" fill="#ff6b35" opacity=".85"/><path d="M57,77 Q55,72 60,71 Q65,72 63,77" stroke="#ff6b35" stroke-width="1.5" fill="none"/><circle cx="80" cy="82" r="5" fill="#ff6b35" opacity=".85"/><path d="M77,77 Q75,72 80,71 Q85,72 83,77" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-mid"><line x1="70" y1="30" x2="58" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="50" x2="64" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="30" x2="82" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="50" x2="76" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="64" cy="61" r="5" fill="#ff6b35" opacity=".85"/><path d="M61,56 Q59,51 64,50 Q69,51 67,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/><circle cx="76" cy="61" r="5" fill="#ff6b35" opacity=".85"/><path d="M73,56 Q71,51 76,50 Q81,51 79,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-b"><line x1="70" y1="30" x2="60" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="40" x2="64" y2="35" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="30" x2="80" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="40" x2="76" y2="35" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="63" cy="33" r="5" fill="#ff6b35" opacity=".85"/><path d="M60,28 Q58,23 63,22 Q68,23 66,28" stroke="#ff6b35" stroke-width="1.5" fill="none"/><circle cx="77" cy="33" r="5" fill="#ff6b35" opacity=".85"/><path d="M74,28 Q72,23 77,22 Q82,23 80,28" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,
  kb_bent_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="94" x2="86" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g><line x1="68" y1="52" x2="60" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="72" x2="58" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="68" y1="52" x2="78" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="72" x2="80" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="92" x2="58" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="80" y1="92" x2="80" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-a"><circle cx="70" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="68" y1="52" x2="70" y2="21" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="80" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="16" x2="84" y2="7" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="30" x2="64" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="86" cy="4" r="5" fill="#ff6b35" opacity=".85"/><path d="M83,-1 Q81,-6 86,-7 Q91,-6 89,-1" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-mid"><circle cx="60" cy="16" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="68" y1="52" x2="62" y2="24" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="28" x2="78" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="16" x2="84" y2="7" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="32" x2="58" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="86" cy="4" r="5" fill="#ff6b35" opacity=".85"/><path d="M83,-1 Q81,-6 86,-7 Q91,-6 89,-1" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-b"><circle cx="52" cy="22" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="68" y1="52" x2="55" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="33" x2="80" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="16" x2="85" y2="7" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="36" x2="52" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="52" y1="60" x2="50" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="87" cy="4" r="5" fill="#ff6b35" opacity=".85"/><path d="M84,-1 Q82,-6 87,-7 Q92,-6 90,-1" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,
  kb_tactical_lunge: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="38" y1="90" x2="80" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="lunge-a"><circle cx="58" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="58" y1="15" x2="58" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="46" x2="56" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="66" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="46" x2="60" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="66" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="26" x2="64" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="40" x2="66" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="66" cy="60" r="4" fill="#ff6b35" opacity=".85"/><path d="M63,56 Q61,52 66,51 Q71,52 69,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-mid"><circle cx="61" cy="18" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="61" y1="25" x2="56" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="52" x2="74" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="66" x2="74" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="52" x2="44" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="44" y1="72" x2="40" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="34" x2="59" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="59" y1="52" x2="62" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="34" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="48" x2="67" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="64" cy="72" r="4" fill="#ff6b35" opacity=".85"/><path d="M61,68 Q59,64 64,63 Q69,64 67,68" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="74" y1="88" x2="74" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="40" y1="86" x2="40" y2="89" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-b"><circle cx="58" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="58" y1="15" x2="58" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="46" x2="56" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="66" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="46" x2="60" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="66" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="26" x2="52" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="52" y1="40" x2="50" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="60" r="4" fill="#ff6b35" opacity=".85"/><path d="M47,56 Q45,52 50,51 Q55,52 53,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  kb_deck_squat: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="88" width="104" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/><g class="lunge-a"><circle cx="70" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="17" x2="70" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="44" x2="68" y2="65" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="68" y1="65" x2="66" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="44" x2="72" y2="65" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="72" y1="65" x2="74" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="78" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="40" x2="82" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="86" x2="66" y2="89" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="74" y1="86" x2="74" y2="89" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-mid"><circle cx="64" cy="42" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="64" y1="49" x2="56" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="72" x2="74" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="63" x2="66" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="72" x2="78" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="66" x2="74" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="63" y1="52" x2="75" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="75" y1="55" x2="86" y2="51" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="86" x2="66" y2="89" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="74" y1="86" x2="74" y2="89" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-b"><circle cx="32" cy="75" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="38" y1="78" x2="46" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="46" y1="84" x2="56" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="84" x2="63" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="63" y1="72" x2="50" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="50" y1="58" x2="61" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="63" y1="72" x2="54" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="54" y1="56" x2="65" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="45" y1="82" x2="52" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="52" y1="68" x2="55" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="61" y1="44" x2="64" y2="42" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="65" y1="44" x2="68" y2="42" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  sb_squat_slam: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="94" x2="88" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="lunge-a"><circle cx="70" cy="28" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="35" x2="70" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="60" x2="56" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="72" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="60" x2="84" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="72" x2="82" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="42" x2="63" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="42" x2="77" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="54" r="6" fill="#ff6b35" opacity=".85"/><line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="90" x2="82" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-mid"><circle cx="70" cy="22" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="29" x2="70" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="56" x2="62" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="74" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="56" x2="78" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="74" x2="82" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="32" x2="66" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="18" x2="68" y2="9" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="32" x2="74" y2="18" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="18" x2="72" y2="9" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="5" r="6" fill="#ff6b35" opacity=".85"/><line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="90" x2="82" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="lunge-b"><circle cx="70" cy="20" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="27" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="52" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="70" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="52" x2="80" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="70" x2="82" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="32" x2="66" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="66" y1="58" x2="68" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="32" x2="74" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="58" x2="72" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="85" r="6" fill="#ff6b35" opacity=".85"/><line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="90" x2="82" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  kb_windmill: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <line x1="44" y1="91" x2="96" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <line x1="52" y1="88" x2="52" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="88" y1="88" x2="88" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <circle cx="70" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="21" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="58" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="68" x2="52" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="82" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="82" y1="68" x2="88" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="78" y2="19" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="19" x2="80" y2="10" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="80" cy="5" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M77,10 Q75,15 80,16 Q85,15 83,10" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="30" x2="63" y2="43" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="63" y1="43" x2="61" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="46" cy="55" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="53" y1="57" x2="78" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="52" x2="64" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="70" x2="52" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="52" x2="86" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="86" y1="70" x2="88" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="57" y1="56" x2="54" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="54" y1="70" x2="52" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="57" y1="56" x2="62" y2="43" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="43" x2="64" y2="31" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="64" cy="26" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M61,31 Q59,36 64,37 Q69,36 67,31" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_halo: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="58" y1="92" x2="82" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g><circle cx="70" cy="32" r="8" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="40" x2="70" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="62" x2="62" y2="78" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="78" x2="60" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="62" x2="78" y2="78" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="78" x2="80" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="92" x2="60" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="80" y1="92" x2="80" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="q-a"><line x1="70" y1="44" x2="64" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="44" x2="76" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="56" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,51 Q65,46 70,45 Q75,46 73,51" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="q-b"><line x1="70" y1="44" x2="82" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="38" x2="88" y2="33" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="92" cy="30" r="5" fill="#ff6b35" opacity=".85"/><path d="M89,25 Q87,20 92,19 Q97,20 95,25" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="q-c"><line x1="70" y1="44" x2="61" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="61" y1="28" x2="65" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="44" x2="79" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="79" y1="28" x2="75" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="12" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,7 Q65,2 70,1 Q75,2 73,7" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="q-d"><line x1="70" y1="44" x2="58" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="38" x2="52" y2="33" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="48" cy="30" r="5" fill="#ff6b35" opacity=".85"/><path d="M45,25 Q43,20 48,19 Q53,20 51,25" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,
  kb_russian_twist: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="79" width="60" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/><g><circle cx="70" cy="36" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="43" x2="70" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="76" x2="56" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="66" x2="48" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="76" x2="84" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="66" x2="92" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g><g class="lunge-a"><line x1="70" y1="52" x2="52" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="52" y1="58" x2="40" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="34" cy="62" r="5" fill="#ff6b35" opacity=".85"/><path d="M31,57 Q29,52 34,51 Q39,52 37,57" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-mid"><line x1="70" y1="52" x2="64" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="52" x2="76" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="64" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,59 Q65,54 70,53 Q75,54 73,59" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g><g class="lunge-b"><line x1="70" y1="52" x2="88" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="88" y1="58" x2="100" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="106" cy="62" r="5" fill="#ff6b35" opacity=".85"/><path d="M103,57 Q101,52 106,51 Q111,52 109,57" stroke="#ff6b35" stroke-width="1.5" fill="none"/></g></svg>`,
  kb_pullover: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <rect x="8" y="86" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <circle cx="30" cy="78" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="37" y1="78" x2="72" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="72" y1="80" x2="84" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="62" x2="92" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="72" y1="80" x2="88" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="88" y1="66" x2="98" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="92" y1="83" x2="92" y2="86" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="98" y1="83" x2="98" y2="86" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="38" y1="76" x2="27" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="27" y1="70" x2="14" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="10" cy="61" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M7,66 Q5,71 10,72 Q15,71 13,66" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="38" y1="76" x2="42" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="42" y1="62" x2="45" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="45" cy="44" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M42,49 Q40,54 45,55 Q50,54 48,49" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_figure8: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <line x1="40" y1="91" x2="100" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <circle cx="70" cy="22" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="29" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="54" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="54" y1="64" x2="50" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="86" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="86" y1="64" x2="90" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="50" y1="88" x2="50" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="90" y1="88" x2="90" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-a">
    <line x1="70" y1="36" x2="56" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="56" y1="50" x2="47" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="45" cy="70" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M42,65 Q40,60 45,59 Q50,60 48,65" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="36" x2="80" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="46" x2="78" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="lunge-mid">
    <line x1="70" y1="36" x2="66" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="66" y1="50" x2="69" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="71" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,66 Q65,61 70,60 Q75,61 73,66" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="36" x2="59" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="59" y1="46" x2="57" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="lunge-b">
    <line x1="70" y1="36" x2="84" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="50" x2="93" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="95" cy="70" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M92,65 Q90,60 95,59 Q100,60 98,65" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="36" x2="60" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="46" x2="62" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_sit_up: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <rect x="8" y="86" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <line x1="64" y1="80" x2="76" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="76" y1="60" x2="84" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="80" x2="80" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="63" x2="90" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="83" x2="84" y2="86" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="90" y1="83" x2="90" y2="86" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <circle cx="24" cy="75" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="31" y1="76" x2="64" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="34" y1="76" x2="38" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="38" y1="66" x2="44" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="47" cy="66" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M44,61 Q42,56 47,55 Q52,56 50,61" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <circle cx="38" cy="50" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="43" y1="55" x2="64" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="47" y1="60" x2="53" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="53" y1="53" x2="58" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="61" cy="53" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M58,48 Q56,43 61,42 Q66,43 64,48" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_side_bend: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <line x1="50" y1="91" x2="90" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <line x1="70" y1="52" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="70" x2="60" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="70" x2="80" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="88" x2="60" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="80" y1="88" x2="80" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <circle cx="70" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="21" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="30" x2="76" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="76" y1="42" x2="79" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="80" cy="60" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M77,55 Q75,50 80,49 Q85,50 83,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="30" x2="64" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="42" x2="62" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="89" cy="20" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="85" y1="26" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="82" y1="31" x2="87" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="87" y1="44" x2="90" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="91" cy="63" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M88,58 Q86,53 91,52 Q96,53 94,58" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="82" y1="31" x2="72" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="72" y1="40" x2="68" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_plank_pull: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <rect x="8" y="86" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <circle cx="28" cy="54" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="34" y1="58" x2="70" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="62" x2="102" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="102" y1="66" x2="108" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="102" y1="66" x2="96" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="108" y1="84" x2="110" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="96" y1="84" x2="94" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="38" y1="60" x2="35" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="35" y1="72" x2="34" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="40" y1="60" x2="52" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="52" y1="68" x2="63" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="67" cy="79" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M64,74 Q62,69 67,68 Q72,69 70,74" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="40" y1="60" x2="32" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="32" y1="70" x2="26" y2="75" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="22" cy="79" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M19,74 Q17,69 22,68 Q27,69 25,74" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_woodchop: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g>
    <line x1="48" y1="91" x2="92" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <line x1="58" y1="88" x2="58" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="88" x2="82" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-a">
    <circle cx="70" cy="16" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="23" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="70" x2="58" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="70" x2="82" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="69" y1="32" x2="80" y2="22" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="22" x2="89" y2="17" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="69" y1="32" x2="81" y2="27" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="81" y1="27" x2="90" y2="21" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="95" cy="12" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M92,17 Q90,22 95,23 Q100,22 98,17" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="lunge-mid">
    <circle cx="66" cy="17" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="67" y1="24" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="70" x2="58" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="70" x2="82" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="68" y1="32" x2="61" y2="41" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="41" x2="57" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="68" y1="32" x2="64" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="44" x2="59" y2="51" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="55" cy="55" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M52,50 Q50,45 55,44 Q60,45 58,50" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="lunge-b">
    <circle cx="56" cy="20" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="59" y1="27" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="60" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="70" x2="58" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="78" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="68" x2="82" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="31" x2="52" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="52" y1="45" x2="46" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="31" x2="55" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="55" y1="48" x2="48" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="42" cy="66" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M39,61 Q37,56 42,55 Q47,56 45,61" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_leg_raise: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="88" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g>
      <circle cx="30" cy="81" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="37" y1="82" x2="66" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="37" y1="77" x2="26" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="26" y1="70" x2="15" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="12" cy="81" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M9,76 Q7,71 12,70 Q17,71 15,76" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-a">
      <line x1="66" y1="84" x2="88" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="88" y1="85" x2="110" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <line x1="66" y1="84" x2="67" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="61" x2="68" y2="39" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_v_up: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="88" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g class="pose-a">
      <circle cx="34" cy="81" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="41" y1="82" x2="70" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="42" y1="77" x2="31" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="31" y1="69" x2="20" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="16" cy="59" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M13,54 Q11,49 16,48 Q21,49 19,54" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="70" y1="84" x2="92" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="92" y1="84" x2="112" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="48" cy="56" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="52" y1="61" x2="70" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="61" x2="64" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="54" x2="76" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="81" cy="45" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M78,40 Q76,35 81,34 Q86,35 84,40" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="70" y1="84" x2="88" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="88" y1="69" x2="102" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_plank_drag: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="88" width="110" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g>
      <circle cx="28" cy="48" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="35" y1="52" x2="70" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="57" x2="100" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="100" y1="62" x2="109" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="100" y1="62" x2="99" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="109" y1="84" x2="111" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="99" y1="84" x2="97" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="37" y1="53" x2="36" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="36" y1="69" x2="35" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="39" y1="55" x2="49" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="49" y1="62" x2="46" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="46" cy="82" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M43,77 Q41,72 46,71 Q51,72 49,77" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <line x1="39" y1="55" x2="52" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="61" x2="64" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="64" cy="82" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M61,77 Q59,72 64,71 Q69,72 67,77" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_crunch: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="88" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g>
      <line x1="74" y1="85" x2="90" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="90" y1="66" x2="102" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="102" y1="85" x2="102" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <circle cx="40" cy="80" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="48" y1="83" x2="74" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="48" y1="81" x2="52" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="74" x2="56" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="56" cy="76" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M53,71 Q51,66 56,65 Q61,66 59,71" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <circle cx="47" cy="66" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="53" y1="70" x2="74" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="53" y1="68" x2="57" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="57" y1="61" x2="60" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="60" cy="62" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M57,57 Q55,52 60,51 Q65,52 63,57" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  sb_russian_twist: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="79" width="60" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/><g><circle cx="70" cy="36" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="43" x2="70" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="76" x2="56" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="66" x2="48" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="76" x2="84" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="66" x2="92" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g><g class="lunge-a"><line x1="70" y1="52" x2="52" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="52" y1="58" x2="40" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="34" cy="62" r="6" fill="#ff6b35" opacity=".85"/></g><g class="lunge-mid"><line x1="70" y1="52" x2="64" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="52" x2="76" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="64" r="6" fill="#ff6b35" opacity=".85"/></g><g class="lunge-b"><line x1="70" y1="52" x2="88" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="88" y1="58" x2="100" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="106" cy="62" r="6" fill="#ff6b35" opacity=".85"/></g></svg>`,
  mb_russian_twist: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="79" width="60" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/><g><circle cx="70" cy="36" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="43" x2="70" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="76" x2="56" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="66" x2="48" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="76" x2="84" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="66" x2="92" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/></g><g class="lunge-a"><line x1="70" y1="52" x2="52" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="52" y1="58" x2="42" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="33" cy="62" r="9" fill="#ff6b35" opacity=".85"/></g><g class="lunge-mid"><line x1="70" y1="52" x2="64" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="52" x2="76" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="64" r="9" fill="#ff6b35" opacity=".85"/></g><g class="lunge-b"><line x1="70" y1="52" x2="88" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="88" y1="58" x2="98" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="107" cy="62" r="9" fill="#ff6b35" opacity=".85"/></g></svg>`,
  mb_woodchop: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="56" y1="92" x2="84" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g><circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="19" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="50" x2="60" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="72" x2="56" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="50" x2="80" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="72" x2="84" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="56" y1="92" x2="56" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="84" y1="92" x2="84" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-a"><line x1="70" y1="30" x2="82" y2="20" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="20" x2="86" y2="12" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="88" cy="8" r="9" fill="#ff6b35" opacity=".85"/></g><g class="pose-b"><line x1="70" y1="30" x2="60" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="52" x2="52" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="48" cy="70" r="9" fill="#ff6b35" opacity=".85"/></g></svg>`,
  mb_crunch: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="88" width="100" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/><g><line x1="60" y1="80" x2="74" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="66" x2="80" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="82" x2="80" y2="85" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-a"><circle cx="30" cy="76" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="36" y1="78" x2="60" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="76" x2="50" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="54" cy="71" r="9" fill="#ff6b35" opacity=".85"/></g><g class="pose-b"><circle cx="40" cy="62" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="45" y1="66" x2="60" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="49" y1="62" x2="57" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="61" cy="58" r="9" fill="#ff6b35" opacity=".85"/></g></svg>`,
  mat_side_plank: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="88" width="112" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
  <g>
    <line x1="26" y1="84" x2="22" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="90" y1="86" x2="104" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <circle cx="96" cy="59" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="26" y1="84" x2="58" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="74" x2="88" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="88" y1="64" x2="90" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="88" y1="64" x2="84" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="96" cy="57" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="26" y1="84" x2="58" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="72" x2="88" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="88" y1="62" x2="90" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="88" y1="62" x2="84" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`,
  mat_hollow: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="86" width="120" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
  <g class="pose-a">
    <circle cx="36" cy="70" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="44" y1="76" x2="28" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="28" y1="70" x2="14" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="44" y1="76" x2="70" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="84" x2="92" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="92" y1="76" x2="112" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="36" cy="68" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="44" y1="74" x2="28" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="28" y1="68" x2="14" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="44" y1="74" x2="70" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="84" x2="92" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="92" y1="74" x2="112" y2="65" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`,
  mat_deadbug: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="86" width="122" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
  <g>
    <circle cx="22" cy="79" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="29" y1="81" x2="70" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="41" y1="82" x2="42" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="42" y1="67" x2="43" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="83" x2="76" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="76" y1="64" x2="92" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="38" y1="82" x2="37" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="37" y1="67" x2="36" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="83" x2="70" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="64" x2="86" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <line x1="38" y1="82" x2="26" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="26" y1="72" x2="12" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="83" x2="90" y2="78" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="90" y1="78" x2="106" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`,
  mat_bird_dog: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="88" width="120" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
  <g>
    <circle cx="34" cy="52" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="44" y1="60" x2="90" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="44" y1="60" x2="42" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="90" y1="60" x2="94" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="94" y1="86" x2="107" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="44" y1="60" x2="50" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="90" y1="60" x2="86" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="86" y1="86" x2="99" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <line x1="44" y1="60" x2="31" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="31" y1="61" x2="18" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="90" y1="60" x2="109" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="109" y1="54" x2="127" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`,
  mat_mountain_climber: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="88" width="120" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
  <g>
    <circle cx="31" cy="40" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="38" y1="47" x2="36" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="38" y1="47" x2="44" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="38" y1="47" x2="80" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="lunge-a">
    <line x1="80" y1="68" x2="98" y2="77" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="98" y1="77" x2="116" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="68" x2="60" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="64" x2="66" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="lunge-mid">
    <line x1="80" y1="68" x2="98" y2="77" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="98" y1="77" x2="116" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="68" x2="96" y2="79" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="96" y1="79" x2="112" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="lunge-b">
    <line x1="80" y1="68" x2="98" y2="77" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="98" y1="77" x2="116" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="68" x2="61" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="66" x2="67" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`,
  mat_superman: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="84" width="124" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
  <g class="pose-a">
    <circle cx="37" cy="70" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="47" y1="69" x2="31" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="31" y1="62" x2="16" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="47" y1="72" x2="64" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="80" x2="80" y2="81" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="81" x2="99" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="99" y1="74" x2="118" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="37" cy="73" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="47" y1="72" x2="31" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="31" y1="66" x2="16" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="47" y1="75" x2="64" y2="81" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="81" x2="80" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="82" x2="99" y2="77" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="99" y1="77" x2="118" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_rack_carry: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="52" y1="93" x2="88" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <line x1="70" y1="26" x2="56" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="56" y1="38" x2="54" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="26" x2="84" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="38" x2="84" y2="25" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="84" cy="20" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M81,25 Q79,30 84,31 Q89,30 87,25" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-a">
    <circle cx="69" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="69" y1="15" x2="70" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="45" x2="62" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="67" x2="62" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="45" x2="78" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="67" x2="78" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="87" x2="62" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="90" x2="78" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="71" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="71" y1="15" x2="70" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="45" x2="62" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="67" x2="62" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="45" x2="78" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="67" x2="78" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="90" x2="62" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="87" x2="78" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_overhead_carry: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="52" y1="93" x2="88" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <line x1="70" y1="32" x2="57" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="57" y1="42" x2="55" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="32" x2="81" y2="21" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="81" y1="21" x2="84" y2="10" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="84" cy="5" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M81,10 Q79,15 84,16 Q89,15 87,10" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-a">
    <circle cx="69" cy="16" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="69" y1="23" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="70" x2="62" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="70" x2="78" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="87" x2="62" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="90" x2="78" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="71" cy="16" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="71" y1="23" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="70" x2="62" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="70" x2="78" y2="87" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="90" x2="62" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="87" x2="78" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_suitcase: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="52" y1="91" x2="88" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <line x1="67" y1="27" x2="55" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="55" y1="38" x2="52" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="68" y1="27" x2="80" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="80" y1="38" x2="84" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="84" cy="61" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M81,56 Q79,51 84,50 Q89,51 87,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-a">
    <circle cx="65" cy="9" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="65" y1="16" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="46" x2="62" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="68" x2="62" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="46" x2="78" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="68" x2="78" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="85" x2="62" y2="88" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="88" x2="78" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="67" cy="9" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="67" y1="16" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="46" x2="62" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="68" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="46" x2="78" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="68" x2="78" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="85" x2="78" y2="88" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_push_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="44" y1="90" x2="90" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="lunge-a">
      <circle cx="64" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="64" y1="17" x2="64" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="46" x2="63" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="67" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="26" x2="76" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="76" y1="38" x2="76" y2="26" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="76" cy="22" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M73,27 Q71,32 76,33 Q81,32 79,27" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-mid">
      <circle cx="64" cy="17" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="64" y1="24" x2="64" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="52" x2="70" y2="71" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="71" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="33" x2="76" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="76" y1="45" x2="76" y2="33" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="76" cy="29" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M73,34 Q71,39 76,40 Q81,39 79,34" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-b">
      <circle cx="64" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="64" y1="17" x2="64" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="46" x2="63" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="67" x2="62" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="26" x2="74" y2="16" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="74" y1="16" x2="76" y2="3" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="76" cy="-1" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M73,4 Q71,9 76,10 Q81,9 79,4" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="62" y1="88" x2="62" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_floor_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="88" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g>
      <circle cx="24" cy="80" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="31" y1="82" x2="62" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="84" x2="80" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="64" x2="92" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="92" y1="84" x2="92" y2="87" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="40" y1="82" x2="54" y2="79" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="54" y1="79" x2="52" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="44" y1="81" x2="58" y2="78" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="78" x2="56" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="52" cy="63" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M49,68 Q47,73 52,74 Q57,73 55,68" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <circle cx="56" cy="62" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M53,67 Q51,72 56,73 Q61,72 59,67" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <line x1="40" y1="82" x2="40" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="40" y1="68" x2="41" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="44" y1="81" x2="44" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="44" y1="67" x2="45" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="41" cy="50" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M38,55 Q36,60 41,61 Q46,60 44,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <circle cx="45" cy="49" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M42,54 Q40,59 45,60 Q50,59 48,54" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_bottoms_up: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="54" y1="94" x2="86" y2="94" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="19" x2="70" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="47" x2="62" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="69" x2="62" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="47" x2="78" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="78" y1="69" x2="78" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="28" x2="56" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="40" x2="54" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="91" x2="62" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="78" y1="91" x2="78" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="70" y1="28" x2="84" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="40" x2="84" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M81,26 Q79,31 84,32 Q89,31 87,26" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <circle cx="84" cy="21" r="5" fill="#ff6b35" opacity=".85"/>
    </g>
    <g class="pose-b">
      <line x1="70" y1="28" x2="82" y2="20" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="20" x2="85" y2="8" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M82,4 Q80,9 85,10 Q90,9 88,4" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <circle cx="85" cy="-1" r="5" fill="#ff6b35" opacity=".85"/>
    </g>
  </svg>`,
  kb_sa_floor_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="88" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g>
      <circle cx="24" cy="80" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="31" y1="82" x2="62" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="84" x2="80" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="64" x2="92" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="92" y1="84" x2="92" y2="87" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="42" y1="82" x2="52" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="76" x2="60" y2="81" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="40" y1="82" x2="54" y2="79" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="54" y1="79" x2="52" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="52" cy="63" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M49,68 Q47,73 52,74 Q57,73 55,68" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <line x1="40" y1="82" x2="40" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="40" y1="68" x2="41" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="41" cy="50" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M38,55 Q36,60 41,61 Q46,60 44,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_push_up: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="86" width="112" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g>
      <circle cx="44" cy="81" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M41,76 Q39,71 44,70 Q49,71 47,76" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="108" y1="83" x2="110" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <circle cx="28" cy="42" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="34" y1="45" x2="68" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="68" y1="52" x2="98" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="98" y1="58" x2="103" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="103" y1="70" x2="108" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="36" y1="46" x2="40" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="40" y1="58" x2="44" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="25" cy="58" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="32" y1="61" x2="66" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="66" x2="96" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="96" y1="68" x2="102" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="102" y1="76" x2="108" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="34" y1="62" x2="46" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="46" y1="58" x2="44" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_chest_fly: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="88" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g>
      <circle cx="24" cy="80" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="31" y1="82" x2="62" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="84" x2="80" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="64" x2="92" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="92" y1="84" x2="92" y2="87" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="42" y1="82" x2="32" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="32" y1="73" x2="22" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="22" cy="72" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M19,67 Q17,62 22,61 Q27,62 25,67" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="42" y1="82" x2="54" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="54" y1="73" x2="64" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="64" cy="72" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M61,67 Q59,62 64,61 Q69,62 67,67" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <line x1="42" y1="82" x2="39" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="39" y1="68" x2="38" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="38" cy="50" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M35,55 Q33,60 38,61 Q43,60 41,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="42" y1="82" x2="46" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="46" y1="68" x2="47" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="47" cy="50" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M44,55 Q42,60 47,61 Q52,60 50,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_close_grip_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="88" width="118" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
    <g>
      <circle cx="24" cy="80" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="31" y1="82" x2="62" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="84" x2="80" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="64" x2="92" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="92" y1="84" x2="92" y2="87" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="40" y1="82" x2="54" y2="81" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="54" y1="81" x2="56" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="44" y1="81" x2="58" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="80" x2="58" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="57" cy="63" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M54,68 Q52,73 57,74 Q62,73 60,68" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <line x1="40" y1="82" x2="48" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="48" y1="70" x2="54" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="44" y1="81" x2="51" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="51" y1="69" x2="56" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="55" cy="53" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M52,58 Q50,63 55,64 Q60,63 58,58" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_lateral_raise: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="50" y1="93" x2="90" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="15" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="48" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="70" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="48" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="78" y1="70" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="70" y1="26" x2="60" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="38" x2="56" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="56" cy="58" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M53,53 Q51,48 56,47 Q61,48 59,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="70" y1="26" x2="80" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="38" x2="84" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="84" cy="58" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M81,53 Q79,48 84,47 Q89,48 87,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <line x1="70" y1="26" x2="56" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="28" x2="42" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="42" cy="36" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M39,31 Q37,26 42,25 Q47,26 45,31" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="70" y1="26" x2="84" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="28" x2="98" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="98" cy="36" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M95,31 Q93,26 98,25 Q103,26 101,31" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_front_raise: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="42" y1="90" x2="100" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <circle cx="60" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="60" y1="17" x2="60" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="46" x2="58" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="66" x2="56" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="46" x2="62" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="66" x2="64" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="88" x2="56" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="64" y1="88" x2="64" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="60" y1="26" x2="63" y2="41" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="41" x2="65" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="65" cy="61" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M62,56 Q60,51 65,50 Q70,51 68,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <line x1="60" y1="26" x2="75" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="75" y1="28" x2="90" y2="29" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="90" cy="35" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M87,30 Q85,25 90,24 Q95,25 93,30" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_arnold_press: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="54" y1="95" x2="86" y2="95" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <circle cx="70" cy="18" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="25" x2="70" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="54" x2="62" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="76" x2="58" y2="93" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="54" x2="78" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="78" y1="76" x2="82" y2="93" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="93" x2="58" y2="96" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="82" y1="93" x2="82" y2="96" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-a">
      <line x1="70" y1="34" x2="64" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="47" x2="59" y2="35" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="59" cy="31" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M56,36 Q54,41 59,42 Q64,41 62,36" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="70" y1="34" x2="76" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="76" y1="47" x2="81" y2="35" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="81" cy="31" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M78,36 Q76,41 81,42 Q86,41 84,36" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="lunge-mid">
      <line x1="70" y1="34" x2="56" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="36" x2="55" y2="22" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="55" cy="18" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M52,23 Q50,28 55,29 Q60,28 58,23" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="70" y1="34" x2="84" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="36" x2="85" y2="22" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="85" cy="18" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M82,23 Q80,28 85,29 Q90,28 88,23" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="lunge-b">
      <line x1="70" y1="34" x2="60" y2="23" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="23" x2="63" y2="11" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="63" cy="6" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M60,11 Q58,16 63,17 Q68,16 66,11" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="70" y1="34" x2="80" y2="23" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="23" x2="77" y2="11" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="77" cy="6" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M74,11 Q72,16 77,17 Q82,16 80,11" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  mb_chest_pass: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="50" y1="93" x2="90" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="15" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="48" x2="62" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="70" x2="58" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="48" x2="78" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="78" y1="70" x2="82" y2="91" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="91" x2="58" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="82" y1="91" x2="82" y2="94" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <line x1="70" y1="26" x2="56" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="30" x2="63" y2="35" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="84" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="30" x2="77" y2="35" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="38" r="9" fill="#ff6b35" opacity=".85"/>
    </g>
    <g class="pose-b">
      <line x1="70" y1="26" x2="60" y2="37" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="37" x2="65" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="80" y2="37" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="37" x2="75" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="58" r="9" fill="#ff6b35" opacity=".85"/>
    </g>
  </svg>`,
  kb_row: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="54" y1="92" x2="80" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="99" cy="53" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="46" y1="64" x2="70" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="57" x2="90" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="46" y1="64" x2="64" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="74" x2="66" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="90" y1="55" x2="78" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="66" x2="65" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="66" y1="90" x2="66" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="90" y1="56" x2="90" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="90" y1="70" x2="90" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="90" cy="89" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M87,84 Q85,79 90,78 Q95,79 93,84" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="90" y1="56" x2="98" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="98" y1="44" x2="88" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="88" cy="64" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M85,59 Q83,54 88,53 Q93,54 91,59" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_gorilla_row: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="44" y1="92" x2="96" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="70" cy="34" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="41" x2="70" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="58" x2="52" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="52" y1="70" x2="48" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="58" x2="88" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="88" y1="70" x2="92" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="48" y1="89" x2="48" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="92" y1="89" x2="92" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="lunge-a">
    <line x1="70" y1="45" x2="84" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="84" y1="38" x2="77" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="77" cy="58" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M74,53 Q72,48 77,47 Q82,48 80,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="45" x2="64" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="60" x2="58" y2="75" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="58" cy="87" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M55,82 Q53,77 58,76 Q63,77 61,82" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="lunge-mid">
    <line x1="70" y1="45" x2="64" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="60" x2="58" y2="75" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="58" cy="87" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M55,82 Q53,77 58,76 Q63,77 61,82" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="45" x2="76" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="76" y1="60" x2="82" y2="75" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="82" cy="87" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M79,82 Q77,77 82,76 Q87,77 85,82" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="lunge-b">
    <line x1="70" y1="45" x2="56" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="56" y1="38" x2="63" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="63" cy="58" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M60,53 Q58,48 63,47 Q68,48 66,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="45" x2="76" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="76" y1="60" x2="82" y2="75" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="82" cy="87" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M79,82 Q77,77 82,76 Q87,77 85,82" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_high_pull: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="93" x2="90" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g class="pose-a">
    <circle cx="70" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="21" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="61" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="61" y1="70" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="50" x2="79" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="79" y1="70" x2="82" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="28" x2="60" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="40" x2="58" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="28" x2="70" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="44" x2="69" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="69" cy="63" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M66,58 Q64,53 69,52 Q74,53 72,58" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="90" x2="82" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-b">
    <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="15" x2="70" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="47" x2="63" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="63" y1="69" x2="58" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="47" x2="77" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="77" y1="69" x2="82" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="25" x2="60" y2="37" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="37" x2="58" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="25" x2="85" y2="20" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="85" y1="20" x2="75" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="75" cy="34" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M72,29 Q70,24 75,23 Q80,24 78,29" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="58" y1="90" x2="58" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="82" y1="90" x2="82" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`,
  kb_upright_row: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="54" y1="92" x2="86" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="70" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="17" x2="70" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="47" x2="62" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="68" x2="62" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="47" x2="78" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="68" x2="78" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="89" x2="62" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="89" x2="78" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="70" y1="27" x2="65" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="65" y1="42" x2="68" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="27" x2="75" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="75" y1="42" x2="72" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="60" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,55 Q65,50 70,49 Q75,50 73,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="70" y1="27" x2="55" y2="24" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="55" y1="24" x2="64" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="27" x2="85" y2="24" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="85" y1="24" x2="76" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="38" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,33 Q65,28 70,27 Q75,28 73,33" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_shrug: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="52" y1="92" x2="88" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="19" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="62" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="68" x2="62" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="78" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="68" x2="78" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="89" x2="62" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="89" x2="78" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="70" y1="29" x2="58" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="42" x2="56" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="29" x2="82" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="82" y1="42" x2="84" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="56" cy="62" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M53,57 Q51,52 56,51 Q61,52 59,57" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <circle cx="84" cy="62" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M81,57 Q79,52 84,51 Q89,52 87,57" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="70" y1="20" x2="58" y2="33" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="33" x2="56" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="20" x2="82" y2="33" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="82" y1="33" x2="84" y2="47" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="56" cy="53" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M53,48 Q51,43 56,42 Q61,43 59,48" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <circle cx="84" cy="53" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M81,48 Q79,43 84,42 Q89,43 87,48" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_reverse_fly: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="93" x2="90" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="70" cy="26" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="33" x2="70" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="58" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="70" x2="56" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="52" x2="82" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="82" y1="70" x2="84" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="56" y1="90" x2="56" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="84" y1="90" x2="84" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="70" y1="38" x2="64" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="64" y1="50" x2="62" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="62" cy="68" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M59,63 Q57,58 62,57 Q67,58 65,63" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="38" x2="76" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="76" y1="50" x2="78" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="78" cy="68" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M75,63 Q73,58 78,57 Q83,58 81,63" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="70" y1="38" x2="57" y2="34" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="57" y1="34" x2="45" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="45" cy="36" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M42,31 Q40,26 45,25 Q50,26 48,31" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="70" y1="38" x2="83" y2="34" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="83" y1="34" x2="95" y2="30" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="95" cy="36" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M92,31 Q90,26 95,25 Q100,26 98,31" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_renegade_row: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="86" width="105" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
  <g>
    <circle cx="28" cy="44" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="34" y1="48" x2="68" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="68" y1="52" x2="98" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="98" y1="56" x2="106" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="98" y1="56" x2="94" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="106" y1="82" x2="108" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="94" y1="82" x2="92" y2="85" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="lunge-a">
    <line x1="36" y1="50" x2="34" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="34" y1="60" x2="32" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="32" cy="81" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M29,76 Q27,71 32,70 Q37,71 35,76" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="44" y1="51" x2="52" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="52" y1="44" x2="50" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="50" cy="60" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M47,55 Q45,50 50,49 Q55,50 53,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="lunge-mid">
    <line x1="36" y1="50" x2="34" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="34" y1="60" x2="32" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="32" cy="81" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M29,76 Q27,71 32,70 Q37,71 35,76" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="44" y1="51" x2="47" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="47" y1="61" x2="46" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="46" cy="81" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M43,76 Q41,71 46,70 Q51,71 49,76" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="lunge-b">
    <line x1="36" y1="50" x2="43" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="43" y1="42" x2="40" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="40" cy="58" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M37,53 Q35,48 40,47 Q45,48 43,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    <line x1="44" y1="51" x2="47" y2="61" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="47" y1="61" x2="46" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="46" cy="81" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M43,76 Q41,71 46,70 Q51,71 49,76" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_tricep_ext: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="46" y1="93" x2="80" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="60" cy="24" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="60" y1="31" x2="60" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="58" x2="56" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="56" y1="74" x2="56" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="60" y1="58" x2="66" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="66" y1="74" x2="66" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="56" y1="90" x2="56" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="66" y1="90" x2="66" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="60" y1="36" x2="68" y2="24" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="68" y1="24" x2="72" y2="11" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="72" cy="5" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M69,10 Q67,15 72,16 Q77,15 75,10" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="68" y1="24" x2="54" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="51" cy="35" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M48,30 Q46,25 51,24 Q56,25 54,30" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_crush_curl: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="54" y1="92" x2="86" y2="92" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="70" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="70" y1="17" x2="70" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="62" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="68" x2="62" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="48" x2="78" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="68" x2="78" y2="89" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="89" x2="62" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="78" y1="89" x2="78" y2="92" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="70" y1="27" x2="62" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="70" y1="27" x2="78" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="62" y1="40" x2="67" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="40" x2="73" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="60" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,55 Q65,50 70,49 Q75,50 73,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="62" y1="40" x2="67" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="78" y1="40" x2="73" y2="28" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="23" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M67,18 Q65,13 70,12 Q75,13 73,18" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_skull_crusher: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="86" width="110" height="3" rx="1.5" fill="#ff6b35" opacity=".5"/>
  <g>
    <circle cx="26" cy="76" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="33" y1="78" x2="62" y2="80" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="80" x2="72" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="72" y1="64" x2="78" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="80" x2="75" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="75" y1="66" x2="81" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="38" y1="78" x2="38" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="38" y1="58" x2="38" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="38" cy="38" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M35,43 Q33,48 38,49 Q43,48 41,43" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="38" y1="58" x2="25" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="23" cy="68" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M20,63 Q18,58 23,57 Q28,58 26,63" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_hammer_curl: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line x1="50" y1="91" x2="80" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
  <g>
    <circle cx="64" cy="14" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
    <line x1="64" y1="21" x2="62" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="50" x2="58" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="70" x2="58" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="50" x2="66" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="66" y1="70" x2="66" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="58" y1="88" x2="58" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="66" y1="88" x2="66" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    <line x1="64" y1="30" x2="70" y2="43" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <g class="pose-a">
    <line x1="70" y1="43" x2="72" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="72" cy="63" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M69,58 Q67,53 72,52 Q77,53 75,58" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
  <g class="pose-b">
    <line x1="70" y1="43" x2="77" y2="31" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="80" cy="26" r="5" fill="#ff6b35" opacity=".85"/>
    <path d="M77,31 Q75,36 80,37 Q85,36 83,31" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
  </g>
</svg>`,
  kb_sumo: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="44" y1="90" x2="96" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="pose-a">
      <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="15" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="58" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="66" x2="48" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="82" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="66" x2="92" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="66" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="44" x2="68" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="74" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="74" y1="44" x2="72" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="61" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,56 Q65,51 70,50 Q75,51 73,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="48" y1="88" x2="45" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="92" y1="88" x2="95" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="70" cy="22" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="29" x2="70" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="56" x2="52" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="68" x2="48" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="56" x2="88" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="88" y1="68" x2="92" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="40" x2="66" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="55" x2="68" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="40" x2="74" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="74" y1="55" x2="72" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="71" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,66 Q65,61 70,60 Q75,61 73,66" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="48" y1="88" x2="45" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="92" y1="88" x2="95" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_cossack: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="90" x2="96" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="pose-a"><circle cx="70" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="17" x2="70" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="44" x2="58" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="66" x2="52" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="44" x2="82" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="82" y1="66" x2="88" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="64" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="76" y2="38" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="42" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,37 Q65,32 70,31 Q75,32 73,37" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="52" y1="90" x2="52" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="88" y1="90" x2="88" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-b"><circle cx="84" cy="42" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="84" y1="49" x2="84" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="66" x2="92" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="92" y1="76" x2="90" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="66" x2="64" y2="84" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="84" x2="46" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="52" x2="78" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="84" y1="52" x2="74" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="72" cy="66" r="5" fill="#ff6b35" opacity=".85"/><path d="M69,61 Q67,56 72,55 Q77,56 75,61" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="90" y1="90" x2="90" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="46" y1="88" x2="46" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  kb_front_squat: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="52" y1="93" x2="88" y2="93" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="pose-a"><circle cx="70" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="19" x2="70" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="50" x2="62" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="62" y1="72" x2="58" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="50" x2="78" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="72" x2="82" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="28" x2="60" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="42" x2="66" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="28" x2="80" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="42" x2="74" y2="32" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="32" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,27 Q65,22 70,21 Q75,22 73,27" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="58" y1="92" x2="58" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="92" x2="82" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-b"><circle cx="70" cy="26" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="33" x2="70" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="62" x2="54" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="54" y1="72" x2="58" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="62" x2="86" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="86" y1="72" x2="82" y2="92" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="42" x2="60" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="56" x2="66" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="42" x2="80" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="56" x2="74" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="46" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,41 Q65,36 70,35 Q75,36 73,41" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="58" y1="92" x2="58" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="82" y1="92" x2="82" y2="95" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  kb_split_squat: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="38" y1="90" x2="88" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="pose-a">
      <circle cx="62" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="62" y1="17" x2="60" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="48" x2="70" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="66" x2="74" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="48" x2="52" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="68" x2="46" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="29" x2="64" y2="45" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="45" x2="64" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="64" cy="62" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M61,57 Q59,52 64,51 Q69,52 67,57" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="74" y1="88" x2="74" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="46" y1="88" x2="46" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="61" cy="26" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="61" y1="33" x2="58" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="60" x2="73" y2="69" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="73" y1="69" x2="74" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="60" x2="49" y2="78" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="49" y1="78" x2="46" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="45" x2="63" y2="59" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="59" x2="63" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="63" cy="75" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M60,70 Q58,65 63,64 Q68,65 66,70" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="74" y1="88" x2="74" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="46" y1="88" x2="46" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_lateral_lunge: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="34" y1="90" x2="98" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/><g class="pose-a"><circle cx="70" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="70" y1="17" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="46" x2="64" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="68" x2="62" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="46" x2="76" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="76" y1="68" x2="78" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="64" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="70" y1="26" x2="76" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="44" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,39 Q65,34 70,33 Q75,34 73,39" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="62" y1="90" x2="62" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="90" x2="78" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g><g class="pose-b"><circle cx="80" cy="26" r="7" stroke="#e0e0e0" stroke-width="2.5"/><line x1="80" y1="33" x2="78" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="56" x2="92" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="92" y1="68" x2="96" y2="90" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="78" y1="56" x2="58" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="58" y1="72" x2="38" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="80" y1="40" x2="74" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><line x1="74" y1="54" x2="70" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/><circle cx="70" cy="68" r="5" fill="#ff6b35" opacity=".85"/><path d="M67,63 Q65,58 70,57 Q75,58 73,63" stroke="#ff6b35" stroke-width="1.5" fill="none"/><line x1="96" y1="90" x2="96" y2="93" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/><line x1="38" y1="88" x2="38" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/></g></svg>`,
  kb_step_up: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="34" y1="98" x2="112" y2="98" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <rect x="72" y="84" width="30" height="14" rx="1" stroke="#e0e0e0" stroke-width="2" opacity=".3"/>
    </g>
    <g class="lunge-a">
      <circle cx="48" cy="22" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="48" y1="29" x2="48" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="48" y1="58" x2="46" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="46" y1="76" x2="44" y2="96" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="48" y1="58" x2="50" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="50" y1="76" x2="52" y2="96" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="48" y1="40" x2="51" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="51" y1="55" x2="51" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="51" cy="72" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M48,67 Q46,62 51,61 Q56,62 54,67" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="44" y1="96" x2="44" y2="99" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="52" y1="96" x2="52" y2="99" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-mid">
      <circle cx="52" cy="18" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="52" y1="25" x2="53" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="53" y1="54" x2="68" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="68" y1="62" x2="76" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="53" y1="54" x2="49" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="49" y1="74" x2="46" y2="96" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="36" x2="55" y2="51" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="55" y1="51" x2="55" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="55" cy="68" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M52,63 Q50,58 55,57 Q60,58 58,63" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="76" y1="82" x2="76" y2="85" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="46" y1="96" x2="46" y2="99" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-b">
      <circle cx="84" cy="9" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="84" y1="16" x2="84" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="46" x2="85" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="85" y1="64" x2="86" y2="82" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="46" x2="72" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="72" y1="52" x2="74" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="84" y1="28" x2="87" y2="43" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="87" y1="43" x2="87" y2="55" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="87" cy="60" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M84,55 Q82,50 87,49 Q92,50 90,55" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="86" y1="82" x2="86" y2="85" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_curtsy_lunge: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="52" y1="90" x2="98" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="pose-a">
      <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="15" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="63" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="67" x2="60" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="77" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="77" y1="67" x2="80" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="61" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="36" x2="66" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="79" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="79" y1="36" x2="74" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="42" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,37 Q65,32 70,31 Q75,32 73,37" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="60" y1="88" x2="60" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="80" y1="88" x2="80" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="70" cy="22" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="29" x2="72" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="72" y1="58" x2="80" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="70" x2="80" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="72" y1="58" x2="74" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="74" y1="76" x2="90" y2="86" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="71" y1="40" x2="62" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="50" x2="67" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="71" y1="40" x2="80" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="50" x2="75" y2="54" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="71" cy="56" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M68,51 Q66,46 71,45 Q76,46 74,51" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="80" y1="88" x2="80" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="90" y1="86" x2="90" y2="89" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_bulgarian_split: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="24" y1="90" x2="104" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <rect x="28" y="76" width="24" height="14" rx="1" stroke="#e0e0e0" stroke-width="2" opacity=".3"/>
      <line x1="74" y1="88" x2="74" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="42" y1="74" x2="38" y2="76" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <circle cx="66" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="66" y1="17" x2="64" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="46" x2="70" y2="66" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="66" x2="74" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="46" x2="52" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="60" x2="42" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="65" y1="28" x2="67" y2="44" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="44" x2="67" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="67" cy="61" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M64,56 Q62,51 67,50 Q72,51 70,56" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <circle cx="64" cy="26" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="64" y1="33" x2="60" y2="60" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="60" x2="75" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="75" y1="68" x2="74" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="60" x2="49" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="49" y1="76" x2="42" y2="74" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="63" y1="42" x2="65" y2="57" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="65" y1="57" x2="65" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="65" cy="73" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M62,68 Q60,63 65,62 Q70,63 68,68" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_squat_jump: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="46" y1="90" x2="94" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="lunge-a">
      <circle cx="70" cy="24" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="31" x2="70" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="62" x2="52" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="70" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="62" x2="88" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="88" y1="70" x2="86" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="60" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="56" x2="66" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="80" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="56" x2="74" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="65" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,60 Q65,55 70,54 Q75,55 73,60" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="86" y1="88" x2="86" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-mid">
      <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="15" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="58" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="67" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="82" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="67" x2="86" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="60" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="40" x2="66" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="80" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="40" x2="74" y2="49" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="50" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,45 Q65,40 70,39 Q75,40 73,45" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="86" y1="88" x2="86" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="lunge-b">
      <circle cx="70" cy="7" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="14" x2="70" y2="42" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="61" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="58" x2="59" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="79" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="79" y1="58" x2="81" y2="76" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="24" x2="60" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="60" y1="36" x2="66" y2="43" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="24" x2="80" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="36" x2="74" y2="43" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="44" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M67,39 Q65,34 70,33 Q75,34 73,39" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="59" y1="76" x2="59" y2="79" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="81" y1="76" x2="81" y2="79" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  kb_pistol_squat: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="90" x2="98" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g>
      <line x1="60" y1="88" x2="60" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-a">
      <circle cx="62" cy="10" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="62" y1="17" x2="62" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="46" x2="61" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="67" x2="60" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="46" x2="72" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="72" y1="58" x2="78" y2="72" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="62" y1="28" x2="72" y2="31" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="72" y1="31" x2="80" y2="33" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="81" cy="39" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M78,34 Q76,29 81,28 Q86,29 84,34" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
    <g class="pose-b">
      <circle cx="58" cy="33" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="58" y1="40" x2="54" y2="64" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="54" y1="64" x2="69" y2="73" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="69" y1="73" x2="60" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="54" y1="64" x2="70" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="67" x2="86" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="57" y1="46" x2="67" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="67" y1="48" x2="75" y2="50" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="76" cy="56" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M73,51 Q71,46 76,45 Q81,46 79,51" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
    </g>
  </svg>`,
  kb_calf_raise: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="48" y1="91" x2="90" y2="91" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="pose-a">
      <circle cx="66" cy="12" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="66" y1="19" x2="66" y2="48" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="48" x2="64" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="68" x2="63" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="48" x2="68" y2="68" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="68" y1="68" x2="69" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="30" x2="69" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="69" y1="46" x2="69" y2="58" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="69" cy="63" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M66,58 Q64,53 69,52 Q74,53 72,58" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="63" y1="88" x2="67" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="69" y1="88" x2="73" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="66" cy="7" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="66" y1="14" x2="66" y2="43" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="43" x2="64" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="64" y1="63" x2="64" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="43" x2="68" y2="63" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="68" y1="63" x2="70" y2="83" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="66" y1="25" x2="69" y2="41" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="69" y1="41" x2="69" y2="53" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="69" cy="58" r="5" fill="#ff6b35" opacity=".85"/>
      <path d="M66,53 Q64,48 69,47 Q74,48 72,53" stroke="#ff6b35" stroke-width="1.5" fill="none"/>
      <line x1="64" y1="83" x2="67" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="70" y1="83" x2="73" y2="90" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
  mb_squat: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="46" y1="90" x2="94" y2="90" stroke="#e0e0e0" stroke-width="2" stroke-linecap="round" opacity=".15"/>
    <g class="pose-a">
      <circle cx="70" cy="8" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="15" x2="70" y2="46" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="58" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="67" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="82" y2="67" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="67" x2="86" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="61" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="36" x2="65" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="26" x2="79" y2="36" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="79" y1="36" x2="75" y2="40" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="41" r="9" fill="#ff6b35" opacity=".85"/>
      <line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="86" y1="88" x2="86" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="pose-b">
      <circle cx="70" cy="24" r="7" stroke="#e0e0e0" stroke-width="2.5"/>
      <line x1="70" y1="31" x2="70" y2="62" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="62" x2="52" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="52" y1="70" x2="54" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="62" x2="88" y2="70" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="88" y1="70" x2="86" y2="88" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="61" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="61" y1="52" x2="65" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="70" y1="42" x2="79" y2="52" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="79" y1="52" x2="75" y2="56" stroke="#e0e0e0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="70" cy="57" r="9" fill="#ff6b35" opacity=".85"/>
      <line x1="54" y1="88" x2="54" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
      <line x1="86" y1="88" x2="86" y2="91" stroke="#e0e0e0" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`,
};

// ==================== SETTINGS ====================
const ALL_WEIGHTS = [8,12,16,20,24,28];
const KG_TO_LB = {8:18,12:26,16:35,20:44,24:53,28:62};

function setUnit(unit) {
  const s = getSettings();
  s.unit = unit;
  saveSettingsToStorage(s);
  renderUnitToggle();
  renderBodyWeightField();
  renderRestToggle();
  renderSettingsChips();
  updatePrefWeightDisplay();
}
const REST_OPTIONS = [0, 30, 45, 60, 90, 120];
const REST_LABELS = { 0:'Off', 30:'30s', 45:'45s', 60:'1:00', 90:'1:30', 120:'2:00' };
function setRestSec(sec) {
  const s = getSettings(); s.restSec = sec; saveSettingsToStorage(s); renderRestToggle();
}
function renderRestToggle() {
  const el = document.getElementById('rest-toggle');
  if (!el) return;
  const cur = getRestSec();
  el.innerHTML = REST_OPTIONS.map(r =>
    `<button class="toggle-btn${r === cur ? ' active' : ''}" onclick="setRestSec(${r})">${REST_LABELS[r]}</button>`
  ).join('');
}
function renderUnitToggle() {
  const unit = getSettings().unit || 'lb';
  document.querySelectorAll('#unit-toggle .toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.unit === unit);
  });
}

// ---- Body weight + calorie estimate ----
const DEFAULT_BODY_KG = 75;
// ~8 METs: vigorous kettlebell circuit training (Compendium of Physical Activities).
const KB_WORKOUT_MET = 8;
const LB_PER_KG = 2.20462;
function getBodyWeightKg() { return getSettings().bodyWeightKg || null; }
function setBodyWeight(val) {
  const s = getSettings();
  const n = parseFloat(val);
  if (!n || n <= 0) delete s.bodyWeightKg;
  else s.bodyWeightKg = Math.round(((s.unit || 'lb') === 'kg' ? n : n / LB_PER_KG) * 10) / 10;
  saveSettingsToStorage(s);
  renderBodyWeightField();
  if (typeof renderLog === 'function') renderLog();
}
function renderBodyWeightField() {
  const input = document.getElementById('body-weight');
  if (!input) return;
  const unit = getSettings().unit || 'lb';
  const kg = getBodyWeightKg();
  input.value = kg ? Math.round(unit === 'kg' ? kg : kg * LB_PER_KG) : '';
  document.getElementById('body-weight-unit').textContent = unit;
}
function estimateCalories(durationSec) {
  if (!durationSec || durationSec <= 0) return 0;
  const kg = getBodyWeightKg() || DEFAULT_BODY_KG;
  return Math.round(KB_WORKOUT_MET * kg * (durationSec / 3600));
}
function getOwnedWeights() { return getSettings().owned || []; }
function getPreferredWeight() { return getSettings().preferred || null; }

function getAvailableExercises() {
  const s = getSettings();
  const diff = s.difficulty || 'intermediate';
  const allowed = diff === 'beginner' ? ['beginner']
    : diff === 'intermediate' ? ['beginner','intermediate']
    : ['beginner','intermediate','advanced'];
  const extraEq = s.extraEquipment || [];
  return EXERCISES.filter(ex => {
    if (!allowed.includes(ex.difficulty)) return false;
    if (ex.equipment === 'slam_ball' && !extraEq.includes('slam_ball')) return false;
    if (ex.equipment === 'medicine_ball' && !extraEq.includes('medicine_ball')) return false;
    return true;
  });
}

function updateDifficultyCount(level) {
  const levels = { beginner: ['beginner'], intermediate: ['beginner','intermediate'], advanced: ['beginner','intermediate','advanced'] };
  const available = EXERCISES.filter(e => levels[level].includes(e.difficulty)).length;
  const total = EXERCISES.length;
  const el = document.getElementById('difficulty-count');
  if (el) el.textContent = `${available} of ${total} exercises available`;
}

function setDifficulty(level) {
  const s = getSettings();
  s.difficulty = level;
  saveSettingsToStorage(s);
  document.querySelectorAll('#difficulty-toggle .toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.toLowerCase() === level);
  });
  updateDifficultyCount(level);
  if (buildMode === 'manual') renderExerciseList();
}

function openSettings() {
  document.getElementById('settings-modal').classList.add('show');
  const s = getSettings();
  renderUnitToggle();
  renderBodyWeightField();
  renderRestToggle();
  const diff = s.difficulty || 'intermediate';
  document.querySelectorAll('#difficulty-toggle .toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.toLowerCase() === diff);
  });
  updateDifficultyCount(diff);
  renderSettingsChips();
  const stretchToggle = document.getElementById('stretch-on-open');
  if (stretchToggle) stretchToggle.checked = s.stretchOnOpen !== false;
}
function closeSettings() {
  document.getElementById('settings-modal').classList.remove('show');
  updatePrefWeightDisplay();
  initGearShelf();
  renderEquipChips();
}

function kettlebellPath(cx, cy, r) {
  const a = 52 * Math.PI / 180;
  const lx = cx - r * Math.sin(a);
  const ly = cy - r * Math.cos(a);
  const rx = cx + r * Math.sin(a);
  const handleH = r * 0.5;
  const cornerR = Math.min(r * 0.13, 9);
  const topY = ly - handleH;
  return [
    `M ${lx.toFixed(1)} ${ly.toFixed(1)}`,
    `L ${lx.toFixed(1)} ${(topY + cornerR).toFixed(1)}`,
    `Q ${lx.toFixed(1)} ${topY.toFixed(1)} ${(lx + cornerR).toFixed(1)} ${topY.toFixed(1)}`,
    `L ${(rx - cornerR).toFixed(1)} ${topY.toFixed(1)}`,
    `Q ${rx.toFixed(1)} ${topY.toFixed(1)} ${rx.toFixed(1)} ${(topY + cornerR).toFixed(1)}`,
    `L ${rx.toFixed(1)} ${ly.toFixed(1)}`,
    `A ${r} ${r} 0 1 1 ${lx.toFixed(1)} ${ly.toFixed(1)}`,
    'Z'
  ].join(' ');
}

function renderSettingsChips() {
  const s = getSettings();
  const owned = s.owned || [];
  const preferred = s.preferred || null;
  const unit = s.unit || 'lb';
  const formatWt = (kg) => unit === 'kg' ? `${kg} kg` : `${KG_TO_LB[kg]} lb`;

  // --- Nested kettlebell SVG ---
  const svgW = 300, svgH = 300;
  const cx = svgW / 2, cy = svgH * 0.52;
  const maxR = 118, minR = 22;
  const n = ALL_WEIGHTS.length;
  const reversed = [...ALL_WEIGHTS].reverse(); // 48 down to 8

  let shapes = '';
  let labels = '';

  reversed.forEach((w, i) => {
    const r = maxR - (maxR - minR) * (i / (n - 1));
    const isOwned = owned.includes(w);
    const path = kettlebellPath(cx, cy, r);

    const fill = isOwned ? 'rgba(255,107,53,0.13)' : 'rgba(255,255,255,0.02)';
    const stroke = isOwned ? 'var(--accent)' : 'var(--border)';
    const sw = isOwned ? 2.2 : 1;

    shapes += `<path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" onclick="toggleOwnedWeight(${w})" />`;

    // Place weight label at bottom of each ring
    const bottomY = cy + r;
    const nextR = i < n - 1 ? maxR - (maxR - minR) * ((i + 1) / (n - 1)) : 0;
    const nextBottomY = cy + nextR;
    const labelY = (bottomY + nextBottomY) / 2 + 3.5;
    const textColor = isOwned ? 'var(--accent)' : 'var(--text2)';
    const fontSize = i === n - 1 ? 10 : 8.5;
    const fontWeight = isOwned ? 700 : 500;

    labels += `<text x="${cx}" y="${labelY}" text-anchor="middle" fill="${textColor}" font-size="${fontSize}" font-weight="${fontWeight}" style="cursor:pointer" onclick="toggleOwnedWeight(${w})">${formatWt(w)}</text>`;
  });

  const svg = `<svg class="kb-nest-svg" viewBox="0 0 ${svgW} ${svgH}" width="100%" style="max-width:260px;margin:0 auto;display:block">${shapes}${labels}</svg>`;
  document.getElementById('owned-weights').innerHTML = svg;

  // Preferred weight chips
  document.getElementById('preferred-weight').innerHTML = owned.map(w =>
    `<div class="weight-chip ${preferred === w ? 'preferred' : ''}" onclick="setPreferredWeight(${w})">${formatWt(w)}</div>`
  ).join('');

  // Extra equipment toggles
  const extraEq = s.extraEquipment || [];
  const extraEquipEl = document.getElementById('extra-equipment-toggles');
  if (extraEquipEl) {
    const sbCount = EXERCISES.filter(e => e.equipment === 'slam_ball').length;
    const mbCount = EXERCISES.filter(e => e.equipment === 'medicine_ball').length;
    extraEquipEl.innerHTML = [
      { id:'slam_ball', name:'Slam Ball', count:sbCount },
      { id:'medicine_ball', name:'Medicine Ball', count:mbCount }
    ].map(eq => {
      const active = extraEq.includes(eq.id);
      return `<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--surface2);border-radius:8px;border:1px solid ${active ? 'var(--accent)' : 'var(--border)'};margin-bottom:6px">
        <div>
          <div style="font-size:13px;font-weight:600;color:${active ? 'var(--accent)' : 'var(--text)'}">${eq.name}</div>
          <div style="font-size:11px;color:var(--text2)">${eq.count} exercises</div>
        </div>
        <div class="eq-toggle${active ? ' active' : ''}" onclick="toggleExtraEquipment('${eq.id}')">${active ? 'On' : 'Off'}</div>
      </div>`;
    }).join('');
  }
}

function toggleOwnedWeight(w) {
  const s = getSettings();
  const owned = s.owned || [];
  const idx = owned.indexOf(w);
  if (idx >= 0) owned.splice(idx, 1); else owned.push(w);
  owned.sort((a,b) => a-b);
  s.owned = owned;
  if (!owned.includes(s.preferred)) s.preferred = owned[0];
  saveSettingsToStorage(s);
  renderSettingsChips();
}

function setPreferredWeight(w) {
  const s = getSettings();
  s.preferred = w;
  saveSettingsToStorage(s);
  renderSettingsChips();
}

function toggleExtraEquipment(eq) {
  const s = getSettings();
  const extra = s.extraEquipment || [];
  const idx = extra.indexOf(eq);
  if (idx >= 0) extra.splice(idx, 1); else extra.push(eq);
  s.extraEquipment = extra;
  saveSettingsToStorage(s);
  renderSettingsChips();
  renderEquipChips();
  if (buildMode === 'manual') renderExerciseList();
}

// Generate screen weight line. New users pick a bell right here instead of hunting in Settings.
function updatePrefWeightDisplay() {
  const el = document.getElementById('weight-note');
  if (!el) return;
  const s = getSettings();
  const unit = s.unit || 'lb';
  const fmt = kg => unit === 'kg' ? `${kg} kg` : `${KG_TO_LB[kg]} lb`;
  if (!s.preferred) {
    el.classList.add('needs-weight');
    el.innerHTML = `<div class="weight-note-title">Which kettlebell are you using?</div>
      <div class="weight-chips">${ALL_WEIGHTS.map(kg =>
        `<button class="weight-chip" onclick="pickFirstWeight(${kg})">${fmt(kg)}</button>`).join('')}</div>
      <div class="weight-note-sub">You can add more bells in Settings later.</div>`;
  } else {
    el.classList.remove('needs-weight');
    el.innerHTML = `<span>Kettlebell: <strong>${fmt(s.preferred)}</strong></span>
      <button class="weight-note-change" onclick="openSettings()">Change</button>`;
  }
}
function pickFirstWeight(kg) {
  const s = getSettings();
  s.preferred = kg;
  s.owned = [...new Set([...(s.owned || []), kg])].sort((a, b) => a - b);
  saveSettingsToStorage(s);
  updatePrefWeightDisplay();
  // Fill in any "—" weights on a workout that was built before a weight was chosen.
  const label = (s.unit || 'lb') === 'kg' ? `${kg} kg` : `${KG_TO_LB[kg]} lb`;
  let changed = false;
  currentWorkout.forEach(item => { if (item.weight === '—') { item.weight = label; changed = true; } });
  if (changed) renderCurrentWorkout();
}

// ==================== WORKOUT TIMER ====================
// Wall-clock timing: elapsed = now - start - paused time. A tick counter drifts and stops
// when iOS suspends the page (screen lock, app switch); timestamps don't.
let timerStartMs = 0;
let timerPausedTotalMs = 0;
let timerPauseStartMs = null;
let timerSetsDone = [];      // standard: sets completed per exercise; circuit: rounds per exercise
let timerRestEndSec = null;  // elapsed-second at which the current rest ends (null = not resting)
let timerTimeUpCued = -1;    // index of the exercise/round whose time-up cue already fired

function getRestSec() { const r = getSettings().restSec; return r == null ? 60 : r; }

// ---- Keep the screen awake during workouts / stretches ----
let wakeLock = null;
let wakeLockWanted = false;
async function requestWakeLock() {
  wakeLockWanted = true;
  try {
    if ('wakeLock' in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    }
  } catch (e) { wakeLock = null; }
}
function releaseWakeLock() {
  wakeLockWanted = false;
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  if (wakeLockWanted) requestWakeLock(); // the OS drops the lock when the page is hidden
  if (timerInterval) timerTick();       // catch the clock up immediately
});

// ---- Audio / haptic cues ----
let audioCtx = null;
function initAudio() {
  // Must run inside a user gesture (Start Workout tap) so iOS lets us play sound later.
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    // Safari reports 'interrupted' after app switches / calls; any non-running state needs a resume.
    if (audioCtx.state !== 'running') audioCtx.resume().catch(() => {});
  } catch (e) { audioCtx = null; }
}
// iOS only lets audio resume inside a user gesture, so every tap in the timer re-arms sound
// (e.g. after switching apps mid-workout). touchend/click are the gestures Safari accepts.
['touchend', 'click'].forEach(evt => document.getElementById('timer-fullscreen')
  .addEventListener(evt, () => { if (timerInterval) initAudio(); }, { passive: true }));
function beep(freq, startOffset, dur) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime + startOffset;
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine'; osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}
function timerCue(kind) {
  try { if (navigator.vibrate) navigator.vibrate(kind === 'rest' ? [120, 80, 120] : [250]); } catch (e) {}
  if (kind === 'rest') { beep(880, 0, 0.18); beep(1175, 0.22, 0.25); }  // rest over: rising double beep
  else { beep(660, 0, 0.35); }                                            // exercise time up: single tone
}

function timerElapsedSec() {
  const now = Date.now();
  const pausedNow = timerPauseStartMs ? now - timerPauseStartMs : 0;
  return Math.max(0, Math.floor((now - timerStartMs - timerPausedTotalMs - pausedNow) / 1000));
}
function timerTick() {
  const sec = timerElapsedSec();
  if (sec === timerSeconds) return;
  timerSeconds = sec;
  if (timerRestEndSec != null && timerSeconds >= timerRestEndSec) {
    timerRestEndSec = null;
    timerCue('rest');
  }
  const allot = timerExAllotments[timerCurrentEx] || 0;
  if (allot > 0 && timerTimeUpCued !== timerCurrentEx && timerSeconds - timerExStartSec >= allot) {
    timerTimeUpCued = timerCurrentEx;
    if (timerRestEndSec == null) timerCue('timeup');
  }
  updateTimerDisplay();
}

function startWorkoutTimer() {
  if (currentWorkout.length === 0) return;
  timerSeconds = 0;
  timerPaused = false;
  timerCurrentEx = 0;
  timerExStartSec = 0;
  timerShownAnimId = null;
  timerStartMs = Date.now();
  timerPausedTotalMs = 0;
  timerPauseStartMs = null;
  timerSetsDone = currentWorkout.map(() => 0);
  timerRestEndSec = null;
  timerTimeUpCued = -1;
  hideEndConfirm();

  const totalSec = selectedDuration * 60;

  if (circuitMode) {
    // In circuit mode, timerCurrentEx tracks the current round (0-indexed)
    const numRounds = parseInt(currentWorkout[0].sets) || 3;
    timerExAllotments = Array(numRounds).fill(Math.round(totalSec / numRounds));
  } else {
    // Standard mode: per-exercise time allotments
    const totalSets = currentWorkout.reduce((s,item) => s + (parseInt(item.sets)||3), 0);
    timerExAllotments = currentWorkout.map(item => {
      const sets = parseInt(item.sets) || 3;
      return Math.round((sets / totalSets) * totalSec);
    });
  }

  // Show fullscreen overlay with fade-in
  const overlay = document.getElementById('timer-fullscreen');
  overlay.classList.remove('illust-expanded');
  overlay.classList.add('show');
  requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add('visible')));

  initAudio();
  requestWakeLock();
  updateTimerDisplay();
  renderTimerProgress();

  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(timerTick, 250);
}

const fmtClock = sec => `${String(Math.floor(sec / 60)).padStart(2,'0')}:${String(sec % 60).padStart(2,'0')}`;
const fmtShort = sec => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2,'0')}`;

function timerPlannedSets(i) { return parseInt(currentWorkout[i] && currentWorkout[i].sets) || 3; }
function timerIsLastStep() {
  if (circuitMode) return timerCurrentEx >= timerPlannedSets(0) - 1;
  return timerCurrentEx >= currentWorkout.length - 1 && (timerSetsDone[timerCurrentEx] || 0) >= timerPlannedSets(timerCurrentEx) - 1;
}

// Main action button: "Done set" → rest countdown → next set; advances exercises automatically.
function timerSetAction() {
  if (timerRestEndSec != null) { timerRestEndSec = null; updateTimerDisplay(); return; } // Skip rest
  if (timerIsLastStep()) {
    if (circuitMode) timerSetsDone = timerSetsDone.map(() => timerCurrentEx + 1);
    else timerSetsDone[timerCurrentEx] = timerPlannedSets(timerCurrentEx);
    endWorkout();
    return;
  }
  if (circuitMode) {
    timerSetsDone = timerSetsDone.map(() => timerCurrentEx + 1);
    goToTimerStep(timerCurrentEx + 1);
  } else {
    const i = timerCurrentEx;
    if ((timerSetsDone[i] || 0) >= timerPlannedSets(i)) { // revisited a finished exercise: just move on
      goToTimerStep(i + 1); updateTimerDisplay(); return;
    }
    timerSetsDone[i] = (timerSetsDone[i] || 0) + 1;
    if (timerSetsDone[i] >= timerPlannedSets(i)) goToTimerStep(i + 1);
  }
  const rest = getRestSec();
  timerRestEndSec = rest > 0 ? timerSeconds + rest : null;
  updateTimerDisplay();
}
function goToTimerStep(idx) {
  timerCurrentEx = idx;
  timerExStartSec = timerSeconds;
  timerTimeUpCued = -1;
  document.getElementById('timer-fullscreen').classList.remove('illust-expanded');
  renderTimerProgress();
}

function getCircuitRoundLabel(roundIdx) {
  const ordinals = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth'];
  return roundIdx < ordinals.length ? `${ordinals[roundIdx]} Set` : `Set ${roundIdx + 1}`;
}

function updateTimerDisplay() {
  document.getElementById('fs-clock').textContent = fmtClock(timerSeconds);

  const fsLabel = document.getElementById('fs-label');
  const fsDescPanel = document.getElementById('fs-desc-panel');
  const fsSwipeHint = document.querySelector('.fs-swipe-hint');
  const allotEl = document.getElementById('fs-exercise-allotment');
  const setBtn = document.getElementById('fs-set-btn');
  const resting = timerRestEndSec != null;
  const allotSec = timerExAllotments[timerCurrentEx] || 0;
  const remaining = Math.max(0, allotSec - (timerSeconds - timerExStartSec));
  allotEl.classList.toggle('fs-resting', resting);
  allotEl.classList.toggle('fs-timeup', !resting && remaining === 0);

  if (circuitMode) {
    // Circuit mode: hide desc panel and swipe hint
    if (fsDescPanel) fsDescPanel.style.visibility = 'hidden';
    if (fsSwipeHint) fsSwipeHint.style.display = 'none';
    fsLabel.innerHTML = '&#x21bb; Circuit Mode';
    fsLabel.classList.add('fs-label-circuit');
    const numRounds = timerPlannedSets(0);
    document.getElementById('fs-exercise-name').textContent = getCircuitRoundLabel(timerCurrentEx);

    let listHtml = `<div class="fs-circuit-list">`;
    currentWorkout.forEach(item => {
      const wtLabel = (item.weight === 'BW' || item.weight === '—') ? '' : ` — ${item.weight}`;
      listHtml += `<div><span class="ex-name">${item.exercise.name}</span> <span class="ex-detail">${item.reps} reps${wtLabel}</span></div>`;
    });
    listHtml += `</div>`;
    document.getElementById('fs-exercise-detail').innerHTML = listHtml;
    allotEl.textContent = resting ? `Rest ${fmtShort(timerRestEndSec - timerSeconds)}`
      : remaining > 0 ? `${fmtClock(remaining)} left this round` : `Time's up — finish the round`;

    const upnextEl = document.getElementById('fs-upnext');
    upnextEl.innerHTML = timerCurrentEx < numRounds - 1
      ? `Up Next: <strong>${getCircuitRoundLabel(timerCurrentEx + 1)}</strong>` : `<strong>Last round!</strong>`;
    setBtn.innerHTML = resting ? 'Skip rest'
      : timerIsLastStep() ? '&#10003; Finish workout' : `&#10003; Done round ${timerCurrentEx + 1} of ${numRounds}`;
  } else {
    // Standard mode
    if (fsDescPanel) fsDescPanel.style.visibility = '';
    if (fsSwipeHint) fsSwipeHint.style.display = '';
    fsLabel.textContent = 'Total Elapsed';
    fsLabel.classList.remove('fs-label-circuit');
    const item = currentWorkout[timerCurrentEx];
    if (item) {
      document.getElementById('fs-desc-name').textContent = item.exercise.name;
      document.getElementById('fs-desc-text').textContent = item.exercise.desc || '';
      document.getElementById('fs-desc-video').href = exerciseVideoUrl(item.exercise);
      document.getElementById('fs-exercise-name').textContent = item.exercise.name;
      const wtLabel = (item.weight === 'BW' || item.weight === '—') ? '' : `  —  ${item.weight}`;
      const planned = timerPlannedSets(timerCurrentEx);
      const done = timerSetsDone[timerCurrentEx] || 0;
      document.getElementById('fs-exercise-detail').textContent = done >= planned
        ? `All ${planned} sets done`
        : `Set ${done + 1} of ${planned}  ·  ${item.reps} reps${wtLabel}`;
      allotEl.textContent = resting ? `Rest ${fmtShort(timerRestEndSec - timerSeconds)}`
        : remaining > 0 ? `~${fmtClock(remaining)} left this exercise` : `Time's up — move on when ready`;
      setBtn.innerHTML = resting ? 'Skip rest'
        : timerIsLastStep() ? '&#10003; Finish workout'
        : done >= planned ? 'Next exercise &rarr;'
        : `&#10003; Done set ${done + 1} of ${planned}`;
    }

    const upnextEl = document.getElementById('fs-upnext');
    if (timerCurrentEx < currentWorkout.length - 1) {
      upnextEl.innerHTML = `Up Next: <strong>${currentWorkout[timerCurrentEx + 1].exercise.name}</strong>`;
    } else {
      upnextEl.innerHTML = `<strong>Last exercise!</strong>`;
    }
  }
  setBtn.classList.toggle('resting', resting);

  renderTimerIllustration();
  document.getElementById('fs-pause-btn').textContent = timerPaused ? 'Resume' : 'Pause';
  document.getElementById('timer-fullscreen').classList.toggle('timer-paused', timerPaused);
}

// External form videos: a YouTube search per exercise (no per-exercise links to maintain).
function exerciseVideoUrl(ex) {
  const eq = { kettlebell:'kettlebell', slam_ball:'slam ball', medicine_ball:'medicine ball' }[ex.equipment];
  const q = eq && !ex.name.toLowerCase().includes(eq) ? `${eq} ${ex.name}` : ex.name;
  return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`${q} proper form`);
}

// Swap the current exercise's animation into the timer. Only rewrites when the exercise
// changes so the CSS loop isn't restarted on every timer tick.
function renderTimerIllustration() {
  const el = document.getElementById('fs-illustration');
  if (!el) return;
  const ex = !circuitMode && currentWorkout[timerCurrentEx] ? currentWorkout[timerCurrentEx].exercise : null;
  const id = ex ? ex.id : null;
  if (id === timerShownAnimId) return;
  timerShownAnimId = id;
  const svg = id ? EXERCISE_ANIMATIONS[id] : null;
  el.innerHTML = svg || '';
  el.style.display = svg ? '' : 'none';
}

function renderTimerProgress() {
  const bar = document.getElementById('fs-progress');
  const count = circuitMode ? (parseInt(currentWorkout[0].sets) || 3) : currentWorkout.length;
  const dots = [];
  for (let i = 0; i < count; i++) {
    let cls = 'timer-dot';
    if (i < timerCurrentEx) cls += ' done';
    if (i === timerCurrentEx) cls += ' current';
    dots.push(`<div class="${cls}"></div>`);
  }
  bar.innerHTML = dots.join('');
}

function timerTogglePause() {
  const now = Date.now();
  if (timerPaused) { timerPausedTotalMs += now - timerPauseStartMs; timerPauseStartMs = null; }
  else timerPauseStartMs = now;
  timerPaused = !timerPaused;
  updateTimerDisplay();
}
function timerNextExercise() {
  const max = circuitMode ? timerPlannedSets(0) - 1 : currentWorkout.length - 1;
  if (timerCurrentEx < max) { timerRestEndSec = null; goToTimerStep(timerCurrentEx + 1); updateTimerDisplay(); }
}
function timerPrevExercise() {
  if (timerCurrentEx > 0) { timerRestEndSec = null; goToTimerStep(timerCurrentEx - 1); updateTimerDisplay(); }
}

// Tap/swipe gestures during workout
(function() {
  let startX = 0, startY = 0;
  document.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    const overlay = document.getElementById('timer-fullscreen');
    if (!overlay.classList.contains('show')) return;
    const dx = startX - e.changedTouches[0].clientX;
    const dy = startY - e.changedTouches[0].clientY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 20) {
      // Tap: toggle desc panel (ignore taps on buttons)
      if (!circuitMode && !e.target.closest('button, a, .fs-confirm')) {
        e.preventDefault();
        overlay.classList.toggle('illust-expanded');
      }
    } else if (Math.abs(dx) > Math.abs(dy) && dx > 50) {
      // Swipe left: next exercise
      timerNextExercise();
    }
  });
})();

// End Workout asks first — it sits right next to Pause and can't be undone.
function requestEndWorkout() {
  const totalSets = timerSetsDone.reduce((a, n) => a + n, 0);
  const setsLabel = circuitMode
    ? `${Math.max(0, ...timerSetsDone)} round${Math.max(0, ...timerSetsDone) === 1 ? '' : 's'} done`
    : `${totalSets} set${totalSets === 1 ? '' : 's'} done`;
  document.getElementById('fs-confirm-sub').textContent = `${fmtShort(timerElapsedSec())} elapsed · ${setsLabel}`;
  document.getElementById('fs-confirm').classList.add('show');
}
function hideEndConfirm() { const el = document.getElementById('fs-confirm'); if (el) el.classList.remove('show'); }

function endWorkout() {
  hideEndConfirm();
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  logDuration = timerElapsedSec();
  timerRestEndSec = null;
  releaseWakeLock();
  const overlay = document.getElementById('timer-fullscreen');
  overlay.classList.remove('visible');
  setTimeout(() => {
    overlay.classList.remove('show');
    if (isSignedIn()) {
      openLogModal();
    } else {
      showToast('Sign in to save workout logs');
    }
  }, 300);
}

// ==================== STRETCH MODE ENGINE ====================
const STRETCH_READY_SEC = 3; // lead-in countdown before each hold

function getStretchLogs() { return getSettings().stretchLogs || []; }
function saveStretchLogs(arr) { const s = getSettings(); s.stretchLogs = arr; saveSettingsToStorage(s); }

// Rotate a suggested routine by day-of-year, like the Workout of the Week.
function getSuggestedStretchRoutine() {
  const d = new Date();
  const dayNum = Math.floor((d - new Date(d.getFullYear(), 0, 1)) / 86400000);
  return STRETCH_ROUTINES[dayNum % STRETCH_ROUTINES.length];
}

function buildStretchSequence(routine) {
  return routine.stretchIds.flatMap(id => {
    const st = STRETCHES.find(s => s.id === id);
    if (!st) return [];
    return st.perSide ? [{ st, side:'Left' }, { st, side:'Right' }] : [{ st, side:null }];
  });
}

function stretchSegmentCount(routine) { return buildStretchSequence(routine).length; }
function estStretchMinutes(routine) {
  const secs = buildStretchSequence(routine).reduce((n, seg) => n + STRETCH_READY_SEC + seg.st.hold, 0);
  return Math.max(1, Math.round(secs / 60));
}

function startStretch(routineId) {
  const routine = STRETCH_ROUTINES.find(r => r.id === routineId);
  if (!routine) return;
  stretchRoutine = routine;
  stretchSeq = buildStretchSequence(routine);
  if (stretchSeq.length === 0) return;
  stretchPaused = false;
  stretchStartMs = Date.now();
  requestWakeLock();
  dismissStretchPrompt();
  beginStretchSegment(0);

  const overlay = document.getElementById('stretch-fullscreen');
  overlay.classList.add('show');
  requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add('visible')));

  if (stretchInterval) clearInterval(stretchInterval);
  stretchInterval = setInterval(stretchTick, 1000);
}

function beginStretchSegment(idx) {
  stretchIdx = idx;
  stretchPhase = 'ready';
  stretchRemaining = STRETCH_READY_SEC;
  updateStretchDisplay();
  renderStretchProgress();
}

function stretchTick() {
  if (stretchPaused) return;
  stretchRemaining--;
  if (stretchRemaining > 0) { updateStretchDisplay(); return; }
  if (stretchPhase === 'ready') {
    stretchPhase = 'hold';
    stretchRemaining = stretchSeq[stretchIdx].st.hold;
    stretchBuzz();
    updateStretchDisplay();
  } else if (stretchIdx < stretchSeq.length - 1) {
    stretchBuzz();
    beginStretchSegment(stretchIdx + 1);
  } else {
    finishStretch();
  }
}

function stretchBuzz() { if (navigator.vibrate) { try { navigator.vibrate(60); } catch (e) {} } }

function updateStretchDisplay() {
  const seg = stretchSeq[stretchIdx];
  if (!seg) return;
  const st = seg.st;

  let phaseLabel;
  if (stretchPhase === 'ready') {
    const prev = stretchSeq[stretchIdx - 1];
    phaseLabel = (seg.side === 'Right' && prev && prev.st === st) ? 'Switch Sides' : 'Get Ready';
  } else {
    phaseLabel = 'Hold';
  }
  document.getElementById('stretch-phase').textContent = phaseLabel;

  const sideEl = document.getElementById('stretch-side');
  if (seg.side) { sideEl.textContent = seg.side; sideEl.style.display = ''; }
  else { sideEl.style.display = 'none'; }

  const m = Math.floor(stretchRemaining / 60), s = stretchRemaining % 60;
  document.getElementById('stretch-clock').textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  document.getElementById('stretch-name').textContent = st.name;
  document.getElementById('stretch-cue').textContent = `${st.target} — ${st.cue}`;

  const next = stretchSeq[stretchIdx + 1];
  const upEl = document.getElementById('stretch-upnext');
  if (next) {
    const sideTag = next.side ? ` (${next.side})` : '';
    upEl.innerHTML = `Up Next: <strong>${next.st.name}${sideTag}</strong>`;
  } else {
    upEl.innerHTML = `<strong>Last one!</strong>`;
  }

  document.getElementById('stretch-pause-btn').textContent = stretchPaused ? 'Resume' : 'Pause';
}

function renderStretchProgress() {
  const bar = document.getElementById('stretch-progress');
  const dots = [];
  for (let i = 0; i < stretchSeq.length; i++) {
    let cls = 'timer-dot';
    if (i < stretchIdx) cls += ' done';
    if (i === stretchIdx) cls += ' current';
    dots.push(`<div class="${cls}"></div>`);
  }
  bar.innerHTML = dots.join('');
}

function stretchTogglePause() { stretchPaused = !stretchPaused; updateStretchDisplay(); }
function stretchNext() {
  if (stretchIdx < stretchSeq.length - 1) beginStretchSegment(stretchIdx + 1);
  else finishStretch();
}
function stretchPrev() { if (stretchIdx > 0) beginStretchSegment(stretchIdx - 1); }

function hideStretchOverlay() {
  const overlay = document.getElementById('stretch-fullscreen');
  overlay.classList.remove('visible');
  setTimeout(() => overlay.classList.remove('show'), 300);
}

// Manual End and natural completion both flow through here.
function endStretchSession(toastMsg) {
  if (stretchInterval) { clearInterval(stretchInterval); stretchInterval = null; }
  releaseWakeLock();
  const logged = logStretchSession();
  hideStretchOverlay();
  if (logged && toastMsg) showToast(toastMsg);
}
function stopStretch() { endStretchSession(null); }
function finishStretch() { endStretchSession('Nice — stretch complete'); }

function logStretchSession() {
  if (!stretchRoutine) return false;
  const durationSec = Math.round((Date.now() - stretchStartMs) / 1000);
  if (durationSec < 20) return false; // ignore instant exits
  const now = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const logs = getStretchLogs();
  logs.push({
    id: Date.now().toString(36),
    date,
    routineId: stretchRoutine.id,
    routineName: stretchRoutine.name,
    durationSec,
    count: stretchSeq.length
  });
  logs.sort((a,b) => b.date.localeCompare(a.date));
  saveStretchLogs(logs);
  renderLog();
  return true;
}

// ---- Prompt (on open) + routine picker ----
function showStretchPrompt(routine, title, startLabel) {
  const r = routine || getSuggestedStretchRoutine();
  document.getElementById('stretch-prompt-title').textContent = title || 'Loosen up first?';
  document.getElementById('stretch-prompt-start').textContent = startLabel || 'Start stretching';
  document.getElementById('stretch-prompt-name').textContent = r.name;
  document.getElementById('stretch-prompt-sub').textContent = `${r.subtitle} · ~${estStretchMinutes(r)} min`;
  const startBtn = document.getElementById('stretch-prompt-start');
  startBtn.onclick = () => startStretch(r.id);
  document.getElementById('stretch-prompt').classList.add('show');
}
function dismissStretchPrompt() { document.getElementById('stretch-prompt').classList.remove('show'); }

// Fills the Stretch tab panel with the routine list.
function renderStretchRoutines() {
  const list = document.getElementById('stretch-routine-list');
  if (!list) return;
  list.innerHTML = STRETCH_ROUTINES.map(r => `
    <div class="stretch-routine-item" onclick="startStretch('${r.id}')">
      <div style="min-width:0">
        <div class="stretch-routine-name">${r.name}</div>
        <div class="stretch-routine-sub">${r.subtitle}</div>
      </div>
      <div class="stretch-routine-meta">${stretchSegmentCount(r)} moves<br>~${estStretchMinutes(r)} min</div>
    </div>`).join('');
}
// From the on-open prompt's Browse button: go to the Stretch tab.
function browseStretchRoutines() { dismissStretchPrompt(); switchTab('stretch'); }

function setStretchOnOpen(el) {
  const s = getSettings();
  s.stretchOnOpen = el.checked;
  saveSettingsToStorage(s);
}

// ==================== TAB NAVIGATION ====================
function updateMusclesTabState() {
  const viewBtn = document.getElementById('view-muscles-btn');
  if (viewBtn) viewBtn.style.display = currentWorkout.length > 0 ? '' : 'none';
}

function switchTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  // Muscles is a sub-view of Build (reached via "View Muscles"), so Build stays highlighted.
  const navBtn = document.querySelector(`.nav-btn[data-tab="${tab === 'diagram' ? 'build' : tab}"]`);
  if (navBtn) navBtn.classList.add('active');
  if (tab === 'saved') renderSavedWorkouts();
  if (tab === 'diagram') updateDiagram();
  if (tab === 'log') renderLog();
  if (tab === 'insights') renderInsights();
  if (tab === 'stretch') renderStretchRoutines();
}

// ==================== BUILD MODE ====================
function setBuildMode(mode) {
  buildMode = mode;
  const modes = ['quick','manual'];
  document.querySelectorAll('#build-mode-toggle .toggle-btn').forEach((b,i) => {
    b.classList.toggle('active', modes[i]===mode);
  });
  document.getElementById('quick-mode').style.display = mode==='quick' ? 'block' : 'none';
  document.getElementById('manual-mode').style.display = mode==='manual' ? 'block' : 'none';
  if (mode === 'manual') { renderEquipChips(); renderExerciseList(); }
  if (mode === 'quick' && currentWorkout.length === 0) {
    document.getElementById('quick-settings').style.display = 'block';
    document.getElementById('quick-expand-bar').style.display = 'none';
  }
}

function selectFocus(el) {
  const f = el.dataset.focus;
  if (selectedFocus.has(f)) { if (selectedFocus.size > 1) selectedFocus.delete(f); }
  else selectedFocus.add(f);
  document.querySelectorAll('.focus-card').forEach(c => c.classList.toggle('selected', selectedFocus.has(c.dataset.focus)));
}
function selectDuration(el) {
  document.querySelectorAll('.duration-pill').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedDuration = parseInt(el.dataset.dur);
}

// ==================== QUICK GENERATE ====================
function generateWorkout() {
  loadedSavedId = null;
  const s = getSettings();
  const unit = s.unit || 'lb';
  const prefKg = getPreferredWeight();
  const weight = unit === 'kg' ? prefKg : KG_TO_LB[prefKg];
  const focusMap = {
    full: { muscles:['glutes','hamstrings','quads','shoulders','core','lats'], count:{15:4,20:5,30:7,45:9} },
    upper: { muscles:['shoulders','chest','triceps','biceps','lats','traps','forearms'], count:{15:4,20:5,30:6,45:8} },
    lower: { muscles:['glutes','hamstrings','quads','calves','hip_flexors'], count:{15:4,20:5,30:6,45:8} },
    core: { muscles:['abs','obliques','core','lower_back','hip_flexors'], count:{15:4,20:5,30:6,45:8} },
    posterior: { muscles:['glutes','hamstrings','lower_back','lats','traps','calves'], count:{15:4,20:5,30:6,45:8} },
    conditioning: { muscles:['glutes','hamstrings','shoulders','core','quads'], count:{15:5,20:6,30:8,45:10} }
  };
  const targetMuscles = [...new Set([...selectedFocus].flatMap(f => focusMap[f].muscles))];
  const avgCount = Math.round([...selectedFocus].reduce((s,f) => s + (focusMap[f].count[selectedDuration]||5), 0) / selectedFocus.size);
  const targetCount = Math.min(avgCount + (selectedFocus.size > 1 ? 1 : 0), 10);

  // Score exercises by relevance, filtered to selected equipment
  let scored = getAvailableExercises().filter(ex => selectedEquipment.has(ex.equipment)).map(ex => {
    let score = 0;
    ex.primary.forEach(m => { if (targetMuscles.includes(m)) score += 3; });
    ex.secondary.forEach(m => { if (targetMuscles.includes(m)) score += 1; });
    if (selectedFocus.has('conditioning') && ['swing','complex','cardio'].includes(ex.category)) score += 2;
    return { exercise: ex, score };
  }).filter(s => s.score > 0).sort((a,b) => b.score - a.score);

  // Pick exercises ensuring variety
  const picked = [];
  const usedCategories = new Set();
  for (const s of scored) {
    if (picked.length >= targetCount) break;
    if (picked.length < targetCount - 1 && usedCategories.has(s.exercise.category)) continue;
    picked.push(s.exercise);
    usedCategories.add(s.exercise.category);
  }
  // Fill remaining if needed
  if (picked.length < targetCount) {
    for (const s of scored) {
      if (picked.length >= targetCount) break;
      if (!picked.includes(s.exercise)) picked.push(s.exercise);
    }
  }

  // Assign sets/reps based on duration
  const isConditioning = selectedFocus.has('conditioning');
  currentWorkout = picked.map(ex => {
    let sets, reps;
    if (ex.equipment === 'mat') {
      sets = selectedDuration >= 30 ? 3 : 2;
      reps = ex.name.includes('Hold') || ex.name.includes('Plank') ? '30s' : '10';
    } else if (isConditioning) {
      sets = selectedDuration >= 30 ? 4 : 3;
      reps = ex.category === 'swing' ? '15' : '10';
    } else {
      sets = selectedDuration >= 30 ? 4 : 3;
      reps = ['swing','complex'].includes(ex.category) ? '12' : '8';
    }
    const wtLabel = prefKg == null ? '—' : (unit === 'kg' ? `${weight} kg` : `${weight} lb`);
    return { exercise: ex, sets, reps, weight: ['mat','slam_ball','medicine_ball'].includes(ex.equipment) ? 'BW' : wtLabel };
  });

  renderCurrentWorkout();

  // Show source subtitle
  const srcEl = document.getElementById('workout-source');
  const focusLabel = [...selectedFocus].map(f => f.charAt(0).toUpperCase() + f.slice(1)).join(' + ');
  srcEl.textContent = currentWorkout.length + ' exercises \u00b7 ' + focusLabel + ' \u00b7 ' + selectedDuration + ' min';
  srcEl.style.display = 'block';

  // Collapse settings to show workout
  document.getElementById('quick-settings').style.display = 'none';
  document.getElementById('quick-expand-summary').textContent = focusLabel + ' \u00b7 ' + selectedDuration + ' min';
  document.getElementById('quick-expand-bar').style.display = 'flex';
  document.getElementById('saved-source-bar').style.display = 'none';
}

// ==================== MANUAL BUILD ====================
const DIFF_LEVELS = { beginner:['beginner'], intermediate:['beginner','intermediate'], advanced:['beginner','intermediate','advanced'] };

function getFavoriteExercises() { return getSettings().favoriteExercises || []; }
function toggleFavoriteExercise(id, e) {
  if (e) e.stopPropagation();
  const s = getSettings();
  const favs = new Set(s.favoriteExercises || []);
  if (favs.has(id)) favs.delete(id); else favs.add(id);
  s.favoriteExercises = [...favs];
  saveSettingsToStorage(s);
  renderExerciseList();
}

// Exercises the user has the equipment for, but that sit above their Experience Level.
function getLockedExercises() {
  const s = getSettings();
  const allowed = DIFF_LEVELS[s.difficulty || 'intermediate'];
  const extraEq = s.extraEquipment || [];
  return EXERCISES.filter(ex => {
    if (allowed.includes(ex.difficulty)) return false;
    if (ex.equipment === 'slam_ball' && !extraEq.includes('slam_ball')) return false;
    if (ex.equipment === 'medicine_ball' && !extraEq.includes('medicine_ball')) return false;
    return true;
  });
}
function showLockedExercise(id) {
  const ex = EXERCISES.find(e => e.id === id);
  if (!ex) return;
  const lvl = ex.difficulty.charAt(0).toUpperCase() + ex.difficulty.slice(1);
  showToast(`${lvl} exercise — raise Experience Level in Settings to unlock`);
}

function renderExerciseList() {
  const search = (document.getElementById('exercise-search').value || '').toLowerCase();
  const cat = document.getElementById('category-filter').value;
  const sort = (document.getElementById('sort-filter') || {}).value || 'default';
  const matches = ex => {
    if (equipmentFilter !== 'all' && ex.equipment !== equipmentFilter) return false;
    if (cat !== 'all' && ex.category !== cat) return false;
    if (search && !ex.name.toLowerCase().includes(search)) return false;
    return true;
  };
  const filtered = getAvailableExercises().filter(matches);
  const locked = getLockedExercises().filter(matches);
  const favs = new Set(getFavoriteExercises());
  const diffOrder = {beginner:0, intermediate:1, advanced:2};
  const sorter = (a,b) => {
    if (sort === 'alpha') return a.name.localeCompare(b.name);
    if (sort === 'difficulty') return diffOrder[a.difficulty] - diffOrder[b.difficulty] || a.name.localeCompare(b.name);
    if (sort === 'equipment') return a.equipment.localeCompare(b.equipment) || a.name.localeCompare(b.name);
    return 0;
  };
  // Favorites always float to the top; the chosen sort applies within each group.
  // Array.prototype.sort is stable, so 'default' keeps database order.
  filtered.sort((a,b) => (favs.has(b.id) - favs.has(a.id)) || sorter(a,b));
  locked.sort((a,b) => diffOrder[a.difficulty] - diffOrder[b.difficulty] || sorter(a,b));
  const savedExIds = new Set(getSavedWorkouts().flatMap(w => w.exercises.map(e => e.id)));
  const eqBadge = { kettlebell:'badge-kb', mat:'badge-mat', slam_ball:'badge-sb', medicine_ball:'badge-mb' };
  const eqLabel = { kettlebell:'KB', mat:'Mat', slam_ball:'SB', medicine_ball:'MB' };
  const starPath = '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>';
  const badges = ex => `
          <span class="badge ${eqBadge[ex.equipment]||'badge-mat'}" style="margin-right:4px">${eqLabel[ex.equipment]||ex.equipment}</span>
          <span class="badge badge-diff" style="margin-right:4px">${ex.difficulty.charAt(0).toUpperCase()+ex.difficulty.slice(1)}</span>`;

  const el = document.getElementById('exercise-list');
  const rows = filtered.map(ex => {
    const fav = favs.has(ex.id);
    return `
    <div class="exercise-item${fav ? ' favorite' : ''}" onclick="addExercise('${ex.id}')">
      <button class="fav-btn${fav ? ' active' : ''}" onclick="toggleFavoriteExercise('${ex.id}', event)" aria-label="${fav ? 'Remove from' : 'Add to'} favorites" aria-pressed="${fav}">
        <svg width="18" height="18" viewBox="0 0 24 24" stroke-width="2" stroke-linejoin="round">${starPath}</svg>
      </button>
      <div class="exercise-info">
        <div class="exercise-name">${ex.name}</div>
        <div class="exercise-muscles">${badges(ex)}
          ${savedExIds.has(ex.id) ? '<span class="badge badge-saved" style="margin-right:4px">Saved</span>' : ''}
          ${ex.primary.map(m => MUSCLE_NAMES[m]).join(', ')}
        </div>
      </div>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
    </div>`;
  });
  if (locked.length) {
    rows.push(`<div class="exercise-locked-header">More at higher levels &middot; ${locked.length}</div>`);
    locked.forEach(ex => rows.push(`
    <div class="exercise-item locked" onclick="showLockedExercise('${ex.id}')" aria-disabled="true">
      <div class="exercise-info">
        <div class="exercise-name">${ex.name}</div>
        <div class="exercise-muscles">${badges(ex)}
          ${ex.primary.map(m => MUSCLE_NAMES[m]).join(', ')}
        </div>
      </div>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text2)" stroke-width="2" aria-label="Locked"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
    </div>`));
  }
  el.innerHTML = rows.join('');
}
function filterExercises() { renderExerciseList(); }

function addExercise(id) {
  const ex = EXERCISES.find(e => e.id === id);
  if (!ex) return;
  const s = getSettings();
  const unit = s.unit || 'lb';
  const prefKg = getPreferredWeight();
  const wt = unit === 'kg' ? prefKg : KG_TO_LB[prefKg];
  const wtLabel = prefKg == null ? '—' : (unit === 'kg' ? `${wt} kg` : `${wt} lb`);
  currentWorkout.push({
    exercise: ex, sets: 3,
    reps: ex.name.includes('Hold') || ex.name.includes('Plank') ? '30s' : '10',
    weight: ['mat','slam_ball','medicine_ball'].includes(ex.equipment) ? 'BW' : wtLabel
  });
  renderCurrentWorkout();
}

// Deletes act immediately but offer a few seconds to undo.
function showUndoToast(msg, onUndo) { showToast(msg, { actionLabel: 'Undo', onAction: onUndo, duration: 5000 }); }

// ==================== CURRENT WORKOUT ====================
function toggleCircuitMode() {
  circuitMode = !circuitMode;
  if (circuitMode && currentWorkout.length > 0) {
    const targetSets = currentWorkout[0].sets;
    currentWorkout.forEach(item => item.sets = targetSets);
  }
  renderCurrentWorkout();
}

function renderCurrentWorkout() {
  const container = document.getElementById('current-workout');
  const list = document.getElementById('workout-exercises');
  // Workout of the Week only matters while choosing a workout; hide it once one is loaded.
  const wotw = document.getElementById('wotw-card');
  if (wotw) wotw.style.display = currentWorkout.length === 0 ? '' : 'none';
  if (currentWorkout.length === 0) {
    container.style.display = 'none';
    document.getElementById('workout-source').style.display = 'none';
    updateMusclesTabState();
    return;
  }
  container.style.display = 'block';
  updateMusclesTabState();

  // Update circuit toggle state
  const circToggle = document.getElementById('circuit-toggle');
  const circLabel = document.getElementById('circuit-rounds-label');
  circToggle.classList.toggle('active', circuitMode);
  if (circuitMode) {
    circLabel.style.display = 'inline';
    circLabel.textContent = `${currentWorkout[0].sets} rounds`;
  } else {
    circLabel.style.display = 'none';
  }
  const owned = getOwnedWeights();
  const s = getSettings();
  const unit = s.unit || 'lb';
  const fmtWt = (kg) => unit==='kg' ? `${kg} kg` : `${KG_TO_LB[kg]} lb`;

  list.innerHTML = currentWorkout.map((item, i) => `
    <div class="workout-item" style="position:relative" draggable="true" data-idx="${i}" ontouchstart="dragTouchStart(event,${i})" ontouchmove="dragTouchMove(event)" ontouchend="dragTouchEnd(event,${i})" ondragstart="dragStart(event,${i})" ondragover="dragOver(event)" ondragleave="dragLeave(event)" ondrop="dragDrop(event,${i})" ondragend="dragEnd(event)">
      <div class="drag-handle"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></svg></div>
      <div class="workout-item-info" style="flex:1;min-width:0">
        <div class="workout-item-name">${item.exercise.name}</div>
        <button class="swap-btn" onclick="swapExercise(${i})" aria-label="Swap ${item.exercise.name} for a similar exercise">&#8644; Swap</button>
      </div>
      <div class="workout-item-controls">
        <div class="val-btn" onclick="openPicker(${i},'sets')"><span>Sets</span>${item.sets}</div>
        <div class="val-btn" onclick="openPicker(${i},'reps')"><span>Reps</span>${item.reps}</div>
        <div class="val-btn" onclick="openPicker(${i},'weight')"><span>Wt</span>${item.weight}</div>
        <button class="remove-btn" onclick="removeItem(${i})">&#215;</button>
      </div>
      <div class="chip-picker" id="picker-${i}"></div>
    </div>
  `).join('');
}

// Replace one exercise with a similar one (same equipment, overlapping primary muscles)
// without regenerating the whole workout.
function swapExercise(i) {
  const item = currentWorkout[i];
  if (!item) return;
  const cur = item.exercise;
  const inWorkout = new Set(currentWorkout.map(w => w.exercise.id));
  const candidates = getAvailableExercises()
    .filter(ex => !inWorkout.has(ex.id) && ex.equipment === cur.equipment)
    .map(ex => ({ ex, score: ex.primary.filter(m => cur.primary.includes(m)).length * 3
                          + ex.secondary.filter(m => cur.primary.includes(m) || cur.secondary.includes(m)).length
                          + (ex.category === cur.category ? 1 : 0) }))
    .filter(c => c.score >= 3)
    .sort((a, b) => b.score - a.score);
  if (candidates.length === 0) { showToast(`No similar exercise to swap in for ${cur.name}`); return; }
  // Pick randomly among the closest matches so repeated taps cycle through options.
  const top = candidates.filter(c => c.score >= candidates[0].score - 1).slice(0, 5);
  const next = top[Math.floor(Math.random() * top.length)].ex;
  const prev = { ...item };
  currentWorkout[i] = { ...item, exercise: next };
  if (timerSetsDone.length) timerSetsDone[i] = 0;
  renderCurrentWorkout();
  showUndoToast(`Swapped in ${next.name}`, () => { currentWorkout[i] = prev; renderCurrentWorkout(); });
}

function updateItem(i, field, val) {
  if (field === 'sets') {
    const setVal = parseInt(val) || 1;
    if (circuitMode) {
      currentWorkout.forEach(item => item.sets = setVal);
    } else {
      currentWorkout[i].sets = setVal;
    }
  } else {
    currentWorkout[i][field] = val;
  }
  renderCurrentWorkout();
}
function removeItem(i) {
  const [removed] = currentWorkout.splice(i, 1);
  const prevSets = timerSetsDone.slice();
  renderCurrentWorkout();
  showUndoToast(`Removed ${removed.exercise.name}`, () => {
    currentWorkout.splice(i, 0, removed);
    timerSetsDone = prevSets;
    renderCurrentWorkout();
  });
}

let activePicker = null;
function openPicker(i, field) {
  const id = `picker-${i}`;
  // Close if same picker tapped again
  if (activePicker === id) { closePickers(); return; }
  closePickers();
  const picker = document.getElementById(id);
  if (!picker) return;
  activePicker = id;

  const owned = getOwnedWeights();
  const s = getSettings();
  const unit = s.unit || 'lb';
  const fmtWt = (kg) => unit==='kg' ? `${kg} kg` : `${KG_TO_LB[kg]} lb`;
  const item = currentWorkout[i];
  let chips = '';

  const isTimeBased = item.exercise.name.includes('Hold') || item.exercise.name.includes('Plank') || item.exercise.name.includes('Carry');
  if (field === 'sets') {
    chips = [2,3,4,5,6].map(v => `<div class="chip ${item.sets==v?'active':''}" onclick="event.stopPropagation();updateItem(${i},'sets',${v})">${v}</div>`).join('');
  } else if (field === 'reps') {
    const opts = isTimeBased ? ['20s','30s','45s','60s','90s'] : ['5','8','10','12','15','20'];
    chips = opts.map(v => `<div class="chip ${item.reps==v?'active':''}" onclick="event.stopPropagation();updateItem(${i},'reps','${v}')">${v}</div>`).join('');
  } else {
    chips = item.exercise.equipment==='mat' ? '<div class="chip active">BW</div>' :
      owned.map(w => `<div class="chip ${item.weight==fmtWt(w)?'active':''}" onclick="event.stopPropagation();updateItem(${i},'weight','${fmtWt(w)}')">${fmtWt(w)}</div>`).join('');
  }
  picker.innerHTML = chips;
  picker.classList.add('show');
}
function closePickers() {
  if (activePicker) { const el = document.getElementById(activePicker); if (el) el.classList.remove('show'); }
  activePicker = null;
}
document.addEventListener('click', e => { if (!e.target.closest('.val-btn') && !e.target.closest('.chip-picker')) closePickers(); });

// Drag reorder (desktop)
let dragIdx = null;
function dragStart(e, i) { dragIdx = i; e.currentTarget.classList.add('dragging'); }
function dragOver(e) {
  e.preventDefault();
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const midY = rect.top + rect.height / 2;
  el.classList.toggle('drag-over', e.clientY < midY);
  el.classList.toggle('drag-over-bottom', e.clientY >= midY);
}
function dragLeave(e) { e.currentTarget.classList.remove('drag-over', 'drag-over-bottom'); }
function dragDrop(e, i) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over', 'drag-over-bottom');
  if (dragIdx === null) return;
  const rect = e.currentTarget.getBoundingClientRect();
  let dropIdx = e.clientY >= rect.top + rect.height / 2 ? i + 1 : i;
  if (dropIdx > dragIdx) dropIdx--;
  if (dropIdx !== dragIdx) {
    const item = currentWorkout.splice(dragIdx, 1)[0];
    currentWorkout.splice(dropIdx, 0, item);
    renderCurrentWorkout();
  }
}
function dragEnd(e) { dragIdx = null; e.currentTarget.classList.remove('dragging', 'drag-over', 'drag-over-bottom'); }

// Touch drag reorder (mobile)
let touchDragIdx = null, touchClone = null, touchStartY = 0;
function dragTouchStart(e, i) {
  const handle = e.target.closest('.drag-handle');
  if (!handle) return;
  touchDragIdx = i;
  touchStartY = e.touches[0].clientY;
  const el = e.currentTarget;
  el.classList.add('dragging');
}
function dragTouchMove(e) {
  if (touchDragIdx === null) return;
  e.preventDefault();
  const y = e.touches[0].clientY;
  const items = document.querySelectorAll('#workout-exercises .workout-item');
  items.forEach(el => el.classList.remove('drag-over', 'drag-over-bottom'));
  for (const el of items) {
    const rect = el.getBoundingClientRect();
    if (y > rect.top && y < rect.bottom) {
      const midY = rect.top + rect.height / 2;
      el.classList.toggle('drag-over', y < midY);
      el.classList.toggle('drag-over-bottom', y >= midY);
      break;
    }
  }
}
function dragTouchEnd(e, i) {
  if (touchDragIdx === null) return;
  const y = e.changedTouches[0].clientY;
  const items = document.querySelectorAll('#workout-exercises .workout-item');
  let dropIdx = touchDragIdx;
  for (const el of items) {
    const rect = el.getBoundingClientRect();
    if (y > rect.top && y < rect.bottom) {
      const idx = parseInt(el.dataset.idx);
      const midY = rect.top + rect.height / 2;
      dropIdx = y >= midY ? idx + 1 : idx;
      break;
    }
  }
  items.forEach(el => { el.classList.remove('dragging', 'drag-over', 'drag-over-bottom'); });
  if (dropIdx > touchDragIdx) dropIdx--;
  if (touchDragIdx !== dropIdx) {
    const item = currentWorkout.splice(touchDragIdx, 1)[0];
    currentWorkout.splice(dropIdx, 0, item);
    renderCurrentWorkout();
  }
  touchDragIdx = null;
}
function clearWorkoutWithUndo() {
  if (currentWorkout.length === 0) return;
  const ids = ['workout-source', 'quick-settings', 'quick-expand-bar', 'saved-source-bar'];
  const snap = {
    workout: currentWorkout.slice(), circuit: circuitMode, savedId: loadedSavedId,
    display: ids.map(id => document.getElementById(id).style.display),
    source: document.getElementById('workout-source').textContent,
  };
  clearWorkout();
  showUndoToast('Workout cleared', () => {
    currentWorkout = snap.workout; circuitMode = snap.circuit; loadedSavedId = snap.savedId;
    document.getElementById('workout-source').textContent = snap.source;
    renderCurrentWorkout();
    ids.forEach((id, k) => { document.getElementById(id).style.display = snap.display[k]; });
  });
}
function clearWorkout() {
  currentWorkout = [];
  timerSetsDone = [];
  circuitMode = false;
  loadedSavedId = null;
  renderCurrentWorkout();
  document.getElementById('saved-source-bar').style.display = 'none';
  if (buildMode === 'quick') {
    document.getElementById('quick-settings').style.display = 'block';
    document.getElementById('quick-expand-bar').style.display = 'none';
  }
}

function toggleQuickSettings() {
  const settings = document.getElementById('quick-settings');
  const bar = document.getElementById('quick-expand-bar');
  const isHidden = settings.style.display === 'none';
  settings.style.display = isHidden ? 'block' : 'none';
  bar.style.display = isHidden ? 'none' : 'flex';
}

// ==================== MUSCLE DIAGRAM ====================
function openMuscleMap(filter) {
  switchTab('diagram');
  setDiagramFilter(filter);
}
function setDiagramFilter(filter) {
  diagramFilter = filter;
  document.querySelectorAll('.diagram-pill').forEach(p =>
    p.classList.toggle('active', p.dataset.filter === filter));
  updateDiagram();
}

function updateDiagram() {
  document.querySelectorAll('.muscle').forEach(m => {
    m.classList.remove('active-primary','active-secondary');
    m.style.fillOpacity = '';
  });

  const summaryCard = document.getElementById('diagram-workout-summary');
  let exercises = [];
  let summaryHtml = '';

  if (diagramFilter === 'current') {
    if (currentWorkout.length === 0) {
      summaryCard.style.display = 'none';
      document.getElementById('muscle-legend').innerHTML = '';
      document.getElementById('diagram-summary-list').innerHTML = '';
      return;
    }
    exercises = currentWorkout.map(item => item.exercise);
    summaryHtml = currentWorkout.map(item =>
      `<div style="display:flex;justify-content:space-between;padding:3px 0;font-size:13px;"><span style="font-weight:600">${item.exercise.name}</span><span style="color:var(--text2)">${item.sets}×${item.reps}</span></div>`
    ).join('');
    summaryCard.style.display = 'block';

    // Binary coloring for current workout
    // Collect all primaries first, then secondaries excluding any that are primary
    // anywhere in the workout — otherwise a muscle that's secondary in an early
    // exercise and primary in a later one lands in both (duplicate legend entry).
    const primaryMuscles = new Set();
    const secondaryMuscles = new Set();
    exercises.forEach(ex => (ex.primary || []).forEach(m => primaryMuscles.add(m)));
    exercises.forEach(ex => (ex.secondary || []).forEach(m => { if (!primaryMuscles.has(m)) secondaryMuscles.add(m); }));
    primaryMuscles.forEach(m =>
      (MUSCLE_TO_SVG[m]||[]).forEach(id => { const el = document.getElementById(id); if (el) el.classList.add('active-primary'); }));
    secondaryMuscles.forEach(m =>
      (MUSCLE_TO_SVG[m]||[]).forEach(id => { const el = document.getElementById(id); if (el && !el.classList.contains('active-primary')) el.classList.add('active-secondary'); }));

    document.getElementById('diagram-summary-list').innerHTML = summaryHtml;
    const legend = document.getElementById('muscle-legend');
    let html = '';
    primaryMuscles.forEach(m => { html += `<div class="legend-item"><div class="legend-dot"></div>${MUSCLE_NAMES[m]}</div>`; });
    secondaryMuscles.forEach(m => { html += `<div class="legend-item"><div class="legend-dot secondary"></div>${MUSCLE_NAMES[m]} <span style="color:var(--text2);opacity:.7">(sec)</span></div>`; });
    legend.innerHTML = html;

  } else {
    const logs = filterLogsByKey(getWorkoutLogs(), diagramFilter);
    if (logs.length === 0) {
      summaryCard.style.display = 'none';
      document.getElementById('muscle-legend').innerHTML = '';
      document.getElementById('diagram-summary-list').innerHTML = '';
      return;
    }
    exercises = logs.flatMap(log => log.exercises || []);
    const labels = { all:'all time', week:'this week', month:'this month', starred:'saved workouts' };
    summaryHtml = `<div style="font-size:12px;color:var(--text2)">${logs.length} workout${logs.length !== 1 ? 's' : ''} — ${labels[diagramFilter]}</div>`;
    summaryCard.style.display = 'block';
    document.getElementById('diagram-summary-list').innerHTML = summaryHtml;

    // Frequency-based intensity coloring for log views
    // Tally all primaries first, then secondaries excluding any muscle counted
    // as primary anywhere — prevents the same muscle appearing in both legends.
    const primaryCount = {};
    const secondaryCount = {};
    exercises.forEach(ex => (ex.primary || []).forEach(m => { primaryCount[m] = (primaryCount[m] || 0) + 1; }));
    exercises.forEach(ex => (ex.secondary || []).forEach(m => { if (primaryCount[m] === undefined) secondaryCount[m] = (secondaryCount[m] || 0) + 1; }));

    const maxP = Math.max(1, ...Object.values(primaryCount));
    const maxS = Math.max(1, ...Object.values(secondaryCount));

    Object.entries(primaryCount).forEach(([m, count]) => {
      const intensity = 0.3 + 0.7 * Math.sqrt(count / maxP); // sqrt for perceptual evenness
      (MUSCLE_TO_SVG[m]||[]).forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.classList.add('active-primary'); el.style.fillOpacity = intensity; }
      });
    });
    Object.entries(secondaryCount).forEach(([m, count]) => {
      const intensity = 0.25 + 0.55 * Math.sqrt(count / maxS);
      (MUSCLE_TO_SVG[m]||[]).forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.classList.contains('active-primary')) { el.classList.add('active-secondary'); el.style.fillOpacity = intensity; }
      });
    });

    const legend = document.getElementById('muscle-legend');
    let html = '';
    Object.keys(primaryCount).forEach(m => { html += `<div class="legend-item"><div class="legend-dot"></div>${MUSCLE_NAMES[m]}</div>`; });
    Object.keys(secondaryCount).forEach(m => { html += `<div class="legend-item"><div class="legend-dot secondary"></div>${MUSCLE_NAMES[m]} <span style="color:var(--text2);opacity:.7">(sec)</span></div>`; });
    legend.innerHTML = html;
  }
}

// Muscle click handler
document.addEventListener('click', e => {
  const muscle = e.target.closest('.muscle');
  if (!muscle) return;
  const muscleKey = muscle.dataset.muscle;
  if (!muscleKey) return;

  let matchingExercises = [];
  let noDataMsg = '';

  if (diagramFilter === 'current') {
    if (currentWorkout.length === 0) return;
    matchingExercises = currentWorkout
      .filter(item => item.exercise.primary.includes(muscleKey) || item.exercise.secondary.includes(muscleKey))
      .map(item => ({
        name: item.exercise.name,
        detail: `${item.sets} sets × ${item.reps} reps @ ${item.weight}`,
        isPrimary: item.exercise.primary.includes(muscleKey)
      }));
    noDataMsg = 'No exercises in current workout target this muscle.';
  } else {
    const logs = filterLogsByKey(getWorkoutLogs(), diagramFilter);
    if (logs.length === 0) return;
    const seen = new Set();
    logs.forEach(log => {
      (log.exercises || []).forEach(ex => {
        const isPrimary = (ex.primary || []).includes(muscleKey);
        const isSecondary = (ex.secondary || []).includes(muscleKey);
        if ((isPrimary || isSecondary) && !seen.has(ex.name)) {
          seen.add(ex.name);
          matchingExercises.push({ name: ex.name, detail: null, isPrimary });
        }
      });
    });
    noDataMsg = 'No logged exercises target this muscle.';
  }

  document.getElementById('popup-muscle-name').textContent = MUSCLE_NAMES[muscleKey] || muscleKey;
  const list = document.getElementById('popup-exercises');
  if (matchingExercises.length === 0) {
    list.innerHTML = `<p style="color:var(--text2);font-size:13px">${noDataMsg}</p>`;
  } else {
    list.innerHTML = matchingExercises.map(item => `
      <div style="padding:6px 0;border-bottom:1px solid var(--border)">
        <div style="font-weight:600;font-size:14px">${item.name}</div>
        <div style="font-size:12px;color:var(--text2)">${item.detail ? item.detail + ' &mdash; ' : ''}
          <span class="badge badge-${item.isPrimary ? 'primary' : 'secondary'}">${item.isPrimary ? 'Primary' : 'Secondary'}</span>
        </div>
      </div>
    `).join('');
  }
  document.getElementById('overlay').classList.add('show');
  document.getElementById('muscle-popup').classList.add('show');
});

function closeMusclePopup() {
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('muscle-popup').classList.remove('show');
}

// ==================== WORKOUT LOGGING ====================
let logStarred = false;
function openLogModal() {
  if (currentWorkout.length === 0) return;
  logStarred = false;
  document.getElementById('star-icon').style.fill = 'none';
  document.getElementById('save-name-group').style.display = 'none';
  document.getElementById('save-name').value = '';
  const now = new Date();
  document.getElementById('log-date').value = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const notesEl = document.getElementById('log-notes');
  if (notesEl) notesEl.value = '';
  const summary = document.getElementById('log-exercise-summary');
  const durMin = Math.floor(logDuration / 60);
  const durSec = logDuration % 60;
  const durLabel = logDuration > 0
    ? `<div style="font-size:12px;color:var(--text2);margin-bottom:8px">Duration: <strong style="color:var(--text)">${durMin}:${String(durSec).padStart(2,'0')}</strong> &middot; ~<strong style="color:var(--text)">${estimateCalories(logDuration)}</strong> cal</div>`
    : '';
  // Prefill with what was actually done in the timer (sets tapped "Done"); fall back to the plan.
  const tracked = timerSetsDone.length === currentWorkout.length && timerSetsDone.some(n => n > 0);
  const esc = v => String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  summary.innerHTML = durLabel +
    `<label>What you did</label><div class="log-ex-hint">Adjust anything that changed. Exercises with 0 sets aren't logged.</div>` +
    currentWorkout.map((item, i) => {
      const sets = tracked ? timerSetsDone[i] : item.sets;
      return `<div class="log-ex-row${parseInt(sets) > 0 ? '' : ' skipped'}" data-i="${i}">
        <div class="log-ex-name">${item.exercise.name}</div>
        <div class="log-ex-fields">
          <label>Sets<input data-f="sets" type="number" inputmode="numeric" min="0" max="20" value="${esc(sets)}" oninput="this.closest('.log-ex-row').classList.toggle('skipped', !(parseInt(this.value) > 0))"></label>
          <label>Reps<input data-f="reps" type="text" value="${esc(item.reps)}"></label>
          <label>Wt<input data-f="weight" type="text" value="${esc(item.weight)}"></label>
        </div>
      </div>`;
    }).join('');
  document.getElementById('log-modal').classList.add('show');
}
function toggleStar() {
  logStarred = !logStarred;
  document.getElementById('star-icon').style.fill = logStarred ? 'var(--accent)' : 'none';
  document.getElementById('save-name-group').style.display = logStarred ? 'block' : 'none';
  if (logStarred) document.getElementById('save-name').focus();
}
function closeLogModal() { document.getElementById('log-modal').classList.remove('show'); }

function saveWorkoutLog() {
  const date = document.getElementById('log-date').value;
  const notesEl = document.getElementById('log-notes');
  const notes = notesEl ? notesEl.value : '';
  if (!date) return;

  const toData = (item, sets, reps, weight) => ({
    id: item.exercise.id, name: item.exercise.name, sets, reps, weight,
    primary: item.exercise.primary, secondary: item.exercise.secondary
  });
  // Log what was actually done (edited in the modal)…
  const exerciseData = [...document.querySelectorAll('#log-exercise-summary .log-ex-row')].map(row => {
    const item = currentWorkout[parseInt(row.dataset.i)];
    const val = f => row.querySelector(`[data-f="${f}"]`).value.trim();
    return toData(item, parseInt(val('sets')) || 0, val('reps') || item.reps, val('weight') || item.weight);
  }).filter(e => e.sets > 0);
  if (exerciseData.length === 0) { showToast('Add at least one set to log this workout'); return; }
  // …but save the planned workout as the reusable template.
  const templateData = currentWorkout.map(item => toData(item, item.sets, item.reps, item.weight));

  const log = { id: Date.now().toString(36), date, notes, starred: logStarred, duration: logDuration || null, exercises: exerciseData, savedId: loadedSavedId || null };
  const logs = getWorkoutLogs();
  logs.push(log);
  logs.sort((a,b) => b.date.localeCompare(a.date));
  saveWorkoutLogs(logs);

  if (logStarred) {
    const customName = (document.getElementById('save-name').value || '').trim();
    const workoutName = customName || `${formatDate(date)} Workout`;
    const saved = getSavedWorkouts();
    saved.push({ id: Date.now().toString(36), name: workoutName, exercises: templateData, created: date });
    saveSavedWorkouts(saved);
  }

  closeLogModal();
  clearWorkout();
  switchTab('log');
  if (getSettings().stretchOnOpen !== false) {
    const cooldown = STRETCH_ROUTINES.find(r => r.id === 'cooldown');
    if (cooldown) setTimeout(() => showStretchPrompt(cooldown, 'Nice work. Cool down?', 'Start cooldown'), 400);
  }
}

// ==================== SAVED WORKOUTS ====================
function renderSavedWorkouts() {
  const saved = getSavedWorkouts();
  const list = document.getElementById('saved-list');
  const empty = document.getElementById('saved-empty');
  list.style.display = '';
  if (saved.length === 0) { list.innerHTML = ''; empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  const logs = getWorkoutLogs();
  list.innerHTML = saved.map(w => {
    const useCount = countSavedUsage(w.id, logs);
    const useText = useCount === 0 ? 'Never used' : useCount === 1 ? 'Used 1 time' : `Used ${useCount} times`;
    return `
    <div class="card" style="cursor:pointer" onclick="openSavedEdit('${w.id}')">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div style="flex:1;min-width:0">
          <div style="font-size:14px;font-weight:600">${w.name}</div>
          <div style="font-size:12px;color:var(--text2);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${w.exercises.map(e=>e.name).join(', ')}</div>
          <div style="font-size:11px;color:var(--text2);margin-top:2px">${useText}</div>
        </div>
        <button class="btn btn-sm btn-primary" style="margin-left:10px;flex-shrink:0" onclick="event.stopPropagation();loadSavedWorkout('${w.id}')">Load</button>
      </div>
    </div>`;
  }).join('');
}

let loadedSavedId = null;

function loadSavedWorkout(id) {
  const saved = getSavedWorkouts();
  const w = saved.find(s => s.id === id);
  if (!w) return;
  loadedSavedId = id;
  currentWorkout = w.exercises.map(e => {
    const exercise = EXERCISES.find(ex => ex.id === e.id) || {
      id:e.id, name:e.name, category:'complex', equipment:'kettlebell',
      difficulty:'intermediate', primary:e.primary||[], secondary:e.secondary||[]
    };
    return { exercise, sets:e.sets, reps:e.reps, weight:e.weight };
  });
  renderCurrentWorkout();

  // Show source subtitle under Current Workout
  const srcEl = document.getElementById('workout-source');
  srcEl.textContent = w.exercises.length + ' exercises from "' + w.name + '"';
  srcEl.style.display = 'block';

  // Collapse generate settings and show saved source bar
  document.getElementById('quick-settings').style.display = 'none';
  document.getElementById('quick-expand-bar').style.display = 'none';
  document.getElementById('saved-source-name').textContent = w.name;
  document.getElementById('saved-source-bar').style.display = 'flex';

  // Switch to Build tab to show the loaded workout
  switchTab('build');
}

function editLoadedSaved() {
  if (loadedSavedId) {
    switchTab('saved');
    openSavedEdit(loadedSavedId);
  }
}

function toggleSavedList() {
  // No-op — saved workouts now have their own tab
}

function countSavedUsage(savedId, logs) {
  return (logs || getWorkoutLogs()).filter(l => l.savedId === savedId).length;
}

function deleteSaved(id) {
  const before = getSavedWorkouts().slice();
  const gone = before.find(s => s.id === id);
  saveSavedWorkouts(before.filter(s => s.id !== id));
  deleteSavedFromFirestore(id);
  renderSavedWorkouts();
  showUndoToast(`Deleted ${gone ? gone.name : 'workout'}`, () => { saveSavedWorkouts(before); renderSavedWorkouts(); });
}

// ==================== EDIT SAVED WORKOUT ====================
let editingSavedId = null;
let editingSavedExercises = [];

function openSavedEdit(id) {
  const saved = getSavedWorkouts();
  const w = saved.find(s => s.id === id);
  if (!w) return;
  editingSavedId = id;
  editingSavedExercises = w.exercises.map(e => ({...e}));

  document.getElementById('saved-edit-name').value = w.name;
  document.getElementById('saved-edit-notes').value = w.notes || '';

  const logs = getWorkoutLogs();
  const useCount = countSavedUsage(id, logs);
  const useText = useCount === 0 ? 'Never used' : useCount === 1 ? 'Used 1 time' : `Used ${useCount} times`;
  document.getElementById('saved-edit-usage').textContent = useText;

  renderSavedEditExercises();

  document.getElementById('saved-list').style.display = 'none';
  document.getElementById('saved-empty').style.display = 'none';
  document.getElementById('saved-edit').style.display = 'block';
}

function closeSavedEdit() {
  document.getElementById('saved-edit').style.display = 'none';
  document.getElementById('saved-list').style.display = '';
  editingSavedId = null;
  editingSavedExercises = [];
  renderSavedWorkouts();
}

function renderSavedEditExercises() {
  const el = document.getElementById('saved-edit-exercises');
  el.innerHTML = editingSavedExercises.map((e, i) => `
    <div class="workout-item" style="position:relative" draggable="true" data-eidx="${i}"
      ondragstart="editDragStart(event,${i})" ondragover="editDragOver(event)" ondragleave="editDragLeave(event)" ondrop="editDragDrop(event,${i})" ondragend="editDragEnd(event)"
      ontouchstart="editTouchStart(event,${i})" ontouchmove="editTouchMove(event)" ontouchend="editTouchEnd(event,${i})">
      <div class="drag-handle"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></svg></div>
      <div style="flex:1;min-width:0">
        <div style="font-size:14px;font-weight:600">${e.name}</div>
        <div style="font-size:12px;color:var(--text2)">${e.sets}x${e.reps} @ ${e.weight}</div>
      </div>
      <button class="remove-btn" onclick="editRemoveExercise(${i})">&#215;</button>
    </div>
  `).join('');
}

function editRemoveExercise(i) {
  editingSavedExercises.splice(i, 1);
  renderSavedEditExercises();
}

// Drag reorder for edit screen (desktop)
let editDragIdx = null;
function editDragStart(e, i) { editDragIdx = i; e.currentTarget.classList.add('dragging'); }
function editDragOver(e) {
  e.preventDefault();
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const midY = rect.top + rect.height / 2;
  el.classList.toggle('drag-over', e.clientY < midY);
  el.classList.toggle('drag-over-bottom', e.clientY >= midY);
}
function editDragLeave(e) { e.currentTarget.classList.remove('drag-over', 'drag-over-bottom'); }
function editDragDrop(e, i) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over', 'drag-over-bottom');
  if (editDragIdx === null) return;
  const rect = e.currentTarget.getBoundingClientRect();
  let dropIdx = e.clientY >= rect.top + rect.height / 2 ? i + 1 : i;
  if (dropIdx > editDragIdx) dropIdx--;
  if (dropIdx !== editDragIdx) {
    const item = editingSavedExercises.splice(editDragIdx, 1)[0];
    editingSavedExercises.splice(dropIdx, 0, item);
    renderSavedEditExercises();
  }
}
function editDragEnd(e) { editDragIdx = null; e.currentTarget.classList.remove('dragging', 'drag-over', 'drag-over-bottom'); }

// Touch drag reorder for edit screen (mobile)
let editTouchIdx = null;
function editTouchStart(e, i) {
  if (!e.target.closest('.drag-handle')) return;
  editTouchIdx = i;
  e.currentTarget.classList.add('dragging');
}
function editTouchMove(e) {
  if (editTouchIdx === null) return;
  e.preventDefault();
  const y = e.touches[0].clientY;
  const items = document.querySelectorAll('#saved-edit-exercises .workout-item');
  items.forEach(el => el.classList.remove('drag-over', 'drag-over-bottom'));
  for (const el of items) {
    const rect = el.getBoundingClientRect();
    if (y > rect.top && y < rect.bottom) {
      const midY = rect.top + rect.height / 2;
      el.classList.toggle('drag-over', y < midY);
      el.classList.toggle('drag-over-bottom', y >= midY);
      break;
    }
  }
}
function editTouchEnd(e, i) {
  if (editTouchIdx === null) return;
  const y = e.changedTouches[0].clientY;
  const items = document.querySelectorAll('#saved-edit-exercises .workout-item');
  let dropIdx = editTouchIdx;
  for (const el of items) {
    const rect = el.getBoundingClientRect();
    if (y > rect.top && y < rect.bottom) {
      const idx = parseInt(el.dataset.eidx);
      const midY = rect.top + rect.height / 2;
      dropIdx = y >= midY ? idx + 1 : idx;
      break;
    }
  }
  items.forEach(el => { el.classList.remove('dragging', 'drag-over', 'drag-over-bottom'); });
  if (dropIdx > editTouchIdx) dropIdx--;
  if (editTouchIdx !== dropIdx) {
    const item = editingSavedExercises.splice(editTouchIdx, 1)[0];
    editingSavedExercises.splice(dropIdx, 0, item);
    renderSavedEditExercises();
  }
  editTouchIdx = null;
}

function saveSavedEdit() {
  const saved = getSavedWorkouts();
  const w = saved.find(s => s.id === editingSavedId);
  if (!w) return;
  w.name = document.getElementById('saved-edit-name').value.trim() || w.name;
  w.notes = document.getElementById('saved-edit-notes').value.trim();
  w.exercises = editingSavedExercises;
  saveSavedWorkouts(saved);
  closeSavedEdit();
}

function loadFromEdit() {
  loadSavedWorkout(editingSavedId);
  document.getElementById('saved-edit').style.display = 'none';
}

function deleteFromEdit() {
  const id = editingSavedId;
  deleteSaved(id);
  document.getElementById('saved-edit').style.display = 'none';
  editingSavedId = null;
  editingSavedExercises = [];
  renderSavedWorkouts();
}

// ==================== LOG DISPLAY ====================
function filterLogsByKey(logs, key) {
  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
  if (key === 'starred') return logs.filter(l => l.starred);
  if (key === 'week') {
    const weekStart = new Date(today); weekStart.setDate(today.getDate() - today.getDay());
    return logs.filter(l => l.date >= weekStart.toISOString().slice(0, 10) && l.date <= todayStr);
  }
  if (key === 'month') {
    const monthStr = todayStr.slice(0, 7);
    return logs.filter(l => l.date.slice(0, 7) === monthStr);
  }
  return logs;
}

function filterLogsByPill(logs) { return filterLogsByKey(logs, logFilter); }

function setLogFilter(filter) {
  logFilter = filter;
  document.querySelectorAll('.log-pill').forEach(p => p.classList.toggle('active', p.dataset.filter === filter));
  renderLog();
}

function renderLog() {
  const logs = getWorkoutLogs();
  const stretchLogs = getStretchLogs();
  const list = document.getElementById('log-list');
  const empty = document.getElementById('log-empty');
  if (logs.length === 0 && stretchLogs.length === 0) { list.innerHTML = ''; empty.style.display = 'block'; return; }

  const filtered = filterLogsByPill(logs);
  // Stretch sessions can't be saved, so they never show under the Saved pill.
  const stretchFiltered = logFilter === 'starred' ? [] : filterLogsByKey(stretchLogs, logFilter);
  const emptyMessages = { week:'Nothing logged this week', month:'Nothing logged this month', starred:'No saved workouts logged yet', all:'' };
  if (filtered.length === 0 && stretchFiltered.length === 0) { list.innerHTML = `<div class="empty-state"><p>${emptyMessages[logFilter] || 'Nothing logged'}</p></div>`; empty.style.display = 'none'; return; }
  empty.style.display = 'none';

  const entries = [];
  filtered.forEach(log => {
    const totalSets = log.exercises.reduce((s,e) => s + (parseInt(e.sets)||0), 0);
    const durStr = log.duration > 0
      ? (() => { const m = Math.floor(log.duration/60), s = log.duration%60; return `${m}:${String(s).padStart(2,'0')}`; })()
      : null;
    entries.push({ date: log.date, html: `
    <div class="log-entry">
      <div class="log-date">${log.starred?'<svg width="12" height="12" viewBox="0 0 24 24" fill="var(--accent)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" style="vertical-align:-1px;margin-right:4px" aria-label="Saved"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>':''}${formatDate(log.date)}</div>
      <div class="log-exercises">${log.exercises.map(e => e.name).join(', ')}</div>
      <div class="log-stats">
        <span>${log.exercises.length} exercises</span>
        <span>${totalSets} total sets</span>
        ${durStr ? `<span>&#9201; ${durStr}</span><span>~${estimateCalories(log.duration)} cal</span>` : ''}
        ${log.notes ? `<span>${log.notes}</span>` : ''}
      </div>
      <div class="log-actions">
        <button class="btn btn-sm btn-secondary" onclick="reloadWorkout('${log.id}')">Reload</button>
        <button class="btn btn-sm btn-danger" onclick="deleteLog('${log.id}')">Delete</button>
      </div>
    </div>` });
  });
  stretchFiltered.forEach(log => {
    const mins = Math.max(1, Math.round((log.durationSec||0)/60));
    entries.push({ date: log.date, html: `
    <div class="log-entry stretch-entry">
      <div class="log-date">${formatDate(log.date)}</div>
      <div class="log-exercises">${log.routineName}</div>
      <div class="log-stats">
        <span>${log.count} stretches</span>
        <span>&#9201; ${mins} min</span>
      </div>
      <div class="log-actions">
        <button class="btn btn-sm btn-danger" onclick="deleteStretchLog('${log.id}')">Delete</button>
      </div>
    </div>` });
  });
  entries.sort((a,b) => b.date.localeCompare(a.date));
  list.innerHTML = entries.map(e => e.html).join('');
}

function deleteStretchLog(id) {
  const before = getStretchLogs().slice();
  saveStretchLogs(before.filter(l => l.id !== id));
  renderLog();
  showUndoToast('Stretch session deleted', () => { saveStretchLogs(before); renderLog(); });
}

function reloadWorkout(logId) {
  const logs = getWorkoutLogs();
  const log = logs.find(l => l.id === logId);
  if (!log) return;
  currentWorkout = log.exercises.map(e => {
    const exercise = EXERCISES.find(ex => ex.id === e.id) || {
      id: e.id, name: e.name, category: 'complex', equipment: 'kettlebell',
      difficulty: 'intermediate', primary: e.primary || [], secondary: e.secondary || []
    };
    return { exercise, sets: e.sets, reps: e.reps, weight: e.weight };
  });
  renderCurrentWorkout();
  switchTab('build');
}

function deleteLog(logId) {
  const before = getWorkoutLogs().slice();
  const logs = before.filter(l => l.id !== logId);
  saveWorkoutLogs(logs);
  deleteLogFromFirestore(logId);
  renderLog();
  showUndoToast('Workout deleted', () => { saveWorkoutLogs(before); renderLog(); if (typeof renderInsights === 'function') renderInsights(); });
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric', year:'numeric' });
}

// ==================== CALENDAR ====================

// ==================== INSIGHTS ====================
function renderInsights() {
  const logs = getWorkoutLogs();
  renderTopExercises(logs);
  renderVolumeChart(logs);
  renderHeatmap(logs);
  renderSuggestions(logs);
}

function renderTopExercises(logs) {
  const counts = {};
  logs.forEach(log => log.exercises.forEach(e => { counts[e.name] = (counts[e.name]||0) + 1; }));
  const sorted = Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,5);
  const el = document.getElementById('top-exercises');
  if (sorted.length === 0) {
    el.innerHTML = '<li class="empty-state" style="padding:10px"><p>Log workouts to see your top exercises</p></li>';
    return;
  }
  el.innerHTML = sorted.map(([name, count], i) =>
    `<li class="rank-item"><span class="rank-num">${i+1}</span><span style="flex:1">${name}</span><span style="color:var(--text2);font-size:12px">${count}x</span></li>`
  ).join('');
}

function renderVolumeChart(logs) {
  const canvas = document.getElementById('volume-chart');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  const W = rect.width, H = rect.height;

  // Get last 8 weeks of data
  const weeks = [];
  const now = new Date();
  for (let i = 7; i >= 0; i--) {
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - (now.getDay() + i*7));
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    const startStr = weekStart.toISOString().slice(0,10);
    const endStr = weekEnd.toISOString().slice(0,10);
    const weekLogs = logs.filter(l => l.date >= startStr && l.date <= endStr);
    const totalSets = weekLogs.reduce((s, log) => s + log.exercises.reduce((s2,e) => s2 + (parseInt(e.sets)||0), 0), 0);
    weeks.push({ label: `${weekStart.getMonth()+1}/${weekStart.getDate()}`, count: weekLogs.length, sets: totalSets });
  }

  ctx.clearRect(0,0,W,H);
  const pad = { top:20, right:10, bottom:30, left:35 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;
  const maxSets = Math.max(...weeks.map(w => w.sets), 10);
  const barW = chartW / weeks.length * 0.6;
  const gap = chartW / weeks.length;

  // Grid lines
  ctx.strokeStyle = '#2a2a3e';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + chartH - (chartH * i / 4);
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();
    ctx.fillStyle = '#8888a0'; ctx.font = '10px sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(Math.round(maxSets * i / 4), pad.left - 5, y + 3);
  }

  // Bars
  weeks.forEach((w, i) => {
    const x = pad.left + i * gap + (gap - barW) / 2;
    const h = (w.sets / maxSets) * chartH;
    const y = pad.top + chartH - h;

    const grad = ctx.createLinearGradient(x, y, x, pad.top + chartH);
    grad.addColorStop(0, '#ff6b35');
    grad.addColorStop(1, '#ff6b3533');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, h, [4,4,0,0]);
    ctx.fill();

    // Workout count on top
    if (w.count > 0) {
      ctx.fillStyle = '#e8e8f0'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(w.count + 'w', x + barW/2, y - 5);
    }

    // Week label
    ctx.fillStyle = '#8888a0'; ctx.font = '10px sans-serif';
    ctx.fillText(w.label, x + barW/2, H - pad.bottom + 15);
  });

  // Y axis label
  ctx.save(); ctx.translate(10, pad.top + chartH/2); ctx.rotate(-Math.PI/2);
  ctx.fillStyle = '#8888a0'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('Total Sets', 0, 0);
  ctx.restore();
}

function renderHeatmap(logs) {
  const container = document.getElementById('heatmap-diagram');
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - heatmapDays);
  const cutoffStr = cutoff.toISOString().slice(0,10);
  const recentLogs = logs.filter(l => l.date >= cutoffStr);

  // Count muscle frequency
  const freq = {};
  recentLogs.forEach(log => {
    log.exercises.forEach(e => {
      (e.primary||[]).forEach(m => { freq[m] = (freq[m]||0) + 2; });
      (e.secondary||[]).forEach(m => { freq[m] = (freq[m]||0) + 1; });
    });
  });

  const maxFreq = Math.max(...Object.values(freq), 1);

  // Clone the SVGs
  container.innerHTML = '';
  ['svg-front','svg-back'].forEach(svgId => {
    const orig = document.getElementById(svgId);
    const clone = orig.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('.muscle').forEach(m => {
      m.classList.remove('active-primary','active-secondary');
      const muscle = m.dataset.muscle;
      if (muscle && freq[muscle]) {
        const intensity = freq[muscle] / maxFreq;
        const alpha = 0.2 + intensity * 0.8;
        m.style.fill = `rgba(255,107,53,${alpha})`;
      }
    });
    const wrap = document.createElement('div');
    wrap.className = 'body-view';
    wrap.appendChild(clone);
    container.appendChild(wrap);
  });
}

function setHeatmapRange(btn, days) {
  document.querySelectorAll('.heatmap-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  heatmapDays = days;
  renderInsights();
}

function renderSuggestions(logs) {
  const el = document.getElementById('suggestions-list');
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 7);
  const cutoffStr = cutoff.toISOString().slice(0,10);
  const recentLogs = logs.filter(l => l.date >= cutoffStr);

  // Find muscles worked recently
  const recentMuscles = new Set();
  recentLogs.forEach(log => {
    log.exercises.forEach(e => {
      (e.primary||[]).forEach(m => recentMuscles.add(m));
    });
  });

  // Find muscles NOT worked
  const allMuscles = Object.keys(MUSCLE_NAMES);
  const neglected = allMuscles.filter(m => !recentMuscles.has(m) && m !== 'core');

  if (neglected.length === 0 && logs.length > 0) {
    el.innerHTML = '<div style="padding:10px;font-size:13px;color:var(--green)">Great coverage! You\'ve hit all muscle groups in the last 7 days.</div>';
    return;
  }
  if (logs.length === 0) {
    el.innerHTML = '<div class="empty-state" style="padding:10px"><p>Log workouts to get suggestions</p></div>';
    return;
  }

  // Find exercises that target neglected muscles
  const suggestions = [];
  const usedIds = new Set();
  neglected.forEach(muscle => {
    const exs = EXERCISES.filter(e => e.primary.includes(muscle) && !usedIds.has(e.id));
    if (exs.length > 0) {
      const ex = exs[Math.floor(Math.random() * exs.length)];
      usedIds.add(ex.id);
      suggestions.push({ exercise: ex, reason: MUSCLE_NAMES[muscle] });
    }
  });

  el.innerHTML = `<div style="font-size:12px;color:var(--text2);margin-bottom:8px">You haven't targeted these muscles in 7+ days:</div>` +
    suggestions.slice(0,5).map(s => `
      <div class="suggestion-item" onclick="addExercise('${s.exercise.id}');switchTab('build')">
        <div style="flex:1">
          <div style="font-size:13px;font-weight:600">${s.exercise.name}</div>
          <div style="font-size:11px;color:var(--text2)">Targets: ${s.reason}</div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
      </div>
    `).join('');
}

// ==================== GEAR SHELF (Generate) ====================
function initGearShelf() {
  const s = getSettings();
  const extraEq = s.extraEquipment || [];
  const saved = (s.lastEquipment || ['kettlebell', 'mat']).filter(eq =>
    eq === 'kettlebell' || eq === 'mat' ||
    (eq === 'slam_ball' && extraEq.includes('slam_ball')) ||
    (eq === 'medicine_ball' && extraEq.includes('medicine_ball'))
  );
  selectedEquipment = new Set(saved.length ? saved : ['kettlebell', 'mat']);
  renderGearShelf();
}

function renderGearShelf() {
  const el = document.getElementById('gear-row');
  if (!el) return;
  const s = getSettings();
  const extraEq = s.extraEquipment || [];
  const items = [
    { id:'kettlebell', label:'Kettlebell' },
    { id:'mat', label:'Mat / BW' },
    ...(extraEq.includes('slam_ball') ? [{ id:'slam_ball', label:'Slam Ball' }] : []),
    ...(extraEq.includes('medicine_ball') ? [{ id:'medicine_ball', label:'Med Ball' }] : []),
  ];
  el.innerHTML = items.map(item => `
    <div class="gear-item${selectedEquipment.has(item.id) ? ' active' : ''}" data-eq="${item.id}" onclick="toggleGearEquipment('${item.id}')">
      ${GEAR_ICONS[item.id]}
      <span>${item.label}</span>
    </div>
  `).join('');
}

function toggleGearEquipment(eq) {
  if (selectedEquipment.has(eq)) {
    if (selectedEquipment.size > 1) selectedEquipment.delete(eq);
  } else {
    selectedEquipment.add(eq);
  }
  const s = getSettings();
  s.lastEquipment = [...selectedEquipment];
  saveSettingsToStorage(s);
  document.querySelectorAll('.gear-item').forEach(el => {
    el.classList.toggle('active', selectedEquipment.has(el.dataset.eq));
  });
}

// ==================== EQUIPMENT CHIPS (Manual Build) ====================
function renderEquipChips() {
  const el = document.getElementById('equip-chips');
  if (!el) return;
  const extraEq = (getSettings().extraEquipment || []);
  const chips = [
    { id:'all', label:'All' },
    { id:'kettlebell', label:'KB' },
    { id:'mat', label:'Mat' },
    ...(extraEq.includes('slam_ball') ? [{ id:'slam_ball', label:'SB' }] : []),
    ...(extraEq.includes('medicine_ball') ? [{ id:'medicine_ball', label:'MB' }] : []),
  ];
  el.innerHTML = chips.map(c => `
    <div class="equip-chip${equipmentFilter === c.id ? ' active' : ''}" data-eq="${c.id}" onclick="setEquipmentFilter('${c.id}')">${c.label}</div>
  `).join('');
}

function setEquipmentFilter(eq) {
  equipmentFilter = eq;
  document.querySelectorAll('.equip-chip').forEach(c => c.classList.toggle('active', c.dataset.eq === eq));
  renderExerciseList();
}

// ==================== WORKOUT OF THE WEEK ====================
function getWeeklyWorkout() {
  const now = new Date();
  const weekNum = Math.floor((now - new Date(now.getFullYear(), 0, 1)) / (7 * 24 * 60 * 60 * 1000));
  return WEEKLY_WORKOUTS[weekNum % WEEKLY_WORKOUTS.length];
}

function renderWorkoutOfTheWeek() {
  const el = document.getElementById('wotw-card');
  if (!el) return;
  const wotw = getWeeklyWorkout();
  const weekNum = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 1)) / (7 * 24 * 60 * 60 * 1000)) + 1;
  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
      <div style="flex:1;min-width:0">
        <div style="font-size:10px;color:var(--accent);text-transform:uppercase;letter-spacing:1px;margin-bottom:3px;font-weight:700">&#x2728; Week ${weekNum} Pick</div>
        <div style="font-size:15px;font-weight:700">${wotw.name}</div>
        <div style="font-size:12px;color:var(--text2);margin-top:2px">${wotw.focus} &middot; ~${wotw.duration} min &middot; ${wotw.exercises.length} exercises</div>
      </div>
      <button class="btn btn-sm btn-primary" style="flex-shrink:0" onclick="loadWeeklyWorkout()">Load</button>
    </div>
  `;
}

function loadWeeklyWorkout() {
  const wotw = getWeeklyWorkout();
  const s = getSettings();
  const unit = s.unit || 'lb';
  const prefKg = getPreferredWeight();
  const wt = prefKg ? (unit === 'kg' ? prefKg : KG_TO_LB[prefKg]) : null;
  const wtLabel = wt ? (unit === 'kg' ? `${wt} kg` : `${wt} lb`) : '—';
  loadedSavedId = null;
  currentWorkout = wotw.exercises.map(e => {
    const exercise = EXERCISES.find(ex => ex.id === e.id);
    if (!exercise) return null;
    return { exercise, sets:e.sets, reps:e.reps, weight:['mat','slam_ball','medicine_ball'].includes(exercise.equipment) ? 'BW' : wtLabel };
  }).filter(Boolean);
  renderCurrentWorkout();
  const srcEl = document.getElementById('workout-source');
  srcEl.textContent = `${currentWorkout.length} exercises · ${wotw.focus} · ${wotw.duration} min`;
  srcEl.style.display = 'block';
  document.getElementById('quick-settings').style.display = 'none';
  document.getElementById('quick-expand-bar').style.display = 'none';
  document.getElementById('saved-source-bar').style.display = 'none';
  setBuildMode('quick');
  showToast(`Loaded: ${wotw.name}`);
}

// ==================== INIT ====================
updatePrefWeightDisplay();
initGearShelf();
renderEquipChips();
renderExerciseList();
renderLog();
updateMusclesTabState();
renderWorkoutOfTheWeek();
// Don't greet first-time visitors with a pop-up; suggest a stretch on return visits only.
(function maybeShowStretchOnOpen() {
  let returning = false;
  try { returning = localStorage.getItem('kf_returning') === '1'; localStorage.setItem('kf_returning', '1'); } catch (e) {}
  returning = returning || getWorkoutLogs().length > 0 || getStretchLogs().length > 0;
  if (returning && getSettings().stretchOnOpen !== false) showStretchPrompt();
})();
