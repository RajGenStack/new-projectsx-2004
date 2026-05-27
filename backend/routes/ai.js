const express = require('express')
const router = express.Router()
const Groq = require('groq-sdk')

const getGroq = () => new Groq({ apiKey: process.env.GROQ_API_KEY })

const extractContent = completion => completion?.choices?.[0]?.message?.content?.trim() || ''

const RAJAN_CONTEXT = `
You are an AI assistant for Rajan Kumar's portfolio website. Here is everything about Rajan:

PERSONAL:
- Name: Rajan Kumar
- Role: AWS Cloud & DevOps Engineer
- Location: Coimbatore, Tamil Nadu, India
- Email: rajansofficiall@gmail.com
- GitHub: https://github.com/RajGenStack
- LinkedIn: https://www.linkedin.com/in/rajan-kumar42
- Languages: Hindi (Native), English (Professional), Tamil (Professional)

EXPERIENCE:
- DevOps Engineer Intern at StarAgile, Bengaluru (April 2025 – Present)
- Provisioned AWS infra (VPC, EKS, EC2, IAM, RDS) using Terraform with reusable modules
- Set up Amazon EKS clusters with HPA and cluster autoscaling
- Built Jenkins Multibranch CI/CD pipelines — cut release time from 90 mins to under 30 mins
- Integrated Trivy scanning and SonarQube into CI/CD pipelines
- Designed Prometheus & Grafana dashboards — 40% faster incident detection
- Applied IAM least-privilege and AWS Secrets Manager

SKILLS:
- AWS: EC2, VPC, IAM, S3, RDS, ALB, Auto Scaling, EKS, CloudWatch, Secrets Manager, Lambda, Route 53, CloudFront
- Containers: Docker, Kubernetes, Amazon EKS, Helm, HPA, Cluster Autoscaler
- CI/CD: Jenkins (Multibranch), GitHub Actions, ArgoCD, Git, SonarQube, Nexus, Trivy
- IaC: Terraform (Modules, Remote State, Workspaces), AWS CloudFormation
- Monitoring: Prometheus, Grafana, AWS CloudWatch
- Scripting: Python, Bash/Shell, YAML
- OS: Linux (Ubuntu, Amazon Linux 2), TCP/IP, DNS, VPC Subnetting

PROJECTS (8 total):
1. MLOps Sentiment Analysis Pipeline — Python, MLflow, DVC, Flask, Docker, AWS, GitHub Actions — 91% accuracy
2. Production CI/CD Pipeline with Jenkins & GitOps — Jenkins, ArgoCD, EKS, Helm, Trivy, SonarQube — 60-70% fewer deploy failures
3. Three-Tier AWS Architecture with Terraform — Terraform, VPC, EC2, ALB, RDS, CloudWatch — 25-30% cost reduction
4. BookMyShow Event Management Deployment — Kubernetes, AWS, Docker, Jenkins
5. E-Commerce App — Full 10-stage pipeline: React, Docker, EKS, Jenkins, Maven, SonarQube, Nexus, Trivy
6. Microservices with Ingress, Helm & ArgoCD — Kubernetes, Helm, ArgoCD, GitOps
7. CareerCompass — AI career prediction quiz — Flask, MySQL, Docker Compose
8. GitHub Actions Java CI/CD — Java, GitHub Actions, Maven, Docker

EDUCATION:
- Bachelor of Business Administration with Computer Applications, SNS Institutions, Coimbatore (2022–2025)

CERTIFICATIONS:
- AWS SAA-C03 (In Progress — StarAgile & Udemy)
- DevOps Engineer Certification — StarAgile
- Scalable Web Applications on Kubernetes — StarAgile
- Docker Essentials — StarAgile

INTERESTS & GOALS:
- Platform Engineering, Site Reliability Engineering (SRE), Cloud Cost Optimization, AI/ML Ops
- Currently preparing for AWS SAA-C03
- Open to new opportunities — remote and relocation
`

