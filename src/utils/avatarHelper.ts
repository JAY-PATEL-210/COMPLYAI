/**
 * Utility to generate gender-appropriate SVG avatars based on name and gender choice.
 * Uses embedded SVG Data URIs to guarantee 100% load reliability without external network dependencies.
 */

const MALE_NAMES_REGEX = /\b(jay|jayesh|patel|marcus|james|john|david|michael|robert|william|richard|joseph|thomas|charles|christopher|daniel|matthew|anthony|mark|steven|paul|andrew|joshua|ken|kevin|brian|george|edward|ronald|timothy|jason|jeffrey|ryan|jacob|gary|nicholas|eric|jonathan|stephen|larry|justin|scott|brandon|benjamin|samuel|gregory|frank|alexander|raymond|patrick|jack|dennis|jerry|tyler|aaron|jose|adam|nathan|henry|douglas|zach|peter|kyle|walter|ethan|jeremy|harold|keith|christian|roger|noah|gerald|carl|terry|sean|austin|arthur|lawrence|jesse|dylan|bryan|joe|jordan|billy|bruce|albert|willie|gabriel|logan|alan|juan|wayne|roy|ralph|randy|eugene|vincent|russell|elijah|louis|bobby|philip|johnny|rahul|amit|rohit|vivek|vikram|vijay|raj|rajesh|sanjay|aniket|rohan|arjun|karan|vicky|sunil|manish)\b/i;

const FEMALE_NAMES_REGEX = /\b(sarah|elena|ananya|mary|patricia|jennifer|linda|elizabeth|barbara|susan|jessica|karen|lisa|nancy|betty|sandra|ashley|dorothy|kimberly|emily|donna|michelle|carol|amanda|melissa|deborah|stephanie|rebecca|sharon|laura|cynthia|kathleen|amy|angela|shirley|anna|brenda|pamela|emma|nicole|helen|samantha|katherine|christine|debra|rachel|carolyn|janet|catherine|maria|heather|diane|virginia|julie|joyce|victoria|olivia|kelly|christina|lauren|joan|evelyn|judith|megan|cheryl|andrea|hannah|martha|jacqueline|frances|gloria|ann|teresa|kathryn|sara|janice|jean|alice|madison|dora|abigail|julia|judy|grace|denise|amber|doris|marilyn|beverly|danielle|theresa|diana|brittany|natalie|sophia|rose|isabella|priya|neha|pooja|sneha|divya|kavya|rita|shweta|megha)\b/i;

export function getGenderFromName(name: string): 'male' | 'female' {
  if (FEMALE_NAMES_REGEX.test(name)) return 'female';
  if (MALE_NAMES_REGEX.test(name)) return 'male';
  return 'male';
}

export function getAvatarUrl(name: string, genderPreference?: 'male' | 'female'): string {
  const gender = genderPreference || getGenderFromName(name);
  const initials = (name || 'Member')
    .trim()
    .split(/\s+/)
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase() || 'CP';

  const maleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
    <defs>
      <linearGradient id="mBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#064e3b"/>
        <stop offset="100%" stop-color="#022c22"/>
      </linearGradient>
    </defs>
    <rect width="100" height="100" rx="28" fill="url(#mBg)" stroke="#059669" stroke-width="2"/>
    <!-- Collar & Shirt -->
    <path d="M 20 100 L 35 70 L 50 82 L 65 70 L 80 100 Z" fill="#047857"/>
    <path d="M 45 75 L 50 95 L 55 75 Z" fill="#10b981"/>
    <!-- Head -->
    <circle cx="50" cy="45" r="21" fill="#fef08a"/>
    <!-- Male Haircut -->
    <path d="M 27 40 C 27 22, 73 22, 73 40 C 73 28, 60 18, 50 18 C 40 18, 27 28, 27 40 Z" fill="#0f172a"/>
    <path d="M 32 28 Q 50 12 68 28 Q 50 18 32 28 Z" fill="#1e293b"/>
    <!-- Glasses -->
    <circle cx="41" cy="44" r="5.5" fill="none" stroke="#0f172a" stroke-width="2"/>
    <circle cx="59" cy="44" r="5.5" fill="none" stroke="#0f172a" stroke-width="2"/>
    <line x1="46.5" y1="44" x2="53.5" y2="44" stroke="#0f172a" stroke-width="2"/>
    <!-- Smile -->
    <path d="M 44 55 Q 50 61 56 55" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Initials Badge -->
    <rect x="58" y="66" width="36" height="26" rx="9" fill="#10b981" stroke="#ffffff" stroke-width="1.5"/>
    <text x="76" y="83" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">${initials}</text>
  </svg>`;

  const femaleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
    <defs>
      <linearGradient id="fBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#044e54"/>
        <stop offset="100%" stop-color="#022c30"/>
      </linearGradient>
    </defs>
    <rect width="100" height="100" rx="28" fill="url(#fBg)" stroke="#14b8a6" stroke-width="2"/>
    <!-- Long Hair Back -->
    <path d="M 22 45 C 20 75, 30 95, 38 100 L 62 100 C 70 95, 80 75, 78 45 Z" fill="#134e4a"/>
    <!-- Collar & Top -->
    <path d="M 25 100 L 40 75 L 50 85 L 60 75 L 75 100 Z" fill="#0f766e"/>
    <!-- Head -->
    <circle cx="50" cy="45" r="20" fill="#fef08a"/>
    <!-- Female Haircut -->
    <path d="M 25 43 C 25 20, 75 20, 75 43 C 70 28, 60 20, 50 20 C 40 20, 30 28, 25 43 Z" fill="#042f2e"/>
    <path d="M 26 38 Q 38 26 50 40 Q 62 26 74 38 C 70 26, 58 18, 50 18 C 42 18, 30 26, 26 38 Z" fill="#0f766e"/>
    <!-- Eyes & Smile -->
    <circle cx="42" cy="45" r="2.5" fill="#0f172a"/>
    <circle cx="58" cy="45" r="2.5" fill="#0f172a"/>
    <path d="M 44 55 Q 50 61 56 55" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Initials Badge -->
    <rect x="58" y="66" width="36" height="26" rx="9" fill="#14b8a6" stroke="#ffffff" stroke-width="1.5"/>
    <text x="76" y="83" font-family="system-ui, sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">${initials}</text>
  </svg>`;

  const svg = gender === 'female' ? femaleSvg : maleSvg;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
