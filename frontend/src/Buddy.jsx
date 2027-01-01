const shape={water:'M40 4C52 22 70 36 70 52a30 26 0 0 1-60 0C10 36 28 22 40 4Z',sleep:'M50 5C20 4 4 24 6 46s22 34 42 30 28-18 28-28C58 60 36 46 50 5Z',steps:'M18 8h26c2 18 14 24 26 30s8 34-8 34H20C6 72 8 40 18 8Z',heart:'M40 74C14 56 4 42 6 26 10 6 32 6 40 20 48 6 70 6 74 26c2 16-8 30-34 48Z',weight:'M16 8h48q10 0 10 10v46q0 10-10 10H16Q6 74 6 64V18Q6 8 16 8Z',height:'M24 4h32q6 0 6 6v60q0 6-6 6H24q-6 0-6-6V10q0-6 6-6Z',mood:'M40 4C62 8 77 27 73 49S52 79 32 74 3 54 8 34 22 2 40 4Z',notes:'M14 6h50q6 0 6 6v56q0 6-6 6H14Z'}
const fill={water:'#37C3E8',sleep:'#9EDBEF',steps:'#ACD036',heart:'#F6B5AB',weight:'#D5E382',height:'#D6F1FA',mood:'#D5E382',notes:'#9EDBEF'}
// 0 sad, 1 tired, 2 neutral, 3 happy, 4 excited
const mouth=['M30 60C34 50 46 50 50 60','M31 57C36 55 44 55 49 57','M31 55C36 56 44 56 49 55','M29 52C34 63 46 63 51 52','M27 50C30 71 50 71 53 50']
const eye=[2.5,1.2,4,4.5,5.5]
export default function Buddy({type='mood',level=3,className='size-16'}){const d=mouth[level]
 return <svg viewBox="0 0 80 80" className={'buddy '+(level===4?'cheer ':'')+className} aria-hidden>
  <path d={shape[type]} fill={fill[type]}/>
  {[30,50].map(x=><ellipse key={x} cx={x} cy="41" rx="4" fill="#12343B" style={{ry:eye[level]}} ry={eye[level]}/>)}
  <path d={d} style={{d:`path("${d}")`}} fill={level===4?'#12343B':'none'} stroke="#12343B" strokeWidth="3.5" strokeLinecap="round"/>
  {level===4&&<path d="M8 12v10M3 17h10M72 4v10M67 9h10" stroke="#0B6E8A" strokeWidth="2.5" strokeLinecap="round"/>}
 </svg>}
