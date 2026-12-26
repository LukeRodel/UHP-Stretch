/* Public references are deliberately separated from app-authored intermediate/unsourced landmarks. */
const romLevels = [
  {
    "names": [
      "Hands supported",
      "Head closer",
      "Head to floor"
    ],
    "desc": [
      "Sit cross-legged; hinge a little forward with hands or a cushion supporting you.",
      "Fold farther with the head approaching the mat; keep the hips supported.",
      "Public UHP target: head reaches the floor while seated cross-legged, without forcing."
    ],
    "source": [
      "Joe Hippensteel interview",
      "https://zencastr.com/z/ps8QxCk9"
    ],
    "detail": "Hippensteel explicitly describes this floor-contact reference in his interview. The intermediate levels are app landmarks."
  },
  {
    "names": [
      "High support",
      "Low support",
      "Shoulders down"
    ],
    "desc": [
      "Sit between your heels with support behind your torso; recline only slightly.",
      "Use a lower support and recline farther, knees comfortable against the mat.",
      "Demonstrated endpoint: shoulders and knees rest on the floor with shins down. Do not force painful knees."
    ],
    "source": [
      "UHP-method demonstration",
      "https://www.tomrowlandpodcast.com/episodes/tom-rowland-progressing-towards-the-lie-back-quad-stretch-tom-rowland-podcast-ep"
    ],
    "detail": "Rowland demonstrates supported progression toward a full recline with Joe Hippensteel's method."
  },
  {
    "names": [
      "Upright butterfly",
      "Forward lean",
      "Deeper fold"
    ],
    "desc": [
      "Soles together; knees relaxed outward; hands hold feet.",
      "Lean toward the feet while allowing the knees to settle naturally.",
      "Torso reaches comfortably toward the feet, with both knees low. Do not press the knees downward."
    ],
    "detail": "Observable app landmarks for the listed position; no exact UHP endpoint located."
  },
  {
    "names": [
      "Knee elevated",
      "Knee nearing mat",
      "Knee touches mat"
    ],
    "desc": [
      "On your back, bend one hip and gently guide the knee across; support it if needed.",
      "Knee comes closer to the mat; shoulders remain supported.",
      "Public demonstration: bent knee contacts the mat on the opposite side while the opposite shoulder stays down."
    ],
    "source": [
      "Joe & Mimi demonstration",
      "https://www.tomrowlandpodcast.com/episodes/tom-rowland-stretching-challenge-joe-hippensteel-physical-friday-ep-484"
    ],
    "detail": "Rowland's episode notes identify knee contact with the opposite shoulder down as the target."
  },
  {
    "names": [
      "Low rear reach",
      "Higher rear reach",
      "UHP reference"
    ],
    "desc": [
      "Hands behind on a low support, shoulders relaxed.",
      "Hands farther behind and higher relative to the torso; avoid a painful shoulder position.",
      "The public demonstration describes approximately 120° behind/up. Compare with the source, not the drawing; never force the angle."
    ],
    "source": [
      "Joe & Mimi demonstration",
      "https://www.tomrowlandpodcast.com/episodes/tom-rowland-stretching-challenge-joe-hippensteel-physical-friday-ep-484"
    ],
    "detail": "The episode describes a countertop-assisted variation and reports 120° as the reference. The picture shows a comfortable supported approximation, not an angle measurement."
  },
  {
    "names": [
      "Across chest",
      "Near opposite shoulder",
      "Elbow farther across"
    ],
    "desc": [
      "Guide the upper arm across the chest without lifting the shoulder.",
      "Upper arm approaches the opposite shoulder; keep the neck relaxed.",
      "Reach farther across comfortably, with support at the elbow. Both sides should be comfortable."
    ],
    "tech": [
      "UHP-method arm-across demonstration",
      "https://www.tomrowlandpodcast.com/episodes/tom-rowland-10k-push-up-challenge-wrist-and-shoulder-care-tom-rowland-podcast-ep-730"
    ],
    "detail": "A UHP-trained participant describes the technique; an exact achievement threshold was not found."
  },
  {
    "names": [
      "Short stance",
      "Longer stance",
      "Heel remains down"
    ],
    "desc": [
      "Hands on wall; back heel down in a short split stance.",
      "Move the rear foot farther back without lifting its heel.",
      "Keep rear heel down as the forward lean increases, with a controlled comfortable stretch."
    ]
  },
  {
    "names": [
      "Small diagonal",
      "Reach toward knee",
      "Torso near knee"
    ],
    "desc": [
      "Sit cross-legged; turn slightly and lean toward one knee.",
      "Reach farther diagonally toward that knee.",
      "Torso approaches the knee without losing sitting support. Compare both sides."
    ]
  },
  {
    "names": [
      "Knees near center",
      "Knees partway over",
      "Knees near side"
    ],
    "desc": [
      "Lie supported with both knees bent, feet planted.",
      "Allow the knees to drift together partly toward one side.",
      "Both knees approach the mat to one side with no painful twist; shoulders remain supported."
    ]
  },
  {
    "names": [
      "Forearms down",
      "Partial press-up",
      "Chest lifted"
    ],
    "desc": [
      "Prone, rest on forearms with pelvis on mat.",
      "Press gently up with bent elbows and pelvis supported.",
      "Arms extend farther only if comfortable; chest opens without low-back compression."
    ]
  },
  {
    "names": [
      "Upright lunge",
      "Hips forward",
      "Deeper supported lunge"
    ],
    "desc": [
      "Half-kneel on a pad; front foot flat, torso upright.",
      "Move hips forward a little; keep balance and pelvis controlled.",
      "Front hip and rear thigh lengthen as hips move farther forward, without back arch or knee pain."
    ]
  },
  {
    "names": [
      "Small shift",
      "Deeper shift",
      "Supported low shift"
    ],
    "desc": [
      "Feet wide, shift a little toward one knee.",
      "Bend that knee farther with the other leg long and heel down.",
      "Reach a comfortable low lateral position; knee tracks with toes and opposite leg remains extended."
    ]
  },
  {
    "names": [
      "High supported lunge",
      "Hands toward mat",
      "Lower supported lunge"
    ],
    "desc": [
      "Wide stance; shift to one side with hands on a high support.",
      "Hands come lower as the hips shift and trunk leans forward.",
      "Hands reach low support or mat in a comfortable wide lunge; do not force hip depth."
    ]
  },
  {
    "names": [
      "High squat",
      "Mid squat",
      "Low supported squat"
    ],
    "desc": [
      "Feet wide, squat partway with hands supported as needed.",
      "Lower to a mid squat, heels supported and knees tracking over toes.",
      "Sit comfortably lower with heels supported; lean forward only within your range."
    ]
  },
  {
    "names": [
      "Hands at knees",
      "Hands at shins",
      "Fingers toward floor"
    ],
    "desc": [
      "Hinge at hips; hands reach knees with comfortable soft knees.",
      "Reach farther along shins without forcing the back.",
      "Fingertips approach or contact the floor comfortably. This is an app benchmark, not a verified UHP head-to-knee standard."
    ]
  },
  {
    "names": [
      "Hands high",
      "Hands lower",
      "Hands toward floor"
    ],
    "desc": [
      "Feet wide; hip hinge with hands supported on thighs or a surface.",
      "Reach down between the feet while keeping a stable stance.",
      "Fingertips approach or reach the floor comfortably, without forcing your head down."
    ]
  },
  {
    "names": [
      "Small side reach",
      "Mid side bend",
      "Long side reach"
    ],
    "desc": [
      "Stand tall; reach one arm overhead, slight side bend.",
      "Tilt farther to the side with hips facing forward.",
      "Lower hand moves farther down the thigh while overhead arm extends; no twisting or pain."
    ]
  },
  {
    "names": [
      "Arms slightly back",
      "Wider reach",
      "Comfortable rear reach"
    ],
    "desc": [
      "Open arms out to the sides slightly behind the rib cage.",
      "Reach wider and farther behind with shoulder blades relaxed.",
      "Arms extend comfortably rearward in a wide position without arching or forcing shoulders."
    ]
  },
  {
    "names": [
      "Elbow overhead",
      "Hand behind head",
      "Hand down upper back"
    ],
    "desc": [
      "Raise the elbow, bend arm, support with the other hand if needed.",
      "Hand reaches behind the head while elbow stays comfortably raised.",
      "Hand reaches farther down the upper back without pulling or neck strain."
    ]
  },
  {
    "names": [
      "Light wrist stretch",
      "Hands supported",
      "Palms flatter"
    ],
    "desc": [
      "Kneel or sit at a support; gently extend the wrists.",
      "Place palms on a supported surface with fingers toward knees.",
      "Palms lie flatter with light pressure and comfortable elbows; do not force wrist extension."
    ]
  },
  {
    "names": [
      "Gentle wrist bend",
      "Supported fists",
      "More comfortable flexion"
    ],
    "desc": [
      "Sit or kneel with wrists lightly flexed; make loose fists.",
      "Support the backs of loose fists lightly; avoid compressing knuckles.",
      "Forearm stretch increases via comfortable wrist flexion, not extra body weight."
    ]
  },
  {
    "names": [
      "Eyes slightly up",
      "Small head tilt",
      "Comfortable upward gaze"
    ],
    "desc": [
      "Sit tall; look slightly above eye level.",
      "Tilt head up gently, keeping shoulders quiet.",
      "A comfortable upward gaze with no dizziness, pinching or forced neck extension."
    ]
  },
  {
    "names": [
      "Small side tilt",
      "Mid side tilt",
      "Comfortable side tilt"
    ],
    "desc": [
      "Sit tall, tip one ear a little toward the shoulder.",
      "Increase side tilt gently with shoulder relaxed.",
      "Comfortable side tilt on both sides without lifting the shoulder or pulling on the head."
    ]
  },
  {
    "names": [
      "Small turn",
      "Mid turn",
      "Comfortable turn"
    ],
    "desc": [
      "Sit tall; rotate head a little toward one shoulder.",
      "Turn farther with chest still facing forward.",
      "Look comfortably toward each shoulder; avoid forcing the neck or twisting the torso."
    ]
  }
];
function visualLevel(rating){return rating>=5?3:rating>=3?2:1}
function ratingForLevel(level){return [1,3,5][level-1]}
