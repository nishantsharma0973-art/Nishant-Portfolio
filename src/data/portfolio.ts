// Portfolio content and viewing order.
export type Palette = { from: string; via: string; to: string; accent: string };
export const profile = {
 fullName: 'Nishant Sharma', displayName: 'Nishant Sharma', firstName: 'NISHANT', seriesTag: 'THE SERIES',
 originalLabel: 'A NISHANT SHARMA ORIGINAL', role: 'Full-Stack Developer',
 tagline: ['Full-Stack Developer', 'AI & ML', 'Data Science'],
 intro: 'I’m Nishant Sharma, a BCA student at Amity University Rajasthan. I build web apps and explore machine learning, from scheduling college classes to spotting spam.',
 location: 'Jaipur, Rajasthan', email:'nishantsharma0973@gmail.com',
 links: {linkedin:'https://www.linkedin.com/in/nishantsharma-ai',github:'https://github.com/nishantsharma0973-art'},
 resumePdf:'/assets/Nishant_Sharma_Resume.pdf',
 portrait:{src:'/assets/nishant-cutout.webp',alt:'Portrait of Nishant Sharma'},
 interests:['Machine Learning','Data Analytics','Full-Stack Development','Volleyball']
}
export const education=[{school:'Amity University Rajasthan',place:'Jaipur',degree:'Bachelor of Computer Applications',period:'Second year',score:'First-year CGPA 8.15'}]
export const experience=[
 {company:'InternPe',role:'AI & ML Intern',place:'',period:'2026',points:['Worked on prediction and classification tasks using Python.']},
 {company:'Oasis Infobyte',role:'Web Development Intern',place:'',period:'2026',points:['Built responsive interfaces and practiced handling user input with JavaScript.']},
 {company:'Google Gemini',role:'Student Ambassador',place:'Jaipur',period:'2026',points:['Guide students through Gemini activities on campus and collect feedback.']}
]

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  url?: string;
  palette: Palette;
};
export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};
export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };
export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const projects:Project[]=[
 {id:'schedule',title:'SmartSched AI',year:'2026',genre:'Education · Scheduling',palette:ocean,
 logline:'A timetable generator for college departments juggling fixed periods and faculty availability.',
 stack:['Scheduling','Web app','AI assistant'],build:['Mapped faculty to subjects and class durations.','Designed the scheduling flow around fixed periods so a department can keep existing commitments.'],
 features:['Faculty and subject allocation','Fixed slots','Weekly timetable generation'],},
 {id:'charge',title:'NobleCharge',year:'2026',genre:'Electric mobility',palette:jade,url:'https://noblecharge.in/',
 logline:'An EV charging website for drivers and potential station hosts.',stack:['Web development','EV charging'],
 build:['Organised information around the needs of EV drivers and charging partners.','Worked on the enquiry flow and mobile experience.'],features:['Charging services','Partner enquiries','Contact page'],},
 {id:'marketing',title:'Marketing Toy',year:'2026',genre:'Full-stack · Learning',palette:violet,url:'https://marketing-toy.netlify.app/',
 logline:'A learning platform for exploring marketing topics through a React interface.',
 stack:['React','Vite','Node.js','Express'],build:['Connected the React frontend to an Express API for content and uploads.','Configured separate deployments on Netlify and Render with an environment-based API address.'],features:['Topic navigation','Content API','File uploads'],},
 {id:'sweets',title:'Sharma Sweets',year:'2026',genre:'Storefront · Food',palette:amber,
 logline:'A digital storefront for an Indian sweet shop in Dausa.',stack:['React','MongoDB','Razorpay'],
 build:['Organised sweets by product category and connected the shop interface to a product catalogue.','Worked on a test checkout flow using Razorpay.'],features:['Category browsing','Customer testimonials','Test checkout'],},
 {id:'mail',title:'Spam Detection',year:'2026',genre:'Machine learning · Text',palette:crimson,
 logline:'A classifier that sorts email into spam and legitimate messages.',stack:['Python','Classification'],
 build:['Explored how words in an email can help distinguish ordinary mail from spam.','Worked with labelled messages to test the classifier against examples.'],features:['Text processing','Binary classification','Prediction on new messages'],},
 {id:'pizza',title:'Pizza Delivery',year:'2026',genre:'Full-stack · Prototype',palette:amber,
 logline:'A custom pizza builder that links topping choices to kitchen inventory.',stack:['React','Node.js','MongoDB'],
 build:['Designed a step-by-step flow for choosing a base, sauce, cheese and vegetables.','Mapped how incoming orders should affect stock and order status.'],features:['Custom pizza builder','Inventory design','Order tracking flow'],},
 {id:'cricket',title:'IPL Prediction',year:'2026',genre:'Sports analytics',palette:ocean,
 logline:'An experiment in predicting IPL match outcomes from past games.',stack:['Python','Machine learning'],
 build:['Explored which team and match details could be used as inputs for prediction.','Compared model predictions with historical outcomes.'],features:['Cricket data','Feature selection','Outcome prediction'],},
 {id:'folder',title:'DocUpload',year:'2026',genre:'Education · Web tools',palette:jade,url:'https://docuploadaur.netlify.app/',
 logline:'A simple document submission interface for students.',stack:['Web development','Forms'],
 build:['Designed a short flow for selecting and submitting documents in the browser.'],features:['Document selection','Upload form'],}
]
export const achievements:Achievement[]=[
 {id:'gemini',title:'Student Ambassador',org:'Google Gemini',detail:'I help students try Gemini features through campus activities and share their feedback.',laurel:'Selected'},
 {id:'web',title:'Web Development',org:'Oasis Infobyte',detail:'Completed a web development internship and received a letter of recommendation and a certificate of appreciation.',laurel:'Recognition'},
 {id:'internpe',title:'AI & ML Internship',org:'InternPe',detail:'Completed an AI and machine learning internship and received a letter of recommendation.',laurel:'Completion'},
 {id:'odyssey',title:'Odyssey ’26',org:'Amity University Rajasthan',detail:'Worked with the event and sponsorship team on partner outreach, campus promotions and on-ground coordination.',laurel:'Campus team'}
]
export const certifications=[
 {issuer:'Tata · Forage',name:'AI and Data Analysis'},
 {issuer:'InternPe',name:'AI & ML Internship Completion'},
 {issuer:'Oasis Infobyte',name:'Web Development Internship Completion'}
]
const groups:[string,string,string[][]][]=[
 ['Programming','Languages I use in class and in projects.',[['Python','Py','Spam Detection','IPL Prediction'],['JavaScript','JS','Marketing Toy','Sharma Sweets'],['C++','C++','Object-oriented programming coursework'],['C','C','Data structures coursework']]],
 ['Web development','From the interface to the server.',[['HTML','H5','Portfolio','DocUpload'],['CSS','CSS','Portfolio','NobleCharge'],['React','Re','Marketing Toy','Pizza Delivery'],['Node.js','JS','Marketing Toy','Pizza Delivery'],['Express','Ex','Marketing Toy']]],
 ['Data & ML','Working with structured data and prediction models.',[['SQL','SQL','Database coursework'],['MongoDB','DB','Sharma Sweets','Pizza Delivery'],['Classification','ML','Spam Detection'],['Excel','X','Data analysis practice'],['Power BI','BI','Dashboard practice']]],
 ['Tools','Where I write, version and deploy software.',[['Git','Git','Source control'],['GitHub','GH','Portfolio and project repositories'],['Netlify','Ne','Marketing Toy','DocUpload'],['Render','R','Marketing Toy API'],['VS Code','VS','Web and Python projects']]]
]
export const skillCategories:SkillCategory[]=groups.map(([title,subtitle,items])=>({id:title,title,subtitle,skills:items.map(([name,mono])=>({name,mono}))}))
export const skillEvidence:Record<string,string[]>=Object.fromEntries(groups.flatMap(([, ,items])=>items.map(([name,_,...evidence])=>[name,evidence])))
const episode=(code:string,title:string,description:string,tags:string[],runtime:string,palette:Palette):Episode=>({code,title,description,tags,runtime,palette})
export const seasons:Season[]=[
 {number:1,title:'The Beginning',period:'First year',synopsis:'My first year of computer applications at Amity University Rajasthan.',episodes:[
 episode('S01 E01','Learning to code','I started with C and used small programs to practise arrays, loops and functions.',['C','Programming'],'BCA',ocean),
 episode('S01 E02','First web pages','A landing page and a temperature converter taught me how browser events connect to a user interface.',['HTML','CSS','JavaScript'],'Web development',amber)]},
 {number:2,title:'The Internships',period:'2026',synopsis:'Two internships gave me a chance to work on different kinds of software.',episodes:[
 episode('S02 E01','Oasis Infobyte','I built web interfaces, tested form inputs and adjusted layouts for smaller screens.',['Web development','JavaScript'],'Internship',crimson),
 episode('S02 E02','InternPe','I explored how models learn patterns from labelled data and make predictions on new examples.',['Python','Machine learning'],'Internship',jade)]},
 {number:3,title:'Beyond the Classroom',period:'2026',synopsis:'Volunteering, sponsorships and AI activities on campus.',episodes:[
 episode('S03 E01','Odyssey and Anthem','I helped coordinate events and approached potential sponsors for Odyssey.',['Events','Sponsorships'],'Campus team',violet),
 episode('S03 E02','Google Gemini','I guide students through creative challenges and ask what worked after they try Gemini.',['AI','Workshops'],'Student Ambassador',ocean)]},
 {number:4,title:'Building for People',period:'Second year',synopsis:'Projects inspired by college routines and local businesses.',episodes:[
 episode('S04 E01','A better timetable','SmartSched AI grew out of a question about fitting faculty schedules around fixed classes.',['Scheduling','Web app'],'SmartSched AI',jade),
 episode('S04 E02','Local to online','I worked on a digital catalogue and test checkout for a sweet shop in Dausa.',['React','MongoDB'],'Sharma Sweets',amber)]},
 {number:5,title:'What’s Next',period:'In progress',synopsis:'My next focus is combining data analysis with web development.',episodes:[
 episode('S05 E01','From data to decisions','I’m developing my Python and SQL skills and learning to present results in Power BI.',['SQL','Python','Power BI'],'Data analytics',crimson),
 episode('S05 E02','The next build','I want to bring a machine learning model into a web interface that people can try for themselves.',['React','Machine learning'],'Full stack',violet)]}
]
export const topPicks:TopPick[]=[
 ...projects.slice(0,5).map(p=>({label:p.genre,title:p.title,detail:p.logline,palette:p.palette})),
 ...achievements.map((a,i)=>({label:a.org,title:a.title,detail:a.detail,palette:[ocean,jade,violet,crimson][i]})),
 {label:'Tata · Forage',title:'AI and Data Analysis',detail:'Exploring the use of AI in data analysis.',palette:amber}
]
export const introSlides:IntroSlide[]=[
 {kicker:'Starring',title:'Nishant Sharma',lines:['BCA student at Amity University Rajasthan','Jaipur, India'],chips:profile.tagline},
 {kicker:'The projects',title:'Built for campus',lines:['SmartSched AI fits faculty and classes around fixed periods.'],chips:['Scheduling','Timetables']},
 {kicker:'The stack',title:'From UI to API',lines:['Marketing Toy connects a React interface to an Express backend.'],chips:['React','Node.js','Express']},
 {kicker:'Machine learning',title:'Spotting spam',lines:['Turning email text into a classification problem.'],chips:['Python','Prediction']},
 {kicker:'On campus',title:'Google Gemini',lines:['Student Ambassador at Amity University Rajasthan.'],chips:['Product trials','Campus events']},
 {kicker:'The next episode',title:'Let’s build',lines:[profile.email],chips:['Web development','AI & ML','Data science']}
]
export type ProfileId = 'nishant' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'nishant',
    name: 'Nishant',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
