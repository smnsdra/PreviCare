// Edit content here. Set a photo path (e.g. '/assets/images/team.jpg') to replace the brand shape.
export const nav=[['/','Home'],['/about','About Us'],['/healthtrack','HealthTrack'],['/posts','Health Posts'],['/join','Join Us'],['/contact','Contact Us']]
export const photos={about:'',join:''}
export const contact={email:'hello@example.org',social:[]} // social: [['Instagram','https://…']]
export const features=[['HealthTrack','Log water, sleep, steps and more, and see your week.','/healthtrack'],['Health publications','Clear, general articles on everyday prevention.','/posts'],['Healthy habits','Small routines that are realistic to keep.','/posts'],['Community','Give your time and skills to health awareness.','/join']]
export const values={Care:'People come first.',Awareness:'Knowing earlier helps you act earlier.',Accessibility:'Plain language, open to all.',Prevention:'Look after health before problems start.',Community:'We learn and act together.',Innovation:'Useful tools, thoughtfully made.'}
export const posts=[
['Water through the day','Hydration','Make drinking water easy to remember.','Keep water within reach and drink regularly. Needs vary with activity, heat and health; if a clinician has limited your fluids, follow their advice.'],
['A steadier bedtime','Sleep','Regular hours help your body rest.','Most adults need at least 7 hours. Keep similar sleep and wake times, and a dark, quiet room. Speak to a clinician if poor sleep persists.'],
['Move a little, often','Physical Activity','Every bit of movement counts.','WHO advises adults to aim for 150–300 minutes of moderate activity a week, plus muscle strengthening on 2 or more days. Build up gradually.'],
['A colourful plate','Nutrition','Variety matters more than perfection.','Include vegetables, fruit, whole grains and protein foods. WHO suggests at least 400 g of fruit and vegetables a day for adults.'],
['Pause and check in','Mental Wellness','Notice how you are doing.','Short breaks, time outdoors and talking with someone you trust can help. If low mood or worry lasts, seek professional support.'],
['Don’t wait for symptoms','Preventive Health','Routine checks can find issues early.','Ask a health professional which screenings and vaccines suit your age and history.'],
['Start with one habit','Healthy Habits','Small steps are easier to keep.','Choose one action, link it to something you already do, and review it after a week.']].map(([title,category,summary,body])=>({title,category,summary,body}))
export const areas=['Health Awareness','Content Creation','Social Media','Graphic Design','Web Development','Community Engagement','Event Organization','Administrative Support']
export const categories=['General Inquiry','Health Awareness Content','Technical Support','Collaboration','Volunteering','Other']
export const faqs=[['What is PreviCare?','A platform for health awareness, preventive habits, wellness tracking and community.'],['Is my HealthTrack data private?','It stays in this browser. There is no account; clearing browser data removes it.'],['Are the articles medical advice?','No. They are general education.'],['How do I volunteer or join the team?','Use the form on the Join Us page.']]
// HealthTrack: change goals and expression steps here
export const goalDefaults={water:2,sleep:8,steps:8000}
export const thresholds=[0.25,0.5,0.75,1] // share of goal needed for each happier face
export const moodLevel={Great:4,Good:3,Okay:2,Stressed:1,Low:0}
