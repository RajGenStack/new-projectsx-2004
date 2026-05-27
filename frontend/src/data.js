export const projects = [
  {
    id: 1,
    title: "MLOps Sentiment Analysis Pipeline",
    description: "Full end-to-end MLOps pipeline for real-time YouTube comment sentiment analysis. Includes data ingestion, ML training with 91% accuracy, MLflow experiment tracking, DVC pipeline management, Flask API, and a Chrome Extension for live predictions.",
    longDescription: "Engineered a complete sentiment analysis solution using Python, Pandas, and NLTK for data ingestion, preprocessing, and lemmatization. Benchmarked Scikit-learn, XGBoost, and LightGBM models with Optuna hyperparameter tuning achieving 91% classification accuracy. Tracked 30+ experiments with MLflow, managed lifecycle with DVC, and deployed via GitHub Actions CI/CD to AWS.",
    tags: ["Python", "MLflow", "DVC", "Flask", "Docker", "AWS", "GitHub Actions", "XGBoost", "Chrome Extension"],
    categories: ["ml", "aws", "devops"],
    github: "https://github.com/RajGenStack",
    featured: true,
    metrics: ["91% Accuracy", "30+ Experiments Tracked", "300ms API Response", "50% Faster Model Selection"],
    icon: "🧠"
  },
  {
    id: 2,
    title: "Production CI/CD Pipeline — Jenkins & GitOps",
    description: "Production-grade CI/CD architecture with Jenkins Multibranch pipelines, ArgoCD GitOps delivery, AWS EKS deployment, Trivy security scanning, and SonarQube code quality gates. Zero-downtime blue-green deployments.",
    longDescription: "Implemented Jenkins Multibranch Pipelines supporting feature branch workflows, PR validation, and mainline deployments. Automated Docker image builds, versioning, Trivy security scans, and SonarQube checks. Used ArgoCD for GitOps-based continuous delivery keeping Kubernetes cluster state synced with Git.",
    tags: ["Jenkins", "ArgoCD", "AWS EKS", "Kubernetes", "Helm", "Trivy", "SonarQube", "Docker", "GitHub Actions"],
    categories: ["devops", "kubernetes", "aws"],
    github: "https://github.com/RajGenStack/Deployment-Of-E-Commerce-Application",
    featured: true,
    metrics: ["60-70% Fewer Deploy Failures", "Zero Downtime Releases", "PR-Driven Quality Gates", "Full GitOps Audit Trail"],
    icon: "⚙️"
  },
  {
    id: 3,
    title: "Highly Available Three-Tier AWS Architecture",
    description: "Enterprise-grade three-tier AWS architecture built with Terraform. Custom VPC, multi-AZ deployment, ALB with health checks, EC2 Auto Scaling, RDS Multi-AZ, and 25-30% cost optimization through right-sizing.",
    longDescription: "Designed and deployed a three-tier AWS architecture using Terraform, provisioning a custom VPC with public/private subnets across multiple Availability Zones. Implemented ALB with health checks, EC2 Auto Scaling Groups, and Amazon RDS Multi-AZ. Reduced provisioning time from 6-8 hours to under 30 minutes.",
    tags: ["Terraform", "AWS VPC", "EC2", "ALB", "Auto Scaling", "RDS Multi-AZ", "CloudWatch", "S3", "IAM"],
    categories: ["aws", "devops"],
    github: "https://github.com/RajGenStack",
    featured: true,
    metrics: ["30 Min Provisioning (vs 6-8 hrs)", "25-30% Cost Reduction", "Multi-AZ HA", "Full IaC Lifecycle"],
    icon: "☁️"
  },
  {
    id: 4,
    title: "BookMyShow — Event Management Platform Deployment",
    description: "Production deployment of a BookMyShow-inspired online ticketing and event management application on AWS EKS with full CI/CD pipeline, containerization, and Kubernetes orchestration.",
    longDescription: "Deployed a full-featured event management and ticketing platform on AWS EKS. Implemented containerized microservices architecture with Docker, automated CI/CD pipeline, Kubernetes deployment with load balancing and auto-scaling capabilities.",
    tags: ["AWS EKS", "Kubernetes", "Docker", "Jenkins", "Helm", "LoadBalancer", "CI/CD"],
    categories: ["kubernetes", "aws", "devops"],
    github: "https://github.com/RajGenStack/Deployment-of-Online-Ticketing-and-Event-Management-Application",
    featured: false,
    metrics: ["Kubernetes Orchestration", "Auto-Scaling", "HA Deployment", "Zero-Downtime"],
    icon: "🎟️"
  },
  {
    id: 5,
    title: "E-Commerce Application — Full DevOps Pipeline",
    description: "React e-commerce app deployed on AWS EKS with an enterprise CI/CD pipeline: Maven build, SonarQube quality gate, Nexus artifact registry, Trivy security scan, Docker containerization, and Kubernetes deployment — all automated.",
    longDescription: "Complete enterprise pipeline: Tool install → Git checkout → Maven compile & test → SonarQube code quality scan → Maven packaging → Nexus artifact push → Docker image build → Trivy security scan → Docker push → Kubernetes deploy → Deployment verify. All stages passed with green quality gates.",
    tags: ["React", "Docker", "AWS EKS", "Jenkins", "Maven", "SonarQube", "Nexus", "Trivy", "Kubernetes"],
    categories: ["devops", "kubernetes", "aws"],
    github: "https://github.com/RajGenStack/Deployment-Of-E-Commerce-Application",
    featured: false,
    metrics: ["10-Stage Pipeline", "SonarQube Quality Gate ✅", "Trivy Security Scan ✅", "EKS LoadBalancer Deploy"],
    icon: "🛒"
  },
  {
    id: 6,
    title: "Microservices Deployment — Ingress, Helm & ArgoCD",
    description: "Production microservices deployment on Kubernetes using Helm charts, Nginx Ingress Controller, and ArgoCD GitOps. Demonstrates enterprise-grade service mesh patterns with declarative configuration management.",
    longDescription: "Deployed a microservices architecture on Kubernetes with Nginx Ingress Controller for traffic routing, Helm for templated deployments, and ArgoCD for GitOps-based continuous delivery. Implements service discovery, load balancing, and declarative configuration.",
    tags: ["Kubernetes", "Helm", "ArgoCD", "Ingress", "Docker", "GitOps", "Microservices"],
    categories: ["kubernetes", "devops"],
    github: "https://github.com/RajGenStack/Microservices-Deployment-with-Ingress-Helm-and-Argo-CD",
    featured: false,
    metrics: ["Helm Templated Deploys", "ArgoCD GitOps Sync", "Ingress Traffic Routing", "Service Mesh Patterns"],
    icon: "🔀"
  },
  {
    id: 7,
    title: "CareerCompass — AI Career Prediction App",
    description: "AI-powered career prediction quiz application. Users answer 15 intelligent questions covering personality, skills, and interests to discover their ideal career path from 5 categories with visual score breakdowns.",
    longDescription: "Built with Flask, MySQL, and Docker for easy deployment. Features secure user authentication, session management, animated quiz interface, detailed results dashboard, and full Docker Compose setup. Categorizes users into Software Engineer, Data Scientist, UX/UI Designer, Product Manager, or Cybersecurity Specialist.",
    tags: ["Python", "Flask", "MySQL", "Docker", "SQLAlchemy", "Gunicorn", "Docker Compose"],
    categories: ["ml"],
    github: "https://github.com/RajGenStack/career-compass",
    featured: false,
    metrics: ["15-Question Assessment", "5 Career Categories", "Secure Auth", "Production-Ready with Gunicorn"],
    icon: "🎯"
  },
  {
    id: 8,
    title: "GitHub Actions — Java CI/CD Pipeline",
    description: "Production-grade Java application CI/CD pipeline built with GitHub Actions. Includes Maven build automation, automated testing, Docker image creation, security scanning, and deployment automation.",
    longDescription: "Implemented a complete CI/CD pipeline for a Java application using GitHub Actions workflows. Features Maven compilation and testing, Docker image build and push, automated deployment stages, and integration with code quality tools.",
    tags: ["Java", "GitHub Actions", "Maven", "Docker", "CI/CD", "Automated Testing"],
    categories: ["devops"],
    github: "https://github.com/RajGenStack/GitHub-Actions-Project-Java",
    featured: false,
    metrics: ["Automated Maven Build", "Docker Image Push", "GitHub Actions Workflows", "Full CI/CD Automation"],
    icon: "☕"
  }
]

