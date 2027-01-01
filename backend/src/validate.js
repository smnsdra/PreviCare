const areas=['Health Awareness','Content Creation','Social Media','Graphic Design','Web Development','Community Engagement','Event Organization','Administrative Support']
const categories=['General Inquiry','Health Awareness Content','Technical Support','Collaboration','Volunteering','Other']
const email={max:190,re:/^\S+@\S+\.\S+$/}
// field: rules. Lengths match the database columns.
export const contactRules={name:{max:120},email,subject:{max:190},category:{max:60,in:categories},message:{max:5000}}
export const applicationRules={name:{max:120},email,phone:{max:20,re:/^[+\d\s()-]{7,20}$/},country:{max:80},city:{max:80},
  type:{max:10,in:['Volunteer','Work']},area:{max:80,in:areas},education:{max:255},skills:{max:3000},
  experience:{max:5000,optional:true},why:{max:5000}}
export function validate(body={},rules){
  const data={},errors={}
  for(const [key,r] of Object.entries(rules)){
    const v=typeof body[key]==='string'?body[key].trim():''
    if(!v){ if(!r.optional) errors[key]='This field is required.'; data[key]=null; continue }
    if(v.length>r.max) errors[key]=`Use ${r.max} characters or fewer.`
    else if((r.re&&!r.re.test(v))||(r.in&&!r.in.includes(v))) errors[key]='This value is not valid.'
    data[key]=v
  }
  return {data,errors}
}