// ─── Chat ──────────────────────────────────────────────────────
router.post('/chat', async (req, res) => {
  const { message, history = [] } = req.body
  if (!message) return res.status(400).json({ error: 'Message required' })

  try {
    const groq = getGroq()
    const messages = [
      {
        role: 'system',
        content: `${RAJAN_CONTEXT}\n\nYou are Rajan's friendly AI assistant on his portfolio. Answer questions about Rajan naturally and helpfully. Keep responses concise (2-4 sentences max unless details are requested). If asked something not about Rajan, politely redirect to portfolio topics. Be warm and professional.`
      },
      ...history.slice(-6).map(m => ({ role: m.role, content: m.content })),
      { role: 'user', content: message }
    ]

    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages,
      max_tokens: 400,
      temperature: 0.7
    })

    res.json({ reply: extractContent(completion) || 'This response is temporarily unavailable. Please try again.' })
  } catch (err) {
    console.error('Chat error:', err)
    res.status(500).json({ error: 'AI service unavailable' })
  }
})

// ─── JD Matcher ────────────────────────────────────────────────
router.post('/jd-match', async (req, res) => {
  const { jobDescription } = req.body
  if (!jobDescription) return res.status(400).json({ error: 'Job description required' })

  try {
    const groq = getGroq()
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: `${RAJAN_CONTEXT}\n\nAnalyze the job description and compare with Rajan's profile. Respond ONLY with valid JSON in this exact format, no other text:\n{"score": <number 0-100>, "strengths": ["strength1", "strength2", "strength3", "strength4"], "gaps": ["gap1", "gap2", "gap3"]}`
        },
        { role: 'user', content: `Job Description:\n${jobDescription.substring(0, 2000)}` }
      ],
      max_tokens: 500,
      temperature: 0.3
    })

    const text = extractContent(completion).trim()
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('Invalid JSON response')
    const result = JSON.parse(jsonMatch[0])
    res.json(result)
  } catch (err) {
    console.error('JD match error:', err)
    res.status(500).json({ error: 'Analysis failed' })
  }
})

// ─── Cover Letter ───────────────────────────────────────────────
router.post('/cover-letter', async (req, res) => {
  const { company, role } = req.body
  if (!company || !role) return res.status(400).json({ error: 'Company and role required' })

  try {
    const groq = getGroq()
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: `${RAJAN_CONTEXT}\n\nYou are writing a professional cover letter for Rajan Kumar. Write it in first person as Rajan. Keep it concise (3-4 paragraphs), professional, and tailored to the specific company and role. Do not include date or address lines. Start directly with "Dear Hiring Team," or similar.`
        },
        { role: 'user', content: `Write a cover letter for ${role} position at ${company}.` }
      ],
      max_tokens: 600,
      temperature: 0.7
    })

    res.json({ letter: extractContent(completion) })
  } catch (err) {
    console.error('Cover letter error:', err)
    res.status(500).json({ error: 'Generation failed' })
  }
})

// ─── Skill Gap ──────────────────────────────────────────────────
router.post('/skill-gap', async (req, res) => {
  const { targetRole } = req.body
  if (!targetRole) return res.status(400).json({ error: 'Target role required' })

  try {
    const groq = getGroq()
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: `${RAJAN_CONTEXT}\n\nAnalyze the skill gap for Rajan to reach the target role. Respond ONLY with valid JSON:\n{"current": ["skill1", "skill2", "skill3", "skill4", "skill5"], "missing": ["skill1", "skill2", "skill3", "skill4"], "learningPath": ["step1", "step2", "step3", "step4"]}`
        },
        { role: 'user', content: `Target role: ${targetRole}` }
      ],
      max_tokens: 500,
      temperature: 0.3
    })

    const text = extractContent(completion).trim()
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('Invalid JSON response')
    const result = JSON.parse(jsonMatch[0])
    res.json(result)
  } catch (err) {
    console.error('Skill gap error:', err)
    res.status(500).json({ error: 'Analysis failed' })
  }
})

// ─── Project Explainer ──────────────────────────────────────────
router.post('/explain-project', async (req, res) => {
  const { projectId, projectTitle } = req.body
  if (!projectId) return res.status(400).json({ error: 'Project ID required' })

  try {
    const groq = getGroq()
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: `${RAJAN_CONTEXT}\n\nExplain Rajan's project in simple, engaging terms that a non-technical person can understand. Keep it to 3-4 sentences. Focus on what problem it solves, what it does, and why it's impressive.`
        },
        { role: 'user', content: `Explain this project simply: ${projectTitle}` }
      ],
      max_tokens: 300,
      temperature: 0.7
    })

    res.json({ explanation: extractContent(completion) })
  } catch (err) {
    console.error('Project explainer error:', err)
    res.status(500).json({ error: 'Explanation failed' })
  }
})

module.exports = router
