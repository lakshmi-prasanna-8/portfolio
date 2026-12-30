import { profile, JOBS, PROJECTS, CATEGORIES, CERTS } from './resumeData.js'

const jobSummary = (job, indices) => `${job.company} — ${job.role} (${job.date}). ${indices.map(i => job.bullets[i]).join(' ')}`
const projectSummary = p => `${p.title}. ${p.points.join(' ')}`
const concepts = [
  {keys:['prior authorization','prior auth','langgraph','agentic','agentops','human in the loop','human-in-the-loop'], text:jobSummary(JOBS[0],[0])},
  {keys:['policy','coverage','weaviate','bedrock','hipaa'], text:jobSummary(JOBS[0],[1])},
  {keys:['claims','overpayment','healthcare fraud'], text:jobSummary(JOBS[0],[2])},
  {keys:['clinical nlp','medical coding','icd-10','cpt','hl7','llama-3'], text:jobSummary(JOBS[0],[4])},
  {keys:['risk stratification','snowpark','high-risk','care management'], text:jobSummary(JOBS[0],[5])},
  {keys:['fine-tun','lora','earnings','sentiment','llama-2'], text:jobSummary(JOBS[1],[1])},
  {keys:['triton','inference optimization','portfolio risk','serving','kubernetes'], text:jobSummary(JOBS[1],[2])},
  {keys:['mlops','kubeflow','mlflow','airflow','model registry','deployment'], text:jobSummary(JOBS[0],[3])+' '+jobSummary(JOBS[1],[3])},
  {keys:['governance','shap','explainability','sr 11-7','drift','observability','responsible ai'], text:jobSummary(JOBS[1],[4,5])+' '+jobSummary(JOBS[0],[5])},
  {keys:['recommendation','cross-sell','support ticket','bert'], text:jobSummary(JOBS[2],[0,1])},
  {keys:['maintenance','telemetry','feature store','demand','forecast'], text:jobSummary(JOBS[2],[2,3,5,6])},
  {keys:['financial document','annual report','multimodal','bm25','cohere','sec filing'], text:projectSummary(PROJECTS[0])},
  {keys:['fraud','anomaly','autoencoder','kafka','spark streaming'], text:projectSummary(PROJECTS[1])},
  {keys:['rag','retrieval','semantic search'], text:jobSummary(JOBS[0],[1])+' '+jobSummary(JOBS[1],[0])+' '+projectSummary(PROJECTS[0])},
]
export const suggestions = ['What are you building at Cigna Healthcare?','Tell me about your Agentic AI experience','Tell me about your financial RAG project','What are your core AI/ML skills?']
const score = (query, keys) => keys.reduce((s,k)=>s+(query.includes(k)?1+k.split(' ').length:0),0)
export function answer(question) {
  const q=question.toLowerCase()
  const namedJob = /cigna|healthcare|current role|current company|current employer|present role|where.*work/.test(q) ? JOBS[0] : /morgan stanley|morgan/.test(q) ? JOBS[1] : /\bdell\b/.test(q) ? JOBS[2] : null
  if(namedJob) {
    const matched = concepts.filter(c => c.text.includes(namedJob.company)).map(c=>({ ...c, score:score(q,c.keys) })).sort((a,b)=>b.score-a.score)
    if(matched[0]?.score>0) return matched[0].text
    return jobSummary(namedJob,namedJob===JOBS[0]?[0,1,2,3,4,5]:namedJob===JOBS[1]?[0,1,2,3,4,5]:[0,1,2,3,4,5,6])
  }
  if(/certif|oracle credential/.test(q)) return 'Certifications: '+CERTS.join('; ')+'.'
  if(/education|degree|master|university|college/.test(q)) return 'M.S. in Artificial Intelligence, University of North Texas (Aug 2023 – May 2025); B.E. in Computer Science, Stanley College of Engineering & Technology for Women (Jul 2019 – Jun 2023).'
  if(/contact|email|linkedin|github|hire|resume download/.test(q)) return `Contact Lakshmi: ${profile.email}. LinkedIn: ${profile.linkedin}. GitHub: ${profile.github}. The portfolio also provides a downloadable resume.`
  if(/skills|technical stack|technology stack|core ai\/ml/.test(q)) return CATEGORIES.map(c=>c.title+': '+c.items.join(', ')).join('; ')+'.'
  const matches=concepts.map(c=>({...c,score:score(q,c.keys)})).sort((a,b)=>b.score-a.score)
  if(matches[0].score>0) return matches[0].text
  if(/projects|portfolio project/.test(q)) return PROJECTS.map(projectSummary).join(' ')
  if(/experience|background|summary|years|about lakshmi|about yourself/.test(q)) return profile.summary+' Experience: '+JOBS.map(j=>j.company+' ('+j.date+')').join('; ')+'.'
  return "I don't have that detail in Lakshmi's current portfolio knowledge base. You can contact her at "+profile.email+'.'
}