export const skills = {
  aws: {
    label: "AWS Cloud",
    icon: "☁️",
    color: "#FF9900",
    items: ["EC2", "VPC", "IAM", "S3", "RDS", "ALB", "Auto Scaling", "EKS", "CloudWatch", "Secrets Manager", "Lambda", "Route 53", "CloudFront"]
  },
  containers: {
    label: "Containers & Orchestration",
    icon: "🐳",
    color: "#2496ED",
    items: ["Docker", "Kubernetes", "Amazon EKS", "Helm", "HPA", "Cluster Autoscaler"]
  },
  cicd: {
    label: "CI/CD & Version Control",
    icon: "🔄",
    color: "#D4AF37",
    items: ["Jenkins (Multibranch)", "GitHub Actions", "ArgoCD", "Git", "GitHub", "SonarQube", "Nexus", "Trivy"]
  },
  iac: {
    label: "Infrastructure as Code",
    icon: "🏗️",
    color: "#7B42BC",
    items: ["Terraform (Modules, Remote State, Workspaces)", "AWS CloudFormation"]
  },
  monitoring: {
    label: "Monitoring & Observability",
    icon: "📊",
    color: "#E6522C",
    items: ["Prometheus", "Grafana", "AWS CloudWatch"]
  },
  scripting: {
    label: "Scripting & Automation",
    icon: "⚡",
    color: "#3776AB",
    items: ["Python", "Bash/Shell Scripting", "YAML", "MLflow", "DVC"]
  },
  os: {
    label: "OS & Networking",
    icon: "🖥️",
    color: "#FCC624",
    items: ["Linux (Ubuntu, Amazon Linux 2)", "TCP/IP", "DNS", "VPC Subnetting", "Security Groups", "NACLs"]
  }
}

export const certifications = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "AWS / StarAgile & Udemy",
    status: "in_progress",
    icon: "🏆",
    color: "#FF9900"
  },
  {
    title: "DevOps Engineer Certification",
    issuer: "StarAgile",
    status: "completed",
    icon: "⚙️",
    color: "#D4AF37"
  },
  {
    title: "Scalable Web Applications on Kubernetes",
    issuer: "StarAgile",
    status: "completed",
    icon: "☸️",
    color: "#326CE5"
  },
  {
    title: "Docker Essentials",
    issuer: "StarAgile",
    status: "completed",
    icon: "🐳",
    color: "#2496ED"
  }
]
